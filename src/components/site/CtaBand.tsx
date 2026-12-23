import { Link } from "@tanstack/react-router";
import { ArrowRight, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBand({
  title = "Before You Build, Let Us Review.",
  text = "An independent technical review today can help identify potential design issues before they become expensive construction problems.",
  service,
}: {
  title?: string;
  text?: string;
  service?: string;
}) {
  const search = service ? { service } : {};
  return (
    <section className="bg-navy-deep text-primary-foreground blueprint-grid">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl border-l-4 border-orange pl-6">
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button asChild variant="accent" size="xl">
            <Link to="/contact" search={search} hash="enquiry">
              Request a Consultation <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="onDark" size="xl">
            <Link to="/contact" search={search} hash="enquiry">
              <Upload /> Submit Your Drawings
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
