import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/types/service";
import { cn } from "@/lib/cn";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const imageSrc = service.image?.src ?? `/images/services/${service.slug}.jpg`;
  const imageAlt = service.image?.alt ?? service.name;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex min-h-[380px] sm:min-h-[420px] w-full flex-col justify-end overflow-hidden rounded border border-accent/30 bg-navy transition-all duration-500 hover:border-accent hover:shadow-2xl hover:shadow-accent/10",
        className,
      )}
    >
      {/* Top subtle accent hairline reveal on hover */}
      <div className="absolute left-0 top-0 z-20 h-0.5 w-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Full-bleed Photography Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-110"
        />
        {/* Layered Gradient Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/25 transition-all duration-500 group-hover:from-navy/95 group-hover:via-navy/85 group-hover:to-navy/50" />
      </div>

      {/* Bottom Content Area: Title + Expandable Hover Details */}
      <div className="relative z-10 flex flex-col justify-end p-5 sm:p-6">
        <div>
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-accent/90">
            Aeronex Capability
          </span>
          <h3 className="mt-1 font-display text-headline-sm font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-accent sm:text-headline-md">
            {service.name}
          </h3>
        </div>

        {/* Expandable Reveal Container */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-body-md leading-relaxed text-primary-fixed-dim opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
              {service.summary}
            </p>

            {/* Action Footer */}
            <div className="mt-5 flex items-center justify-between border-t border-accent/30 pt-3.5 opacity-0 transition-all duration-500 delay-150 group-hover:opacity-100">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-accent">
                View Specifications
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
