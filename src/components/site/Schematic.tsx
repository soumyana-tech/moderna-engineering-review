import type { ReactNode } from "react";

import type { ServiceSlug } from "@/lib/services";

// Simple line schematics drawn in the style of a drawing sheet, one per service.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const thin = { ...s, strokeWidth: 1, opacity: 0.55 } as const;
const hot = { ...s, className: "stroke-orange" } as const;

const drawings: Record<ServiceSlug, { label: string; body: ReactNode }> = {
  "building-design-review": {
    label: "GA PLAN",
    body: (
      <>
        <rect x="50" y="40" width="300" height="160" {...s} strokeWidth={3} />
        <path d="M150 40v70h-100M150 110h90v90M240 110h110M240 40v40M240 100v10" {...s} />
        <path d="M150 150a22 22 0 0 1 22-22M240 170a22 22 0 0 0-22 22" {...thin} />
        <path d="M50 222h300M50 216v12M350 216v12M150 216v12M240 216v12" {...thin} />
        <circle cx="295" cy="150" r="20" {...hot} />
        <path d="M309 164l22 22" {...hot} />
      </>
    ),
  },
  "plumbing-design-review": {
    label: "WATER SUPPLY RISER",
    body: (
      <>
        <path d="M90 220V40M110 220V40" {...s} />
        <path d="M110 70h170M110 130h170M110 190h170" {...s} />
        <path d="M90 85h210M90 145h210M90 205h210" {...hot} />
        {[70, 130, 190].map((y) => (
          <g key={y}>
            <path d={`M150 ${y - 7}l14 14v-14l-14 14z`} {...s} />
            <circle cx="280" cy={y} r="6" {...s} />
            <circle cx="300" cy={y + 15} r="6" {...hot} />
            <path d={`M320 ${y - 12}h40v34h-40z`} {...thin} />
          </g>
        ))}
        <path d="M70 232h60" {...thin} />
      </>
    ),
  },
  "pipeline-design-review": {
    label: "PIPELINE ROUTE",
    body: (
      <>
        <path d="M30 170h110a20 20 0 0 0 20-20V100a20 20 0 0 1 20-20h190" {...s} strokeWidth={6} />
        <path d="M70 158v24M110 158v24M210 68v24M270 68v24M330 68v24" {...s} />
        <path d="M90 182v30M80 212h20M240 92v120M230 212h20M320 92v120M310 212h20" {...thin} />
        <path d="M40 140h50M82 134l8 6-8 6M200 50h60M252 44l8 6-8 6" {...hot} />
        <path d="M30 212h340" {...thin} />
      </>
    ),
  },
  "drainage-sewerage-review": {
    label: "DRAINAGE LONG SECTION",
    body: (
      <>
        <path d="M30 70h340" {...thin} />
        <path d="M60 70v70h30V70M185 70v95h30V70M310 70v120h30V70" {...s} />
        <path d="M90 132l95 22M215 158l95 22M340 184l30 7" {...s} strokeWidth={5} />
        <path d="M105 112l65 15M168 120l4 8-9 2" {...hot} />
        <path d="M230 138l65 15M293 146l4 8-9 2" {...hot} />
        <path d="M75 50v14M200 50v14M325 50v14" {...thin} />
        <path d="M60 215h280M60 209v12M200 209v12M340 209v12" {...thin} />
      </>
    ),
  },
  "fire-safety-design-review": {
    label: "SPRINKLER LAYOUT",
    body: (
      <>
        <rect x="40" y="150" width="60" height="50" {...s} />
        <circle cx="70" cy="175" r="14" {...s} />
        <path d="M100 175h30V60h230" {...hot} strokeWidth={4} />
        {[170, 230, 290, 350].map((x) => (
          <g key={x}>
            <path d={`M${x} 60v150`} {...s} />
            {[100, 150, 200].map((y) => (
              <circle key={y} cx={x} cy={y} r="5" {...s} />
            ))}
          </g>
        ))}
        <path d="M118 108l24 24M142 108l-24 24" {...s} />
      </>
    ),
  },
  "mep-coordination-review": {
    label: "CEILING VOID SECTION",
    body: (
      <>
        <path d="M30 50h340M30 210h340" {...s} strokeWidth={3} />
        <path d="M30 42l12-12M70 42l12-12M110 42l12-12M150 42l12-12M190 42l12-12M230 42l12-12M270 42l12-12M310 42l12-12M350 42l12-12" {...thin} />
        <rect x="60" y="75" width="130" height="55" {...s} />
        <path d="M60 75l130 55M190 75L60 130" {...thin} />
        <circle cx="235" cy="100" r="16" {...s} />
        <circle cx="280" cy="100" r="16" {...s} />
        <path d="M150 160h190v14H150z" {...s} />
        <path d="M100 50v25M150 50v25M235 50v34M280 50v34M170 50v110M320 50v110" {...thin} />
        <circle cx="178" cy="140" r="22" {...hot} strokeDasharray="5 5" />
      </>
    ),
  },
  "site-inspection": {
    label: "INSPECTION RECORD",
    body: (
      <>
        <rect x="60" y="40" width="150" height="180" rx="4" {...s} />
        <path d="M110 40v-10h50v10" {...s} />
        {[80, 115, 150, 185].map((y) => (
          <g key={y}>
            <path d={`M80 ${y}l6 6 10-12`} {...hot} />
            <path d={`M110 ${y}h80`} {...thin} />
          </g>
        ))}
        <path d="M250 60v70a20 20 0 0 0 20 20h90" {...s} strokeWidth={6} />
        <path d="M238 90h24M238 120h24M300 138v24M335 138v24" {...s} />
        <path d="M250 190h110M250 184v12M360 184v12" {...thin} />
      </>
    ),
  },
};

export function Schematic({ slug }: { slug: ServiceSlug }) {
  const d = drawings[slug];
  return (
    <figure className="overflow-hidden rounded-lg bg-navy text-primary-foreground shadow-lift blueprint-grid">
      <svg viewBox="0 0 400 250" role="img" aria-label={`Schematic illustration: ${d.label.toLowerCase()}`} className="w-full">
        {d.body}
      </svg>
      <figcaption className="flex items-center justify-between border-t border-primary-foreground/20 px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-primary-foreground/70">
        <span>{d.label}</span>
        <span className="text-orange">Illustrative only</span>
      </figcaption>
    </figure>
  );
}
