import { twMerge } from "tailwind-merge";

export interface StatusBadgeProps {
  label: string;
  className?: string;
}

export function StatusBadge({ label, className }: StatusBadgeProps) {
  return (
    <span
      className={twMerge(
        "inline-flex items-center gap-2 rounded-full border border-status-border bg-status-soft px-3 py-1 font-mono text-xs font-medium text-status",
        className
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
      </span>
      <span>{label}</span>
    </span>
  );
}
