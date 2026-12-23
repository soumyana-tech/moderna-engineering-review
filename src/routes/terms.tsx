import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";
import { placeholders, site } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageMeta({
      title: "Terms & Conditions | Moderna MEP Design Review",
      description:
        "Terms and conditions for using the Moderna MEP Design Review website and submitting enquiries and drawings for independent review.",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lead="The terms that apply when you use this website and submit an enquiry or drawings."
    >
      <div>
        <h2>About this website</h2>
        <p>
          This website is operated by {site.name}. It provides general information about our independent design
          review and site inspection services. Nothing on this website is engineering advice for a specific project.
        </p>
      </div>
      <div>
        <h2>Nature of our services</h2>
        <p>
          Our reviews provide independent technical observations and recommendations based on the drawings and
          information supplied to us. They are not a statutory approval, certification or guarantee of compliance,
          and they do not transfer design responsibility from the appointed design team.
        </p>
        <p>
          The scope, deliverables, fees and terms of any review or inspection are agreed separately in writing for
          each project. Site inspection services are offered subject to project scope and professional qualifications.
        </p>
      </div>
      <div>
        <h2>Enquiries and uploaded drawings</h2>
        <ul>
          <li>Submitting an enquiry does not create an appointment or contract.</li>
          <li>Only upload drawings and documents that you are entitled to share with us.</li>
          <li>You keep all rights in the drawings you upload. We use them only to assess and respond to your enquiry.</li>
          <li>Do not upload files containing malicious software or unlawful content.</li>
        </ul>
      </div>
      <div>
        <h2>Website content</h2>
        <p>
          The text, graphics and illustrations on this website belong to {site.name} or its licensors and may not be
          reproduced without permission. Illustrations and photographs are for illustration only and do not depict
          specific client projects.
        </p>
      </div>
      <div>
        <h2>Liability</h2>
        <p>
          We take care to keep this website accurate and available, but it is provided as general information without
          warranty. To the extent the law allows, we are not liable for loss arising from reliance on website content.
        </p>
      </div>
      <div>
        <h2>Changes and contact</h2>
        <p>
          We may update these terms from time to time. Questions about them can be sent to{" "}
          {site.email ?? placeholders.email} or through the contact page of this website.
        </p>
      </div>
    </LegalPage>
  );
}
