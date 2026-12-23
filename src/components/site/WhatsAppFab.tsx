import { whatsappUrl } from "@/lib/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-lift transition-transform hover:scale-105 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
