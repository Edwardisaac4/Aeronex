import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/system/page-hero";
import { QuoteBand } from "@/app/_components/quote-band";
import { COMPANY, CONTACT } from "@/lib/constants";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Aeronex Integrated Service Ltd operates from a hangar at Murtala Muhammed International Airport, Lagos, with a second office at Baruwa Ipaja.",
  alternates: { canonical: absoluteUrl("/about") },
};

const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    statement:
      "To be West Africa's premier integrated aviation and commercial logistics partner, recognized across global supply chains for uncompromising safety, operational precision, and seamless cross-border execution.",
    focus: "Leading through airside proximity, advanced operational telemetry, and connected multi-disciplinary service delivery.",
    image: "/images/services/cargo-logistics.jpg",
    alt: "Aeronex air cargo logistics and freighter operations at Lagos airport",
  },
  mission: {
    title: "Our Mission",
    statement:
      "To deliver dependable, single-point business solutions across air freight, aviation support, strategic procurement, and contracting by combining our airside base at Lagos MMIA with rigorous ISBAH-aligned protocols, transparent communication, and accountable execution.",
    focus: "Eliminating coordination gaps for airlines, freight brokers, and corporate operators through dedicated 24/7 responsiveness.",
    image: "/images/hero-aog-dispatch.jpg",
    alt: "Aeronex flight operations engineers and AOG rapid dispatch on MMIA apron",
  },
};

const CORE_VALUES = [
  {
    title: "Safety & Precision",
    description: "Aviation-grade discipline and rigorous procedural compliance on every assignment.",
  },
  {
    title: "Single-Point Accountability",
    description: "One named coordinator managing your requirement end-to-end without handoff gaps.",
  },
  {
    title: "Responsive Execution",
    description: "24/7 flight ops readiness and rapid AOG dispatch directly from MMIA airside.",
  },
  {
    title: "Transparent Integrity",
    description: "Verifiable corporate filings, honest capacity checks, and clear communication.",
  },
];

const OPERATIONAL_PILLARS = [
  {
    title: "Operational Discipline",
    description:
      "Rigorous adherence to international handling protocols, standardized pre-flight checklists, and certified airside safety procedures.",
    image: "/images/pillars/operational-discipline.jpg",
    alt: "Aviation flight operations officer conducting pre-flight safety checklist by an aircraft on the MMIA tarmac",
  },
  {
    title: "Integrated Coverage",
    description:
      "Single-point operational management connecting international air freight, airside component staging, customs clearance, and multimodal haulage.",
    image: "/images/pillars/integrated-coverage.jpg",
    alt: "Connected airside operations covering cargo loading, ramp handling, and ground fleet coordination",
  },
  {
    title: "Technology Support",
    description:
      "Real-time consignment monitoring, live operations dispatch, and transparent documentation tracking from lodgement to final release.",
    image: "/images/pillars/technology-support.jpg",
    alt: "Modern digital flight dispatch operations room with radar tracking and telemetry displays",
  },
  {
    title: "Client Accountability",
    description:
      "Every client is assigned a dedicated coordinator who owns the requirement throughout its lifecycle, ensuring responsive answers and zero handoff friction.",
    image: "/images/pillars/client-focus.jpg",
    alt: "Aeronex operations executive consulting with client next to an aircraft on the airport apron",
  },
];

