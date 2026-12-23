import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { reviewServices } from "@/lib/services";
import { site, whatsappUrl } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const navLink =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-blue focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
const activeProps = { className: "text-blue" };

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="hidden bg-navy-deep text-primary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs lg:px-8">
          <p className="font-mono uppercase tracking-[0.16em] text-primary-foreground/75">
            {site.positioning.join("  |  ")}
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium hover:text-orange"
          >
            <WhatsAppIcon className="size-3.5" />
            WhatsApp {site.whatsappDisplay}
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link to="/about" className={navLink} activeProps={activeProps}>
            About Us
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger className={`${navLink} inline-flex items-center gap-1`}>
              Services <ChevronDown className="size-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 p-2">
              {reviewServices.map((s) => (
                <DropdownMenuItem key={s.slug} asChild className="cursor-pointer gap-3 py-2.5">
                  <Link to={s.path}>
                    <s.icon className="size-4 text-blue" aria-hidden="true" />
                    {s.navLabel}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/site-inspection" className={navLink} activeProps={activeProps}>
            Site Inspection
          </Link>
          <Link to="/our-process" className={navLink} activeProps={activeProps}>
            Our Process
          </Link>
          <Link to="/contact" className={navLink} activeProps={activeProps}>
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="accent" className="hidden sm:inline-flex">
            <Link to="/contact" hash="enquiry">
              Request a Design Review
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto">
              <SheetTitle className="font-display text-navy">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="mt-4 flex flex-col px-4 pb-8">
                {(
                  [
                    ["/", "Home"],
                    ["/about", "About Us"],
                  ] as const
                ).map(([to, label]) => (
                  <Link key={to} to={to} onClick={close} className="border-b border-border py-3 font-medium">
                    {label}
                  </Link>
                ))}
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-blue">Services</p>
                {reviewServices.map((s) => (
                  <Link
                    key={s.slug}
                    to={s.path}
                    onClick={close}
                    className="flex items-center gap-3 border-b border-border py-3 text-sm font-medium"
                  >
                    <s.icon className="size-4 shrink-0 text-blue" aria-hidden="true" />
                    {s.navLabel}
                  </Link>
                ))}
                {(
                  [
                    ["/site-inspection", "Site Inspection"],
                    ["/our-process", "Our Process"],
                    ["/contact", "Contact Us"],
                  ] as const
                ).map(([to, label]) => (
                  <Link key={to} to={to} onClick={close} className="border-b border-border py-3 font-medium">
                    {label}
                  </Link>
                ))}
                <Button asChild variant="accent" size="xl" className="mt-6">
                  <Link to="/contact" hash="enquiry" onClick={close}>
                    Request a Design Review
                  </Link>
                </Button>
                <Button asChild variant="whatsapp" size="xl" className="mt-3">
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp Enquiry
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
