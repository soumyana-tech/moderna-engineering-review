import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

import aboutImg from "@/assets/about-review-team.webp";
import heroImg from "@/assets/hero-design-review.webp";
import { ContactDetails } from "@/components/site/ContactDetails";
import { ContactForm } from "@/components/site/ContactForm";
import { CtaBand } from "@/components/site/CtaBand";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { Eyebrow, Section, SectionHeading } from "@/components/site/Section";
import { ServiceCard } from "@/components/site/ServiceCard";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { reviewServices, siteInspection } from "@/lib/services";
import { site } from "@/lib/site";
import { clients, reviewReasons, whyChoose } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta({
      title: "Independent MEP Design Review Consultant | Moderna MEP Design Review",
      description:
        "Independent third-party engineering review of building plans, plumbing, pipelines, drainage, fire protection and MEP coordination drawings. Design right, build better.",
    }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
        <img
          src={heroImg}
          alt="Engineer reviewing building plans with plumbing and drainage layouts on a large screen"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/90 to-navy-deep/30" />
        <div className="absolute inset-0 -z-10 blueprint-grid" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
          <div className="max-w-3xl">
            <Eyebrow onDark>{site.descriptor}</Eyebrow>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              Independent Engineering Design Review for <span className="text-orange">Safer, Smarter Buildings.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              We provide independent technical reviews of building plans, plumbing systems, pipelines, drainage
              networks and fire safety designs to help identify design discrepancies, improve coordination and support
              construction quality.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="xl">
                <Link to="/contact" hash="enquiry">
                  Request a Design Review <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <a href="#services">Explore Our Services</a>
              </Button>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15 bg-navy-deep/70 backdrop-blur-sm">
          <ul className="mx-auto grid max-w-7xl divide-y divide-primary-foreground/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
            {site.positioning.map((p, i) => (
              <li key={p} className="flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0">
                <span className="font-mono text-sm text-orange">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display font-semibold">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative">
            <img
              src={aboutImg}
              alt="Two engineers reviewing building services drawings at a table"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 right-4 hidden max-w-[15rem] rounded-lg bg-navy p-5 text-primary-foreground shadow-lift sm:block lg:-right-6">
              <ShieldCheck className="size-7 text-orange" aria-hidden="true" />
              <p className="mt-3 font-display font-semibold leading-snug">No stake in design, supply or installation.</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="About Moderna" title="Independent Expertise. Better Engineering Decisions.">
              <p>
                Moderna MEP Design Review is an independent technical review consultancy. We help clients evaluate
                engineering drawings and construction-related designs before and during execution, so decisions are
                made with a clear view of the technical risks.
              </p>
            </SectionHeading>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {reviewReasons.map((r) => (
                <li key={r} className="flex gap-3 text-sm font-medium text-foreground/85">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange text-orange-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-9" size="lg">
              <Link to="/about">
                More about us <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section tone="surface" id="services" className="blueprint-grid-light">
        <SectionHeading eyebrow="Our Core Services" title="Six areas of independent design review">
          <p>Each review is carried out against your drawings and reported as structured, referenced observations.</p>
        </SectionHeading>
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {reviewServices.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section tone="navy">
        <SectionHeading eyebrow="Our Review Process" title="Five steps from drawings to decisions" onDark />
        <div className="mt-14">
          <ProcessTimeline onDark />
        </div>
        <Button asChild variant="onDark" size="lg" className="mt-12">
          <Link to="/our-process">
            See the process in detail <ArrowRight />
          </Link>
        </Button>
      </Section>

      {/* Why choose */}
      <Section>
        <SectionHeading eyebrow="Why Choose Moderna?" title="A review you can act on" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w) => (
            <div key={w.title} className="reveal bg-card p-8 transition-colors hover:bg-surface">
              <span className="flex size-12 items-center justify-center rounded-md bg-navy text-primary-foreground">
                <w.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Who we serve */}
      <Section tone="surface">
        <SectionHeading eyebrow="Who We Serve" title="Residential, commercial and industrial projects">
          <p>We work with the people who commission, design and build, wherever an independent view adds confidence.</p>
        </SectionHeading>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clients.map((c) => (
            <li
              key={c.title}
              className="reveal flex items-center gap-4 rounded-lg border border-border bg-card p-5 shadow-card"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-blue">
                <c.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 font-semibold leading-snug text-navy">{c.title}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Site inspection */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Site Inspection Services" title="From the drawing to the site">
              <p>
                We can also offer independent site inspection services, subject to project scope and professional
                qualifications, to compare what has been installed with what was drawn.
              </p>
            </SectionHeading>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {siteInspection.scope.map((item) => (
                <li key={item} className="flex gap-3 rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium text-navy">
                  <Check className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-9" size="lg">
              <Link to="/site-inspection">
                Site inspection details <ArrowRight />
              </Link>
            </Button>
          </div>
          <img
            src={siteInspection.image}
            alt={siteInspection.imageAlt}
            loading="lazy"
            width={1200}
            height={900}
            className="reveal aspect-[4/3] w-full rounded-lg object-cover shadow-lift"
          />
        </div>
      </Section>

      <CtaBand />

      {/* Contact */}
      <Section tone="surface" id="contact">
        <SectionHeading eyebrow="Contact Us" title="Tell us about your project">
          <p>Share your project details and drawings, and we will review your enquiry.</p>
        </SectionHeading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm />
          <ContactDetails />
        </div>
      </Section>
    </>
  );
}
