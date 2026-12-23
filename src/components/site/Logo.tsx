import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <rect width="64" height="64" rx="12" className="fill-navy" />
      <path
        d="M14 46V18l18 20 18-20v28"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-foreground"
      />
      <circle cx="32" cy="48" r="4.5" className="fill-orange" />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={onDark ? "rounded-xl ring-1 ring-primary-foreground/30" : ""} />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            onDark ? "text-primary-foreground" : "text-navy",
          )}
        >
          MODERNA
        </span>
        <span
          className={cn(
            "mt-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.18em]",
            onDark ? "text-primary-foreground/70" : "text-blue",
          )}
        >
          MEP Design Review
        </span>
      </span>
    </span>
  );
}
