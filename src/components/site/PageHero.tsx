import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { Eyebrow } from "./Section";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumb,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  crumb: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="bg-navy text-primary-foreground blueprint-grid">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-orange">Home</Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span aria-current="page" className="text-primary-foreground">{crumb}</span>
          </nav>
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{lead}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </div>
    </section>
  );
}
