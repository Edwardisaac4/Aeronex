import type { Service, ServiceSlug } from "@/types/service";
import { SERVICES } from "@/lib/constants";
import { cargoLogistics } from "./cargo-logistics";
import { procurement } from "./procurement";
import { contracting } from "./contracting";
import { generalTrading } from "./general-trading";
import { aviationSupport } from "./aviation-support";
import { energySupport } from "./energy-support";
import { agriculture } from "./agriculture";

const bySlug: Record<ServiceSlug, Service> = {
  "cargo-logistics": cargoLogistics,
  procurement,
  contracting,
  "general-trading": generalTrading,
  "aviation-support": aviationSupport,
  "energy-support": energySupport,
  agriculture,
};

/**
 * The single source for the services grid, the services index, generateStaticParams, and the
 * quote form's select. Order follows Appendix B, which is the order the client uses.
 */
export const services: readonly Service[] = SERVICES.map(({ slug }) => bySlug[slug]);

export function getService(slug: string): Service | undefined {
  return Object.hasOwn(bySlug, slug) ? bySlug[slug as ServiceSlug] : undefined;
}
