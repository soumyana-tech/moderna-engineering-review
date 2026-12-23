import { createFileRoute } from "@tanstack/react-router";

import { ContactDetails } from "@/components/site/ContactDetails";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { SERVICE_OPTIONS } from "@/lib/enquiry-schema";
import { pageMeta } from "@/lib/seo";
import { allServices } from "@/lib/services";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" ? { service } : {};
  },
  head: () =>
    pageMeta({
      title: "Contact Us | Request a Design Review | Moderna MEP Design Review",
      description:
        "Request an independent engineering design review. Send your project details and upload drawings securely, or enquire on WhatsApp.",
    }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  const title = allServices.find((s) => s.slug === service)?.title;
  const defaultService = SERVICE_OPTIONS.find((o) => o === title);
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Request a Design Review"
        lead="Tell us about your project and attach the drawings you would like reviewed. You can also reach us directly on WhatsApp."
        crumb="Contact Us"
      />
      <Section tone="surface" id="enquiry">
        <SectionHeading eyebrow="Enquiry Form" title="Send your project details" />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm key={defaultService ?? "none"} {...(defaultService ? { defaultService } : {})} />
          <ContactDetails />
        </div>
      </Section>
    </>
  );
}
