import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import type { Service } from "@/lib/services";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative">
      <div className="aspect-[16/10] overflow-hidden bg-navy">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
        <span className="absolute left-4 top-4 rounded-sm bg-navy-deep/85 px-2.5 py-1 font-mono text-xs font-medium tracking-[0.16em] text-primary-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute -bottom-6 right-5 flex size-14 items-center justify-center rounded-md bg-orange text-orange-foreground shadow-card">
          <service.icon className="size-6" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-8">
        <h3 className="text-xl font-semibold text-navy">{service.title}</h3>
        <ul className="mt-4 flex-1 space-y-2.5">
          {service.scope.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          to={service.path}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy"
        >
          View service details
          <span className="sr-only">: {service.title}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
