import Link from "next/link";
import Image from "next/image";
import { Phone, MessageSquare, Mail } from "lucide-react";
import { COMPANY, CONTACT } from "@/lib/constants";
import { services } from "@/content/services";
import { Container } from "@/components/system/container";

const COMPANY_LINKS = [
  { href: "/about", label: "About Aeronex" },
  { href: "/services", label: "All services" },
  { href: "/compliance", label: "Compliance record" },
  { href: "/contact", label: "Contact & quotes" },
];

/**
 * The footer is light, not navy. In the reference system the dark ground belongs to the header
 * and to the statement bands in the middle of the page; the footer is the palest step in the
 * ramp, which is what stops a long page ending on a second heavy block.
 *
 * That inverts every colour here: the accent can no longer be text (1.25:1 on this ground), so
 * headings are navy and `accent-deep` carries the few accented words.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-10 bg-surface-3">
      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          {/* Identity */}
          <div className="col-span-2 md:col-span-4">
            <Link href="/" aria-label="Aeronex Integrated Service Ltd - Home">
              <Image
                src="/images/logo-horizontal.png"
                alt="Aeronex Integrated Service Ltd"
                width={240}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-body-md text-ink-muted">
              {COMPANY.positioning}
            </p>
            <p className="mt-5 inline-flex items-center border border-surface-20 bg-card px-3 py-2 font-display text-label-caps uppercase tabular-nums text-navy">
              {COMPANY.rc}
            </p>

            {/* Links to the compliance record so the claim sits one click from its evidence. */}
            <Link
              href="/compliance"
              aria-label="NCAA authorised agent for foreign airlines — view compliance record"
              className="mt-6 flex max-w-xs flex-col items-center rounded bg-navy p-6 text-center transition-colors hover:bg-navy-80"
            >
              <Image
                src="/images/ncaa-logo.png"
                alt="Nigerian Civil Aviation Authority"
                width={64}
                height={64}
                className="h-16 w-16"
              />
              <span className="mt-4 font-display text-label-caps uppercase leading-relaxed text-white">
                Authorised agent
                <br />
                for foreign airlines
              </span>
            </Link>
          </div>

          {/* Services */}
          <nav aria-labelledby="footer-services" className="col-span-1 md:col-span-3">
            <h2
              id="footer-services"
              className="font-display text-label-caps uppercase text-navy"
            >
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-body-md text-ink-muted underline-offset-4 transition-colors hover:text-navy hover:underline"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-labelledby="footer-company" className="col-span-1 md:col-span-2">
            <h2
              id="footer-company"
              className="font-display text-label-caps uppercase text-navy"
            >
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-ink-muted underline-offset-4 transition-colors hover:text-navy hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 md:col-span-3">
            <h2 className="font-display text-label-caps uppercase text-navy">
              Operations desk
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={CONTACT.telHref}
                  className="flex items-center gap-2.5 text-body-md tabular-nums text-navy underline-offset-4 transition-colors hover:text-accent-deep hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent-deep" strokeWidth={1.75} />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappHref}
                  className="flex items-center gap-2.5 text-body-md text-ink-muted underline-offset-4 transition-colors hover:text-navy hover:underline"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-accent-deep" strokeWidth={1.75} />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-body-md text-ink-muted">
                <Mail className="h-4 w-4 shrink-0 text-accent-deep" strokeWidth={1.75} />
                {CONTACT.email}
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-6 inline-flex h-11 items-center justify-center bg-navy px-6 font-display text-label-caps uppercase text-white transition-colors hover:bg-navy-80"
            >
              Request a quote
            </Link>
          </div>
        </div>

        {/* Addresses */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-surface-10 pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-label-caps uppercase text-navy">
              Headquarters
            </h2>
            <address className="mt-3 max-w-sm text-body-md not-italic leading-relaxed text-ink-muted">
              {COMPANY.offices.headquarters}
            </address>
          </div>
          <div>
            <h2 className="font-display text-label-caps uppercase text-navy">
              Branch
            </h2>
            <address className="mt-3 max-w-sm text-body-md not-italic leading-relaxed text-ink-muted">
              {COMPANY.offices.branch}
            </address>
          </div>
        </div>
      </Container>

      {/* Legal bar — the one dark step, which closes the page on the brand colour. */}
      <div className="bg-navy">
        <Container className="flex flex-col gap-3 py-5 text-body-md md:flex-row md:items-center md:justify-between">
          <p className="tabular-nums text-white/60">
            © {year} {COMPANY.legalName} · {COMPANY.rc}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-white/60 underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-white/60 underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Terms of Service
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
