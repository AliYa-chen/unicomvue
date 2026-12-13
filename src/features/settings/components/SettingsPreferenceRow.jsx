export default function SettingsPreferenceRow({ title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 py-2 pr-2 pl-3 dark:border-zinc-700">
      <span className="min-w-0">
        <span className="block text-sm font-medium">{title}</span>
        <span className="mt-1 block text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {description}
        </span>
      </span>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
