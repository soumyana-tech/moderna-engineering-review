import { processSteps } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function ProcessTimeline({ onDark = false }: { onDark?: boolean }) {
  return (
    <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-7 top-0 h-full w-px lg:left-0 lg:top-7 lg:h-px lg:w-full",
          onDark ? "bg-primary-foreground/25" : "bg-border",
        )}
      />
      {processSteps.map((step, i) => (
        <li key={step.title} className="reveal relative flex gap-5 lg:flex-col lg:gap-0">
          <span
            className={cn(
              "relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-orange",
              onDark ? "bg-navy text-primary-foreground" : "bg-background text-navy",
            )}
          >
            <step.icon className="size-6" aria-hidden="true" />
          </span>
          <div className="lg:mt-6 lg:pr-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-orange">
              Step {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={cn("mt-2 text-lg font-semibold", onDark ? "text-primary-foreground" : "text-navy")}>
              {step.title}
            </h3>
            <p className={cn("mt-2 text-sm leading-relaxed", onDark ? "text-primary-foreground/75" : "text-muted-foreground")}>
              {step.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
