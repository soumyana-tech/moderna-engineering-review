import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { Section, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { processSteps } from "@/lib/site-content";

export const Route = createFileRoute("/our-process")({
  head: () =>
    pageMeta({
      title: "Our Review Process | Third-Party Engineering Review | Moderna MEP Design Review",
      description:
        "How our third-party engineering review works: submit drawings, technical assessment, observations, a structured review report and a final consultation.",
    }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="A clear, structured review in five steps"
        lead="Every review follows the same disciplined sequence, so you know what we need from you, what we are doing, and what you will receive."
        crumb="Our Process"
      >
        <Button asChild variant="accent" size="xl">
          <Link to="/contact" hash="enquiry">
            Submit Your Drawings <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Overview" title="From drawings to decisions" />
        <div className="mt-14">
          <ProcessTimeline />
        </div>
      </Section>

      <Section tone="surface" className="blueprint-grid-light">
        <SectionHeading eyebrow="Step by Step" title="What happens at each stage" />
        <ol className="mt-12 space-y-6">
          {processSteps.map((step, i) => (
            <li key={step.title} className="reveal grid gap-6 rounded-lg border border-border bg-card p-7 shadow-card lg:grid-cols-[auto_1.3fr_1fr] lg:gap-10 lg:p-9">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <span className="font-display text-5xl font-bold text-orange">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex size-12 items-center justify-center rounded-md bg-navy text-primary-foreground">
                  <step.icon className="size-6" aria-hidden="true" />
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{step.detail}</p>
              </div>
              <dl className="grid gap-4 text-sm">
                <div className="border-l-2 border-blue pl-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-blue">You provide</dt>
                  <dd className="mt-1 text-foreground/85">{step.youProvide}</dd>
                </div>
                <div className="border-l-2 border-orange pl-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-blue">You receive</dt>
                  <dd className="mt-1 text-foreground/85">{step.youReceive}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand />
    </>
  );
}
