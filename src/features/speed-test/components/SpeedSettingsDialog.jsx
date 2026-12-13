import { useEffect, useId, useState } from "react";
import {
  Check,
  ChevronUp,
  Cpu,
  Info,
  Link2,
  Plus,
  Server,
  Trash2,
  X,
} from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { modalGlassProps } from "@/components/appearance/overlayGlass";
import { SPEED_TEST_MAX_THREADS, SPEED_TEST_MIN_THREADS } from "@/features/speed-test/config/speedTest";

const THREAD_PRESETS = Object.freeze([4, 8, 16, 32]);
const INPUT_OPTICS = { shadow: 0.45, shadowSoftness: 1.5, shadowOffset: 1 };

function SpeedSettingsSection({ headingId, title, icon, aside, children }) {
  return (
    <section className="min-w-0 py-4" aria-labelledby={headingId}>
      <div className="flex items-center justify-between gap-2">
        <h3 id={headingId} className="flex items-center gap-2 text-[15px] font-semibold">
          <span className="shrink-0 text-[var(--app-accent-600)] dark:text-[var(--app-accent-300)]" aria-hidden="true">{icon}</span>
          {title}
        </h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

export default function SpeedSettingsDialog({
  open = false,
  onOpenChange = () => {},
  active = true,
  selectedUrl = "",
  onSelectedUrlChange = () => {},
  nodeGroups = [],
  customNodes = [],
  nodeListLoading = false,
  nodeListError = "",
  onRefreshNodes = () => {},
  threadCount = SPEED_TEST_MIN_THREADS,
  onThreadCountChange = () => {},
  customError = "",
  onSaveCustomNode = () => ({ ok: false }),
  onDeleteCustomNode = () => {},
  returnFocusTarget = null,
}) {
  const titleId = `speed-dialog-title-${useId().replaceAll(":", "")}`;
  const [customLabel, setCustomLabel] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  const close = () => onOpenChange(false);

  useEffect(() => {
    if (!active && open) onOpenChange(false);
  }, [active, onOpenChange, open]);

  const selectOptions = nodeGroups.flatMap((group) => group.options.map((node) => {
    const label = nodeGroups.length > 1 ? `${group.label} · ${node.label}` : node.label;
    return {
      value: node.value,
      label: <span className="min-w-0 truncate" title={label}>{label}</span>,
    };
  }));

  function saveCustomNode(event) {
    event.preventDefault();
    const result = onSaveCustomNode(customLabel, customUrl);
    if (result?.ok) {
      setCustomLabel("");
      setCustomUrl("");
      setAddOpen(false);
    }
  }

  return (
    <GlassDialog
      open={open}
      onOpenChange={onOpenChange}
      closeOnOutsidePress={false}
      modal
    >
      <GlassDialogContent
        {...modalGlassProps()}
        className="!w-[min(32rem,calc(100%-2rem))] !gap-0 !p-0 !rounded-[30px]"
        initialFocus="auto"
        finalFocus={() => (returnFocusTarget?.isConnected ? returnFocusTarget : undefined)}
        container={typeof document === "undefined" ? undefined : document.querySelector("#app-top-modal-root") || undefined}
        aria-labelledby={titleId}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-black/10 px-5 py-4 sm:px-6 dark:border-white/10">
          <div className="min-w-0">
            <GlassDialogTitle id={titleId} className="!text-lg">测速设置</GlassDialogTitle>
            <GlassDialogDescription className="!mt-0.5 !text-xs">节点和线程设置即时生效</GlassDialogDescription>
          </div>
          <GlassButton
            type="button"
            className="!size-10 !px-0"
            aria-label="关闭测速设置"
            onClick={close}
            icon={<X size={18} aria-hidden="true" />}
          />
        </header>

        <div className="mx-1 mb-4 min-h-0 min-w-0 overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          <div className="divide-y divide-black/10 overflow-x-clip px-4 pb-[max(0.25rem,env(safe-area-inset-bottom))] sm:px-5 dark:divide-white/10">
            <SpeedSettingsSection
              headingId="speed-node-title"
              title="测速节点"
              icon={<Server size={18} />}
            >
              <GlassSelect
                className="speed-node-select mt-3 min-w-0 !w-full !gap-0"
                label={<span className="sr-only">测速节点</span>}
                placeholder="选择测速节点"
                options={selectOptions}
                value={selectedUrl}
                onValueChange={(value) => { if (value) onSelectedUrlChange(value); }}
              />
              {(nodeListLoading || nodeListError) && (
                <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400" role="status">
                  <span>{nodeListLoading ? "正在更新节点列表…" : nodeListError}</span>
                  {nodeListError && !nodeListLoading && (
                    <GlassButton type="button" size="sm" className="shrink-0" onClick={onRefreshNodes}>重新获取</GlassButton>
                  )}
                </div>
              )}
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">运行中切换节点会立即重新测速。</p>
              <details className="mt-1">
                <summary className="w-fit cursor-pointer py-1 text-xs font-medium text-[var(--app-accent-700)] dark:text-[var(--app-accent-300)]">查看当前文件地址</summary>
                <code className="mt-1 block break-all text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">{selectedUrl}</code>
              </details>
            </SpeedSettingsSection>

            <SpeedSettingsSection
              headingId="speed-threads-title"
              title="并发线程"
              icon={<Cpu size={18} />}
              aside={(
                <div className="flex shrink-0 items-center gap-2">
                  <GlassInput
                    aria-label="测速线程数"
                    type="number"
                    min={SPEED_TEST_MIN_THREADS}
                    max={SPEED_TEST_MAX_THREADS}
                    value={String(threadCount)}
                    onValueChange={onThreadCountChange}
                    clearable={false}
                    optics={INPUT_OPTICS}
                    size="md"
                    className="w-[4.5rem]"
                    inputClassName="text-center font-semibold tabular-nums"
                  />
                  <span className="text-xs text-neutral-500 dark:text-zinc-400">条</span>
                </div>
              )}
            >
              <div className="speed-range-slider mt-1">
                <RangeSlider
                  value={threadCount}
                  onChange={onThreadCountChange}
                  min={SPEED_TEST_MIN_THREADS}
                  max={SPEED_TEST_MAX_THREADS}
                  step={1}
                  label="测速线程数"
                  showValue={false}
                  size="md"
                />
              </div>
              <div className="flex items-center justify-between px-1 text-xs text-zinc-500 dark:text-zinc-400">
                <span>低并发 · {SPEED_TEST_MIN_THREADS}</span>
                <span>高并发 · {SPEED_TEST_MAX_THREADS}</span>
              </div>
              <div className="mt-3">
                <GlassTabs
                  aria-label="常用线程数"
                  size="sm"
                  value={THREAD_PRESETS.includes(Number(threadCount)) ? String(threadCount) : null}
                  onValueChange={(value) => onThreadCountChange(Number(value))}
                  className="w-full [&_[role=radio]]:min-w-0 [&_[role=radio]]:flex-1 [&_[role=radio]]:px-0"
                  options={THREAD_PRESETS.map((count) => ({ value: String(count), label: `${count} 线程` }))}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                实际并发数受浏览器和节点协议限制。使用 HTTP/1.1 时，同一域名通常最多同时传输 6 条，其余任务排队等待。
              </p>
            </SpeedSettingsSection>

            <SpeedSettingsSection
              headingId="custom-node-title"
              title="自定义节点"
              icon={<Link2 size={18} />}
              aside={(
                <GlassButton
                  type="button"
                  size="sm"
                  className="!px-3"
                  icon={addOpen ? <ChevronUp size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                  iconPosition="start"
                  aria-label={addOpen ? "收起添加节点" : "添加节点"}
                  aria-expanded={addOpen}
                  onClick={() => setAddOpen((value) => !value)}
                >{addOpen ? "收起" : "添加节点"}</GlassButton>
              )}
            >
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">使用支持跨域访问的 HTTP 或 HTTPS 文件地址。</p>
              {customNodes.length > 0 && (
                <ul className="mt-4 space-y-2" aria-label="已保存的自定义测速节点">
                  {customNodes.map((node) => (
                    <li key={node.id} className="flex min-w-0 items-center gap-2">
                      <GlassButton
                        type="button"
                        className="!h-auto min-w-0 flex-1 !justify-start !rounded-2xl !px-3 !py-2 text-left"
                        aria-pressed={selectedUrl === node.value}
                        onClick={() => onSelectedUrlChange(node.value)}
                      >
                        <span className="flex min-w-0 flex-col items-start gap-1">
                          <span className="flex w-full min-w-0 items-center gap-2 text-sm font-medium">
                            {selectedUrl === node.value && <Check size={14} className="shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />}
                            <span className="truncate">{node.label}</span>
                          </span>
                          <span className="block w-full truncate font-mono text-[10px] text-neutral-500 dark:text-zinc-400">{node.value}</span>
                        </span>
                      </GlassButton>
                      <GlassButton
                        type="button"
                        className="!size-9 !px-0 text-rose-600 dark:text-rose-300"
                        aria-label={`删除 ${node.label}`}
                        onClick={() => onDeleteCustomNode(node.id)}
                        icon={<Trash2 size={16} aria-hidden="true" />}
                      />
                    </li>
                  ))}
                </ul>
              )}
              {addOpen && (
                <form className="mt-4 space-y-3" onSubmit={saveCustomNode}>
                  <div>
                    <label htmlFor="custom-speed-name" className="mb-1.5 block text-xs font-medium">节点名称</label>
                    <GlassInput
                      id="custom-speed-name"
                      value={customLabel}
                      onValueChange={setCustomLabel}
                      type="text"
                      maxLength={40}
                      clearLabel="清空节点名称"
                      optics={INPUT_OPTICS}
                      className="w-full"
                      inputClassName="text-base"
                      placeholder="例如：自建测速文件"
                      autoComplete="off"
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-speed-url" className="mb-1.5 block text-xs font-medium">文件 URL</label>
                    <GlassInput
                      id="custom-speed-url"
                      value={customUrl}
                      onValueChange={setCustomUrl}
                      type="url"
                      clearLabel="清空文件地址"
                      optics={INPUT_OPTICS}
                      className="w-full"
                      inputClassName="text-base"
                      placeholder="https://a.test/file.bin"
                      autoComplete="url"
                    />
                  </div>
                  <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-zinc-400">HTTPS 页面无法请求 HTTP 地址；目标服务器还需要允许浏览器跨域读取。</p>
                  {customError && <p className="text-xs text-rose-600 dark:text-rose-300" role="alert">{customError}</p>}
                  <GlassButton type="submit" size="md" material="tinted" className="app-accent-solid w-full">保存并选择</GlassButton>
                </form>
              )}
            </SpeedSettingsSection>

            <p className="flex items-start gap-2 pt-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
              <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              持续测速会反复下载所选文件并消耗大量流量，只有手动点击“停止测速”才会结束。请勿用于未经授权的地址。
            </p>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
