import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const tones = {
  white: "bg-background",
  surface: "bg-surface",
  navy: "bg-navy text-primary-foreground blueprint-grid",
} as const;

export function Section({
  tone = "white",
  id,
  className,
  children,
}: {
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(tones[tone], "py-20 lg:py-28", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em]",
        onDark ? "text-orange" : "text-blue",
      )}
    >
      <span className="h-px w-8 bg-orange" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  onDark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <h2 className={cn("mt-4 text-3xl font-bold sm:text-4xl", onDark ? "text-primary-foreground" : "text-navy")}>
        {title}
      </h2>
      {children ? (
        <div className={cn("mt-5 text-lg leading-relaxed", onDark ? "text-primary-foreground/80" : "text-muted-foreground")}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
