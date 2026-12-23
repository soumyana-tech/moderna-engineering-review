import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";
import { placeholders, site } from "@/lib/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageMeta({
      title: "Privacy Policy | Moderna MEP Design Review",
      description:
        "How Moderna MEP Design Review collects, uses and protects the contact details and project drawings you submit through this website.",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="How we handle the contact details and project drawings you share with us through this website."
    >
      <div>
        <h2>Information we collect</h2>
        <p>When you submit an enquiry we collect the information you enter in the form:</p>
        <ul>
          <li>Your name, company name, email address and phone number.</li>
          <li>The project location, the service you require and your project description.</li>
          <li>Any drawings or documents you choose to upload.</li>
        </ul>
        <p>If you contact us on WhatsApp, your messages are handled by WhatsApp under its own terms and privacy policy.</p>
      </div>
      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To respond to your enquiry and discuss the scope of a review.</li>
          <li>To assess the drawings you send in connection with that enquiry.</li>
          <li>To keep a record of our correspondence with you.</li>
        </ul>
        <p>We do not sell your information or use your drawings for any purpose other than your enquiry.</p>
      </div>
      <div>
        <h2>How drawings are handled</h2>
        <p>
          Uploaded files are sent over an encrypted connection and kept in private storage that is not publicly
          accessible. Uploads are limited to PDF, CAD and image formats, up to five files of 25 MB each per enquiry.
        </p>
      </div>
      <div>
        <h2>Sharing</h2>
        <p>
          Your information is accessed only by {site.name} and the service providers that host this website and its
          storage on our behalf. We may disclose information where the law requires it.
        </p>
      </div>
      <div>
        <h2>Retention and your choices</h2>
        <p>
          We keep enquiry information for as long as it is needed to respond to you and to maintain our business
          records. You can ask us to correct or delete the information and drawings you have submitted.
        </p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>
          For any privacy request, contact us at {site.email ?? placeholders.email} or through the contact page of
          this website.
        </p>
      </div>
    </LegalPage>
  );
}
