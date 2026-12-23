import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/site/ServicePage";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";

const service = services["site-inspection"];

export const Route = createFileRoute("/site-inspection")({
  head: () => pageMeta({ title: service.seoTitle, description: service.seoDescription }),
  component: Page,
});

function Page() {
  return <ServicePage service={service} />;
}
