import type { Service, ServiceSlug } from "@/types/service";
import { SERVICES } from "@/lib/constants";
import { cargoLogistics } from "./cargo-logistics";
import { aviationSupport } from "./aviation-support";
import { airlineAgency } from "./airline-agency";
import { procurement } from "./procurement";
import { contracting } from "./contracting";
import { generalTrading } from "./general-trading";

const bySlug: Record<ServiceSlug, Service> = {
  "cargo-logistics": cargoLogistics,
  "aviation-support": aviationSupport,
  "airline-agency": airlineAgency,
  procurement,
  contracting,
  "general-trading": generalTrading,
};

/**
 * The single source for the services grid, the services index, generateStaticParams, and the
 * quote form's select. Order follows Appendix B, which is the order the client uses.
 */
export const services: readonly Service[] = SERVICES.map(({ slug }) => bySlug[slug]);

export function getService(slug: string): Service | undefined {
  return Object.hasOwn(bySlug, slug) ? bySlug[slug as ServiceSlug] : undefined;
}
