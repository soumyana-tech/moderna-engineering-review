import type { ReactNode } from "react";

import { PageHero } from "./PageHero";

export function LegalPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} crumb={title} />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy [&_li]:mt-2 [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-foreground/85 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-foreground/85">
          {children}
        </div>
      </section>
    </>
  );
}
