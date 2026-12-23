import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { type Service, allServices } from "@/lib/services";
import { whatsappUrl } from "@/lib/site";

import { CtaBand } from "./CtaBand";
import { PageHero } from "./PageHero";
import { ProcessTimeline } from "./ProcessTimeline";
import { Schematic } from "./Schematic";
import { Section, SectionHeading } from "./Section";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ServicePage({ service }: { service: Service }) {
  const others = allServices.filter((s) => s.slug !== service.slug);
  return (
    <>
      <PageHero
        eyebrow={service.slug === "site-inspection" ? "Site Services" : "Design Review Service"}
        title={service.title}
        lead={service.summary}
        crumb={service.navLabel}
        aside={
          <img
            src={service.image}
            alt={service.imageAlt}
            width={1200}
            height={900}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-lift ring-1 ring-primary-foreground/20"
          />
        }
      >
        <Button asChild variant="accent" size="xl">
          <Link to="/contact" search={{ service: service.slug }} hash="enquiry">
            Request This Review <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="onDark" size="xl">
          <a
            href={whatsappUrl(`Hello Moderna MEP Design Review, I would like to enquire about ${service.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> WhatsApp Enquiry
          </a>
        </Button>
      </PageHero>

      <Section>
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Service Scope" title="What the review covers">
              {service.intro.map((p) => (
                <p key={p} className="mt-4 first:mt-0">{p}</p>
              ))}
            </SectionHeading>
            <ul className="mt-8 grid gap-3">
              {service.scope.map((item) => (
                <li key={item} className="reveal flex items-start gap-3 rounded-md border border-border bg-surface px-4 py-3.5 font-medium text-navy">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange text-orange-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {service.note ? (
              <p className="mt-6 flex gap-3 rounded-md border-l-4 border-blue bg-accent p-4 text-sm leading-relaxed text-foreground/80">
                <Info className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
                {service.note}
              </p>
            ) : null}
          </div>
          <div className="lg:sticky lg:top-36">
            <Schematic slug={service.slug} />
          </div>
        </div>
      </Section>

      <Section tone="surface" className="blueprint-grid-light">
        <SectionHeading eyebrow="Review Focus" title="What we look for" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {service.focus.map((f, i) => (
            <div key={f.title} className="reveal rounded-lg border border-border bg-card p-7 shadow-card">
              <p className="font-mono text-sm font-medium text-orange">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold text-navy">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Benefits" title="Why an independent review helps" />
        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {service.benefits.map((b) => (
            <div key={b.title} className="reveal border-t-2 border-navy pt-5">
              <h3 className="text-lg font-semibold text-navy">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <SectionHeading eyebrow="Process" title="How the review works" onDark>
          <p>Five clear steps from your first enquiry to the final consultation.</p>
        </SectionHeading>
        <div className="mt-14">
          <ProcessTimeline onDark />
        </div>
        <Button asChild variant="onDark" size="lg" className="mt-12">
          <Link to="/our-process">
            See the full process <ArrowRight />
          </Link>
        </Button>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Related" title="Other services" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              to={o.path}
              className="group flex items-center gap-4 rounded-lg border border-border bg-card p-5 shadow-card transition-colors hover:border-blue"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-navy">
                <o.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 font-semibold text-navy">{o.navLabel}</span>
              <ArrowRight className="size-4 shrink-0 text-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand service={service.slug} />
    </>
  );
}
