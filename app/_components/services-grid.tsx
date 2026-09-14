import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { ServiceCard } from "@/components/system/service-card";
import { Reveal } from "@/components/motion/reveal";
import { services } from "@/content/services";

export function ServicesGrid({
  overline = "Capabilities · Connected Services",
  title = "Connected services supporting movement, sourcing, execution and operations",
  children,
}: {
  overline?: string;
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeader overline={overline} title={title}>
          {children}
        </SectionHeader>
        <Reveal>
          <ul className="mt-12 grid grid-cols-12 gap-6">
            {services.map((service) => (
              <li
                key={service.slug}
                data-reveal
                className="col-span-12 flex opacity-0 md:col-span-6 lg:col-span-4"
              >
                <ServiceCard service={service} className="w-full" />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
