import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "src");
const vendorRoot = path.join(sourceRoot, "components", "liquid-glass");
const packageJsonPath = path.join(root, "package.json");
const allowedImportExtensions = [".js", ".jsx", ".ts", ".tsx", ".json", ".css", ".scss", ".sass", ".less"];
const styleExtensions = new Set([".css", ".scss", ".sass", ".less"]);
const forbiddenDirectoryNames = new Set(["composables", "stores", "services"]);
const violations = [];

function writeLine(stream, message) {
  stream.write(message + "\n");
}

function relativeToRoot(filePath) {
  return path.relative(root, filePath).split(path.sep).join("/");
}

function addViolation(filePath, message) {
  violations.push(`${relativeToRoot(filePath)}: ${message}`);
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    if (entry.name === ".DS_Store") continue;
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      const nested = await walk(absolutePath);
      if (nested.length === 0) addViolation(absolutePath, "src 内不应保留空目录");
      result.push(...nested);
    } else if (entry.isFile()) {
      result.push(absolutePath);
    }
  }

  return result;
}

async function walkProjectStyles(directory, results = []) {
  const excludedDirectories = new Set([".git", "node_modules", "dist", "coverage", "build"]);
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name === ".DS_Store") continue;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!excludedDirectories.has(entry.name)) await walkProjectStyles(absolutePath, results);
    } else if (entry.isFile() && styleExtensions.has(path.extname(entry.name).toLowerCase())) {
      results.push(absolutePath);
    }
  }

  return results;
}

function getImportSpecifiers(source) {
  const imports = new Set();
  const patterns = [
    /^\s*(?:import|export)\b[\s\S]*?\bfrom\s*["']([^"']+)["']/gm,
    /^\s*import\s*["']([^"']+)["']/gm,
    /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
    /\brequire\s*\(\s*["']([^"']+)["']\s*\)/g,
  ];

  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) imports.add(match[1]);
  }

  return imports;
}

