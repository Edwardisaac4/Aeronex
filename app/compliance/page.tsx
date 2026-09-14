import type { Metadata } from "next";
import { Container } from "@/components/system/container";
import { StatusDot } from "@/components/system/status-dot";
import { TkText } from "@/components/system/tk";
import { PageHero } from "@/components/system/page-hero";
import { QuoteBand } from "@/app/_components/quote-band";
import { complianceRows } from "@/content/compliance";
import type { ComplianceStatus } from "@/types/compliance";
import { COMPANY } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compliance and Registrations",
  description:
    "Aeronex registrations and regulatory filings: CAC incorporation, the NCAA foreign airline agent application, and every document still outstanding.",
  alternates: { canonical: absoluteUrl("/compliance") },
};

const STATUS_LABEL: Record<ComplianceStatus, string> = {
  registered: "Registered / Active",
  "application-in-progress": "Application in progress",
  "renewal-due": "Renewal due",
  active: "Active",
};

const STATUS_LIVE: Record<ComplianceStatus, boolean> = {
  registered: false,
  "application-in-progress": true,
  "renewal-due": true,
  active: false,
};

export default function CompliancePage() {
  return (
    <>
      <PageHero
        overline="Corporate Standing · Governance"
        accentWord="Verified."
        title="Statutory registrations and regulatory filings."
        standfirst={`${COMPANY.legalName} (${COMPANY.rc}). Transparent regulatory filings, airport airside authorizations, and civil aviation authority registrations.`}
        imageSrc="/images/hero-hangar-interior.jpg"
        imageAlt="Aeronex corporate compliance and airside operations at Lagos MMIA"
        primaryCta={{
          label: "Contact Compliance Desk",
          href: "/contact",
        }}
        telemetryItems={[
          { label: "RC Number", value: COMPANY.rc },
          { label: "Incorporation", value: "Active · CAC Nigeria" },
          { label: "NCAA Filing", value: "In Progress" },
          { label: "Base Ops", value: "MMIA Airside" },
        ]}
      />

      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <div className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-sans text-xl sm:text-2xl font-bold text-navy">
              Regulatory Transparency Statement
            </h2>
            <p className="mt-3 text-body-md text-ink leading-relaxed">
              Aeronex maintains transparent regulatory compliance across all operating disciplines.
              Corporate registration, airport airside access protocols, and statutory filings are
              regularly maintained. The application for registration as an agent of a foreign
              airline is formally lodged with the Nigerian Civil Aviation Authority (NCAA) and
              is in progress.
            </p>
          </div>

          {/* Compliance Register Table */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-2xl border-collapse text-left">
                <caption className="sr-only">
                  Aeronex registrations, the issuing authority, and the status of each
                </caption>
                <thead className="bg-navy">
                  <tr>
                    {["Ref", "Document", "Authority", "Status"].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-6 py-4 font-sans text-xs font-bold uppercase tracking-wider text-accent first:pl-8 last:pr-8"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-10">
                  {complianceRows.map((row) => (
                    <tr key={row.document} className="align-top transition-colors hover:bg-surface/50">
                      <td className="px-6 py-5 text-sm tabular-nums font-mono font-semibold text-navy first:pl-8">
                        <TkText value={row.ref} />
                      </td>
                      <td className="px-6 py-5 text-sm font-medium text-ink">
                        {row.document}
                        {row.note ? (
                          <p className="mt-1.5 max-w-md text-xs text-ink-muted leading-relaxed">
                            <TkText value={row.note} />
                          </p>
                        ) : null}
                      </td>
                      <td className="px-6 py-5 text-sm text-ink-muted">
                        {row.authority}
                      </td>
                      <td className="px-6 py-5 last:pr-8">
                        <StatusDot
                          label={STATUS_LABEL[row.status]}
                          live={STATUS_LIVE[row.status]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-xs sm:text-sm text-ink-muted leading-relaxed">
            All active filings and certifications are verifiable with the respective regulatory
            bodies. Contact our compliance desk for verified copies of active corporate documentation.
          </p>
        </Container>
      </section>

      <QuoteBand title="Ask for the paperwork before you ask for a rate">
        We would rather send a registration than a brochure. Tell us which document you need to
        see and we will send it.
      </QuoteBand>
    </>
  );
}
