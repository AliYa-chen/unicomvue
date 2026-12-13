import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";
import pluginOxlint from "eslint-plugin-oxlint";

export default defineConfig([
  {
    name: "app/files-to-lint",
    files: ["**/*.{js,mjs,jsx}"],
  },

  globalIgnores([
    "**/dist/**",
    "**/dist-ssr/**",
    "src/components/liquid-glass/**",
  ]),

  {
    name: "app/browser-globals",
    files: ["src/**/*.{js,mjs,jsx}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        __APP_BRANCH__: "readonly",
        __APP_COMMIT__: "readonly",
      },
    },
  },

  {
    name: "app/node-globals",
    files: ["*.{js,mjs,cjs}"],
    languageOptions: {
      globals: globals.node,
    },
  },

  js.configs.recommended,

  {
    name: "app/react-jsx-parser",
    files: ["src/**/*.jsx"],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },

  ...pluginOxlint.configs["flat/recommended"],
]);
