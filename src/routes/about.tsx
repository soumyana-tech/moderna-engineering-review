import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Info } from "lucide-react";

import aboutImg from "@/assets/about-review-team.webp";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { allServices } from "@/lib/services";
import { site } from "@/lib/site";
import { clients, reviewReasons, whyChoose } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta({
      title: "About Us | Building Services Engineering Consultant | Moderna MEP Design Review",
      description:
        "Moderna MEP Design Review is an independent technical review consultancy helping clients evaluate engineering drawings before and during construction.",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Independent Expertise. Better Engineering Decisions."
        lead="We are an independent technical review consultancy. Our only product is a clear, honest assessment of your engineering drawings."
        crumb="About Us"
        aside={
          <img
            src={aboutImg}
            alt="Two engineers reviewing building services drawings at a table"
            width={1200}
            height={900}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-lift ring-1 ring-primary-foreground/20"
          />
        }
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="Who We Are" title="A second pair of eyes with no stake in the outcome">
              <p>
                {site.name} helps clients evaluate engineering drawings and construction-related designs before and
                during execution. We review building plans, plumbing systems, pipelines, drainage networks, fire
                safety designs and MEP coordination drawings.
              </p>
              <p className="mt-4">
                Because we do not design, supply or install the systems we review, our observations are made on
                technical merit alone. That independence is the reason clients come to us, and we protect it.
              </p>
            </SectionHeading>
            <p className="mt-8 border-l-4 border-orange pl-5 font-display text-xl font-semibold text-navy">
              {site.coreMessage}
            </p>
          </div>
          <div className="rounded-lg bg-surface p-8 blueprint-grid-light">
            <h3 className="text-xl font-semibold text-navy">Why independent reviews matter</h3>
            <ul className="mt-6 space-y-4">
              {reviewReasons.map((r) => (
                <li key={r} className="flex gap-3 text-foreground/85">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange text-orange-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="navy">
        <SectionHeading eyebrow="How We Work" title="The principles behind every review" onDark />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w) => (
            <div key={w.title} className="reveal border-t border-primary-foreground/25 pt-6">
              <w.icon className="size-7 text-orange" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What We Review" title="Our areas of practice" />
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {allServices.map((s) => (
                <li key={s.slug}>
                  <Link to={s.path} className="group flex items-center gap-4 py-4">
                    <s.icon className="size-5 shrink-0 text-blue" aria-hidden="true" />
                    <span className="min-w-0 flex-1 font-semibold text-navy group-hover:text-blue">{s.title}</span>
                    <ArrowRight className="size-4 shrink-0 text-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Who We Serve" title="Clients across the project team" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {clients.map((c) => (
                <li key={c.title} className="flex items-center gap-3 rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium text-navy">
                  <c.icon className="size-4 shrink-0 text-blue" aria-hidden="true" />
                  {c.title}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3 rounded-md border-l-4 border-blue bg-accent p-5 text-sm leading-relaxed text-foreground/85">
              <Info className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
              <p>
                <strong className="text-navy">A note on scope.</strong> Our reviews provide independent technical
                observations and recommendations. They do not replace statutory approvals, and responsibility for the
                design remains with the appointed design team.
              </p>
            </div>
            <Button asChild className="mt-8" size="lg">
              <Link to="/our-process">
                How a review works <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
