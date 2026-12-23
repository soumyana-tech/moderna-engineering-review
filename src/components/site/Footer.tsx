import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { allServices } from "@/lib/services";
import { placeholders, site, whatsappUrl } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const linkCls = "text-sm text-primary-foreground/75 transition-colors hover:text-orange";
const headCls = "font-mono text-xs font-medium uppercase tracking-[0.18em] text-orange";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground blueprint-grid">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:px-8">
        <div>
          <Logo onDark />
          <p className="mt-6 font-display text-base font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-primary-foreground/75">{site.descriptor}</p>
          <p className="mt-5 border-l-2 border-orange pl-4 font-display text-lg font-medium italic">
            “{site.tagline}”
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className={headCls}>Quick Links</h2>
          <ul className="mt-5 space-y-3">
            <li><Link to="/" className={linkCls}>Home</Link></li>
            <li><Link to="/about" className={linkCls}>About Us</Link></li>
            <li><Link to="/our-process" className={linkCls}>Our Process</Link></li>
            <li><Link to="/contact" className={linkCls}>Contact Us</Link></li>
            <li><Link to="/privacy-policy" className={linkCls}>Privacy Policy</Link></li>
            <li><Link to="/terms" className={linkCls}>Terms &amp; Conditions</Link></li>
          </ul>
        </nav>

        <nav aria-label="Our services">
          <h2 className={headCls}>Our Services</h2>
          <ul className="mt-5 space-y-3">
            {allServices.map((s) => (
              <li key={s.slug}>
                <Link to={s.path} className={linkCls}>{s.navLabel}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headCls}>Contact Details</h2>
          <ul className="mt-5 space-y-4 text-sm text-primary-foreground/75">
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-orange" />
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-orange">
                WhatsApp: {site.whatsappDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              {site.email ? (
                <a href={`mailto:${site.email}`} className="hover:text-orange">{site.email}</a>
              ) : (
                <span>{placeholders.email}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              {site.phone ? (
                <a href={`tel:${site.phone}`} className="hover:text-orange">{site.phone}</a>
              ) : (
                <span>{placeholders.phone}</span>
              )}
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              <span>{site.address ?? placeholders.address}</span>
            </li>
            <li className="flex gap-3">
              <Linkedin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
              {site.linkedinUrl ? (
                <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-orange">
                  LinkedIn
                </a>
              ) : (
                <span>{placeholders.linkedin}</span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-primary-foreground/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">{site.coreMessage}</p>
        </div>
      </div>
    </footer>
  );
}