const COMPANY_HIGHLIGHTS = [
  {
    title: "Corporate Incorporation",
    detail: "Registered with the Corporate Affairs Commission under RC 9789810 (20 Aug 2026), structured for integrated commercial execution.",
  },
  {
    title: "Airside Base at MMIA",
    detail: "Operating inside the EAN Jet Hangar on FAAN Transit Camp Road, enabling immediate tarmac access and aircraft part staging.",
  },
  {
    title: "Operational Coverage",
    detail: "Coordinated flight operations, freight forwarding, and procurement managed across airside and landside offices.",
  },
  {
    title: "Handling & Dispatch Protocol",
    detail: "Operating under ISBAH-aligned safety standards with 24/7 flight dispatch and critical AOG expediting.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Full-Bleed Photography Background */}
      <PageHero
        overline="About Aeronex · Airside Base at MMIA Lagos"
        accentWord="Operational Base."
        title="Inside the perimeter at Murtala Muhammed Airport."
        standfirst="A Nigerian integrated services company coordinating essential business support across logistics, aviation support, procurement, contracting, and trading from our airside base at MMIA."
        imageSrc="/images/hero-hangar-interior.jpg"
        imageAlt="Aeronex corporate hangar and aviation facility at Lagos MMIA"
        primaryCta={{
          label: "Explore Services",
          href: "/services",
        }}
        telemetryItems={[
          { label: "Airside Location", value: "FAAN Transit Camp Rd, MMIA" },
          { label: "Registration", value: "RC 9789810 · Active" },
          { label: "Operating Standard", value: "Safety & Precision" },
          { label: "Station Base", value: "LOS / DNMM Airport" },
        ]}
      />

      {/* 1. Vision & Mission Section with Full-Bleed Background Cards */}
      <section className="border-b border-surface-10 bg-card py-16 md:py-24">
        <Container>
          <SectionHeader
            overline="Purpose & Direction"
            title="Vision, mission and operating philosophy"
          >
            Guided by our founding standard of Safety &amp; Precision, Aeronex is structured to eliminate coordination friction across aviation support, freight forwarding, and corporate procurement.
          </SectionHeader>

          <Reveal>
            <div className="mt-12 grid grid-cols-12 gap-6 lg:gap-8">
              {/* Vision Card with Full Background Image */}
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="group relative isolate flex min-h-[400px] sm:min-h-[440px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-8 sm:p-10 shadow-card transition-all duration-300 hover:border-accent/50 hover:shadow-lift">
                  {/* Background Image Layer */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src={VISION_MISSION.vision.image}
                      alt={VISION_MISSION.vision.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/90 to-navy/60 transition-opacity duration-300 group-hover:via-navy/85" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>

                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Strategic Horizon
                    </span>
                    <h3 className="mt-2 font-sans text-xl sm:text-2xl font-bold text-white">
                      {VISION_MISSION.vision.title}
                    </h3>

                    <p className="mt-6 text-base sm:text-lg font-medium leading-relaxed text-white/95">
                      &ldquo;{VISION_MISSION.vision.statement}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-4">
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                      {VISION_MISSION.vision.focus}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mission Card with Full Background Image */}
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="group relative isolate flex min-h-[400px] sm:min-h-[440px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-8 sm:p-10 shadow-card transition-all duration-300 hover:border-accent/50 hover:shadow-lift">
                  {/* Background Image Layer */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src={VISION_MISSION.mission.image}
                      alt={VISION_MISSION.mission.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/90 to-navy/60 transition-opacity duration-300 group-hover:via-navy/85" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>

                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Operational Mandate
                    </span>
                    <h3 className="mt-2 font-sans text-xl sm:text-2xl font-bold text-white">
                      {VISION_MISSION.mission.title}
                    </h3>

                    <p className="mt-6 text-base sm:text-lg font-medium leading-relaxed text-white/95">
                      &ldquo;{VISION_MISSION.mission.statement}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-4">
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                      {VISION_MISSION.mission.focus}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values Strip */}
            <div data-reveal className="mt-10 opacity-0">
              <div className="rounded-2xl border border-surface-10 bg-surface/80 p-6 sm:p-8 backdrop-blur-sm shadow-xs">
                <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-ink-muted">
                  Guiding Principles &amp; Core Values
                </h4>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {CORE_VALUES.map((val) => (
                    <div
                      key={val.title}
                      className="group flex flex-col rounded-xl border border-transparent bg-white/70 p-5 transition-all duration-200 hover:border-surface-20 hover:bg-white hover:shadow-sm"
                    >
                      <h5 className="font-sans text-sm font-bold text-navy">
                        {val.title}
                      </h5>
                      <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 2. The Airside Advantage — Photo Split Section with Background Imagery */}
      <section className="bg-surface py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="grid grid-cols-12 items-center gap-y-12 lg:gap-x-16">
              {/* Left Column: Narrative */}
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <span className="inline-flex items-center rounded-full border border-navy/10 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-deep shadow-xs">
                  Operational Proximity
                </span>

                <h2 className="mt-5 font-sans text-3xl sm:text-4xl font-bold tracking-tight text-navy leading-tight">
                  Operating inside the perimeter changes the clock.
                </h2>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-muted">
                  When aircraft are on ground or high-value cargo arrives at Lagos airport, transit time across the city is the biggest operational risk. Operating from inside the EAN Jet Hangar at MMIA means cargo and aircraft components clear directly to engineers rather than waiting in distant landside warehouses.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="rounded-xl border border-navy/10 bg-white p-4">
                    <h4 className="font-sans text-sm font-bold text-navy">Direct Tarmac &amp; Hangar Access</h4>
                    <p className="mt-1 text-xs sm:text-sm text-ink-muted">Immediate runway and apron connectivity on FAAN Transit Camp Road.</p>
                  </div>

                  <div className="rounded-xl border border-navy/10 bg-white p-4">
                    <h4 className="font-sans text-sm font-bold text-navy">Under 60-Minute Clearance Target</h4>
                    <p className="mt-1 text-xs sm:text-sm text-ink-muted">Airside-direct routing for urgent AOG parts and priority medical shipments.</p>
                  </div>

                  <div className="rounded-xl border border-navy/10 bg-white p-4">
                    <h4 className="font-sans text-sm font-bold text-navy">Single-Point Coordination</h4>
                    <p className="mt-1 text-xs sm:text-sm text-ink-muted">One named operations manager handles acceptance, customs lodgement, and delivery.</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-surface-20 flex items-center gap-4">
                  <Link
                    href="/services/aviation-support"
                    className="inline-flex items-center font-sans text-xs font-bold uppercase tracking-wider text-navy hover:text-accent-deep transition-colors"
                  >
                    See AOG &amp; Aviation Support
                  </Link>
                </div>
              </div>

              {/* Right Column: Full Background Photo Card */}
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="group relative isolate flex min-h-[420px] sm:min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-white/20 p-6 sm:p-8 shadow-card transition-all duration-300 hover:border-accent/40 hover:shadow-lift">
                  {/* Background image */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src="/images/hero-cargo-freighter.jpg"
                      alt="Aeronex international cargo operations at Murtala Muhammed Airport Lagos"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/35" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>

                  {/* Top Floating Badge */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-white/20 bg-navy/80 px-3.5 py-1 backdrop-blur-md">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent">
                        MMIA Airside Facility
                      </span>
                    </div>
                    <span className="rounded-full bg-navy/80 px-3 py-1 font-mono text-[10px] text-white/70 backdrop-blur-md border border-white/10">
                      LOS / DNMM
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="rounded-xl border border-white/15 bg-navy/85 p-5 backdrop-blur-md">
                    <p className="font-sans text-base font-bold text-white">
                      EAN Jet Hangar, Beside Caverton, MMIA Ikeja Lagos
                    </p>
                    <p className="mt-1 text-xs text-white/75">
                      Direct tarmac staging for scheduled freighters, ad-hoc charters, and AOG consignments.
                    </p>
                    <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-3 text-[11px] text-white/70 font-mono">
                      <span className="text-accent">24/7 Ops Desk</span>
                      <span>•</span>
                      <span>ISBAH Protocol</span>
                      <span>•</span>
                      <span>Under 60m Clearance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. Operational Pillars — 4 Full Background Photographic Cards */}
      <section className="border-b border-surface-10 bg-card py-16 md:py-24">
        <Container>
          <SectionHeader
            overline="Core Capabilities"
            title="Engineered for reliability across the entire chain"
          >
            Aeronex combines specialized aviation know-how, connected logistics infrastructure, and transparent accountability into one cohesive operational partner.
          </SectionHeader>

          <Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {OPERATIONAL_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  data-reveal
                  className="group relative isolate flex min-h-[380px] sm:min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-white/15 p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card opacity-0"
                >
                  {/* Actual Full Background Image */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* Deep gradient wash for text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/40 transition-opacity duration-300 group-hover:via-navy/80" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-sans text-xl font-bold text-white group-hover:text-accent transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 4. Service Lines Overview */}
      <section className="bg-surface py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="grid grid-cols-12 gap-8 items-start">
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <SectionHeader
                  overline="Multi-Disciplinary Scope"
                  title="Seven integrated disciplines under one roof"
                >
                  {COMPANY.positioning}
                </SectionHeader>

                <p className="mt-6 text-body-lg text-ink">
                  {COMPANY.legalName} is structured to manage interdependent commercial requirements. Rather than dealing with disjointed vendors for air cargo, parts expediting, equipment purchasing, and corporate travel, our clients operate with a single point of truth.
                </p>

                <p className="mt-4 text-body-md text-ink-muted">
                  The company trades under the core standard of{" "}
                  <strong className="text-navy">{COMPANY.tagline}</strong> — ensuring verified documentation, honest capacity allocation, and transparent status reporting at every milestone.
                </p>

                <div className="mt-8">
                  <Link
                    href="/services"
                    className="inline-flex items-center rounded bg-navy px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-navy-80"
                  >
                    View All Services in Detail
                  </Link>
                </div>
              </div>

              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 transition-all duration-200 hover:border-accent-deep/50 hover:shadow-sm"
                    >
                      <div>
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent-deep">
                          Aeronex Discipline
                        </span>
                        <h4 className="mt-1 font-sans text-sm font-bold text-navy group-hover:text-accent-deep transition-colors">
                          {service.name}
                        </h4>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-ink-muted">
                        <span>Explore discipline</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 5. Physical Presence: Dual Facility Full-Bleed Background Cards */}
      <section className="bg-card py-16 md:py-24 border-b border-surface-10">
        <Container>
          <SectionHeader
            overline="Physical Infrastructure"
            title="Two strategic operating bases in Lagos"
          />

          <Reveal>
            <div className="mt-12 grid grid-cols-12 gap-6 lg:gap-8">
              {/* Headquarters Card with Full Background Image */}
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="group relative isolate flex min-h-[440px] sm:min-h-[480px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-8 sm:p-10 shadow-card transition-all duration-300 hover:border-accent/50 hover:shadow-lift">
                  {/* Background Image */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src="/images/hero-hangar-interior.jpg"
                      alt="Aeronex Airside Hangar Headquarters at MMIA Lagos"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/45" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>

                  {/* Top Badge */}
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent px-3.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-navy">
                      Primary Airside Base
                    </span>
                    <span className="rounded-full bg-navy/80 px-3 py-1 font-mono text-xs text-white/80 border border-white/10 backdrop-blur-sm">
                      MMIA · LOS / DNMM
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="mt-16">
                    <span className="font-mono text-xs font-semibold uppercase text-accent">
                      MMIA Airside Perimeter
                    </span>
                    <h3 className="mt-2 font-sans text-2xl font-bold text-white">
                      Airside Headquarters &amp; Flight Ops
                    </h3>
                    <address className="mt-3 text-sm not-italic text-white/90 leading-relaxed font-sans">
                      {COMPANY.offices.headquarters}
                    </address>
                    <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                      Cargo staging, aircraft technical handling, and critical AOG parts dispatch are conducted directly inside the airport fence for immediate ramp access.
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                      <a
                        href={CONTACT.telHref}
                        className="font-mono text-xs font-semibold text-accent hover:text-white transition-colors"
                      >
                        {COMPANY.phone}
                      </a>
                      <span className="font-mono text-[11px] text-white/60">24/7 Coverage</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Branch Card with Full Background Image */}
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="group relative isolate flex min-h-[440px] sm:min-h-[480px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-8 sm:p-10 shadow-card transition-all duration-300 hover:border-accent/50 hover:shadow-lift">
                  {/* Background Image */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src="/images/services/procurement.jpg"
                      alt="Aeronex Commercial and Procurement Office at Baruwa Ipaja Lagos"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/45" />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>

                  {/* Top Badge */}
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white px-3.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-navy">
                      Commercial Office
                    </span>
                    <span className="rounded-full bg-navy/80 px-3 py-1 font-mono text-xs text-white/80 border border-white/10 backdrop-blur-sm">
                      Ipaja Hub
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="mt-16">
                    <span className="font-mono text-xs font-semibold uppercase text-accent">
                      Corporate Office · Landside
                    </span>
                    <h3 className="mt-2 font-sans text-2xl font-bold text-white">
                      Procurement &amp; Commercial Branch
                    </h3>
                    <address className="mt-3 text-sm not-italic text-white/90 leading-relaxed font-sans">
                      {COMPANY.offices.branch}
                    </address>
                    <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                      Landside operational center dedicated to technical procurement, equipment sourcing, project documentation, and general merchandise trading.
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                      <Link
                        href="/contact"
                        className="font-sans text-xs font-bold uppercase tracking-wider text-accent hover:text-white transition-colors"
                      >
                        Contact Commercial Desk
                      </Link>
                      <span className="font-mono text-[11px] text-white/60">Documentation Desk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 6. Corporate Foundation & Compliance Details */}
      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <Reveal>
            <div className="grid grid-cols-12 gap-8 items-start">
              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <SectionHeader
                  overline="Governance & Standing"
                  title="Stated credentials, with active status attached"
                />
                
                <p className="mt-6 text-body-lg text-ink">
                  Aeronex is registered with the Corporate Affairs Commission as{" "}
                  <strong>{COMPANY.legalName}</strong>, <strong>{COMPANY.rc}</strong>. Our business model is rooted in complete transparency and verified regulatory compliance.
                </p>

                <p className="mt-4 text-body-md text-ink-muted">
                  The application to be registered as an agent of a foreign airline is currently with the Nigerian Civil Aviation Authority (NCAA). Every corporate filing and status is openly documented on our compliance directory.
                </p>

                <div className="mt-8">
                  <Link
                    href="/compliance"
                    className="inline-flex items-center rounded border border-navy/20 bg-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-navy transition-all hover:border-navy hover:bg-navy hover:text-white"
                  >
                    View Compliance Register
                  </Link>
                </div>
              </div>

              <div data-reveal className="col-span-12 opacity-0 lg:col-span-6">
                <div className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-xs">
                  <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-navy">
                    Operational Highlights &amp; Standards
                  </h4>
                  <ul className="mt-6 divide-y divide-surface-10">
                    {COMPANY_HIGHLIGHTS.map((item) => (
                      <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                        <p className="font-sans text-sm font-bold text-navy">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-relaxed">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <QuoteBand />
    </>
  );
}
