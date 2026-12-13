import { LogOut, Plus, UserRound } from "lucide-react";
import {
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
} from "@/components/liquid-glass/glass-menu";
import { accountDisplayName, accountPackageDescription } from "@/domain/accounts";

export default function AccountMenu({ accounts, currentId, onSelect, onAdd, onRemove }) {
  return (
    <>
      <GlassMenuGroup>
        <GlassMenuLabel className="flex items-center justify-between">
          <span>账号切换</span>
          <span>{accounts.length} 个</span>
        </GlassMenuLabel>
        <GlassMenuRadioGroup value={currentId} onValueChange={onSelect}>
          {accounts.map((account) => (
            <GlassMenuRadioItem
              key={account.id}
              value={account.id}
              closeOnSelect
              className="!h-auto min-h-12 !rounded-xl px-2.5 py-2 whitespace-normal"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-neutral-500 dark:bg-white/[0.08] dark:text-neutral-400">
                <UserRound size={16} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{accountDisplayName(account)}</span>
                <span className="block truncate text-[11px] text-neutral-500 dark:text-neutral-400">{accountPackageDescription(account)}</span>
              </span>
            </GlassMenuRadioItem>
          ))}
        </GlassMenuRadioGroup>
      </GlassMenuGroup>
      <GlassMenuSeparator />
      <GlassMenuItem onSelect={onAdd} className="!h-10 !rounded-xl">
        <Plus aria-hidden="true" />添加账号
      </GlassMenuItem>
      {currentId && (
        <GlassMenuItem destructive onSelect={onRemove} className="!h-10 !rounded-xl">
          <LogOut aria-hidden="true" />移除当前账号
        </GlassMenuItem>
      )}
    </>
  );
}
