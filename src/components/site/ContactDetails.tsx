import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { placeholders, site, whatsappUrl } from "@/lib/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactDetails() {
  const rows = [
    { icon: Mail, label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null, fallback: placeholders.email },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phone ? `tel:${site.phone}` : null, fallback: placeholders.phone },
    { icon: MapPin, label: "Office", value: site.address, href: null, fallback: placeholders.address },
    { icon: Linkedin, label: "LinkedIn", value: site.linkedinUrl ? "Follow us on LinkedIn" : null, href: site.linkedinUrl, fallback: placeholders.linkedin },
  ];
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-navy p-7 text-primary-foreground blueprint-grid">
        <h3 className="text-xl font-semibold">Prefer WhatsApp?</h3>
        <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
          Send a quick message about your project and we will take it from there.
        </p>
        <p className="mt-4 font-mono text-lg">{site.whatsappDisplay}</p>
        <Button asChild variant="whatsapp" size="xl" className="mt-5 w-full">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Enquire on WhatsApp
          </a>
        </Button>
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border bg-card shadow-card">
        {rows.map((r) => (
          <li key={r.label} className="flex gap-4 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-navy">
              <r.icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{r.label}</p>
              {r.value && r.href ? (
                <a href={r.href} className="mt-1 block break-words font-medium text-blue hover:text-navy">{r.value}</a>
              ) : (
                <p className="mt-1 break-words font-medium text-navy">{r.value ?? r.fallback}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