async function resolveImport(specifier, sourceFile) {
  const cleanSpecifier = specifier.replace(/[?#].*$/, "");
  if (cleanSpecifier.startsWith("@/")) return path.join(sourceRoot, cleanSpecifier.slice(2));
  if (cleanSpecifier.startsWith("@docs/")) return path.join(root, "docs", cleanSpecifier.slice(6));
  if (cleanSpecifier.startsWith(".")) return path.resolve(path.dirname(sourceFile), cleanSpecifier);
  return null;
}

async function importExists(targetPath) {
  const candidates = path.extname(targetPath)
    ? [targetPath]
    : [
      targetPath,
      ...allowedImportExtensions.map((extension) => `${targetPath}${extension}`),
      ...allowedImportExtensions.map((extension) => path.join(targetPath, `index${extension}`)),
    ];

  for (const candidate of candidates) {
    try {
      if ((await stat(candidate)).isFile()) return true;
    } catch {
      // Try the next supported source extension.
    }
  }

  return false;
}

function sourceLayer(filePath) {
  const relative = path.relative(sourceRoot, filePath).split(path.sep);
  return relative.length > 1 ? relative[0] : "";
}

async function main() {
  let files;
  try {
    files = await walk(sourceRoot);
  } catch (error) {
    writeLine(process.stderr, `结构检查失败：无法读取 src（${error.message}）`);
    process.exitCode = 1;
    return;
  }

  const rootDirectories = new Set();
  for (const filePath of files) {
    const relative = path.relative(sourceRoot, filePath).split(path.sep);
    if (relative.length > 1) rootDirectories.add(relative[0]);

    const extension = path.extname(filePath).toLowerCase();
    const name = path.basename(filePath);
    if (extension === ".vue") addViolation(filePath, "React 项目中不允许 Vue 单文件组件");
    if (/React(?=\.[^.]+$)/i.test(name)) addViolation(filePath, "文件名不应保留 React 技术后缀");
    const relativeToAssets = path.relative(path.join(sourceRoot, "assets"), filePath);
    const isInAssetsDirectory = relativeToAssets === "" || (
      !path.isAbsolute(relativeToAssets)
      && relativeToAssets !== ".."
      && !relativeToAssets.startsWith(".." + path.sep)
    );
    if (styleExtensions.has(extension) && isInAssetsDirectory) {
      // Styles already live beneath the canonical CSS directory.
    } else if (styleExtensions.has(extension)) {
      addViolation(filePath, "样式文件必须统一放在 src/assets/");
    }
  }

  for (const directory of rootDirectories) {
    if (forbiddenDirectoryNames.has(directory.toLowerCase())) {
      const forbiddenPath = path.join(sourceRoot, directory);
      addViolation(forbiddenPath, `src/${directory}/ 已废弃；按职责迁移到 store、api 或 features/`);
    }
  }

  try {
    const stylesheetFiles = await walkProjectStyles(root);
    const assetsRoot = path.join(sourceRoot, "assets");
    for (const stylesheet of stylesheetFiles) {
      const relative = path.relative(assetsRoot, stylesheet);
      const insideAssetsRoot = relative === "" || (
        !path.isAbsolute(relative)
        && relative !== ".."
        && !relative.startsWith(".." + path.sep)
      );
      if (!insideAssetsRoot) addViolation(stylesheet, "项目 CSS 必须统一放在 src/assets/");
    }
  } catch (error) {
    addViolation(root, `无法扫描项目样式文件（${error.message}）`);
  }

  const appFiles = files.filter((filePath) => !filePath.startsWith(`${vendorRoot}${path.sep}`));
  for (const filePath of appFiles) {
    const extension = path.extname(filePath).toLowerCase();
    if (![".js", ".jsx", ".mjs", ".ts", ".tsx"].includes(extension)) continue;

    let source;
    try {
      source = await readFile(filePath, "utf8");
    } catch (error) {
      addViolation(filePath, `无法读取源码（${error.message}）`);
      continue;
    }

    const layer = sourceLayer(filePath);
    for (const specifier of getImportSpecifiers(source)) {
      if (/^(?:vue(?:$|\/|-)|@vue\/|@lucide\/vue(?:$|\/))/i.test(specifier)
        || specifier.endsWith(".vue")) {
        addViolation(filePath, `发现 Vue 依赖或模块引用：${specifier}`);
        continue;
      }

      const targetPath = await resolveImport(specifier, filePath);
      if (targetPath && !(await importExists(targetPath))) {
        addViolation(filePath, `模块路径不存在：${specifier}`);
      }

      const normalizedSpecifier = specifier.replaceAll("\\", "/");
      if (layer === "features" && /(?:^|\/)(?:views|layouts)(?:\/|$)/.test(normalizedSpecifier)) {
        addViolation(filePath, `features 不应依赖页面或布局模块：${specifier}`);
      }
      if (layer === "store" && /(?:^|\/)(?:components|features|views|layouts|hooks)(?:\/|$)/.test(normalizedSpecifier)) {
        addViolation(filePath, `store 不应依赖界面或 hook 模块：${specifier}`);
      }
    }
  }

  try {
    const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));
    const dependencyNames = Object.keys({ ...packageJson.dependencies, ...packageJson.devDependencies });
    const vueDependencies = dependencyNames.filter((name) => (
      name === "vue"
      || name === "@vue/compiler-sfc"
      || name === "@vitejs/plugin-vue"
      || name === "@lucide/vue"
      || name.startsWith("@vue/")
      || name.startsWith("vue-")
      || name.startsWith("vite-plugin-vue")
    ));
    for (const dependency of vueDependencies) {
      addViolation(packageJsonPath, `仍声明 Vue 依赖：${dependency}`);
    }
  } catch (error) {
    addViolation(packageJsonPath, `package.json 无法解析（${error.message}）`);
  }

  const summary = `结构检查：扫描 ${files.length} 个 src 文件，发现 ${violations.length} 项问题。`;
  if (violations.length > 0) {
    writeLine(process.stderr, summary);
    for (const violation of violations) writeLine(process.stderr, `  - ${violation}`);
    process.exitCode = 1;
    return;
  }

  writeLine(process.stdout, `结构检查通过：扫描 ${files.length} 个 src 文件；未发现 Vue、分散样式或无效导入。`);
}

await main();
