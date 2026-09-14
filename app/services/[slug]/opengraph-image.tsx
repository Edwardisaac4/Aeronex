import { ImageResponse } from "next/og";
import { getService, services } from "@/content/services";
import { COMPANY } from "@/lib/constants";
import { OG } from "@/lib/og-tokens";

export const alt = "Aeronex service";
export const size = OG.size;
export const contentType = OG.contentType;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG.navy,
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span
            style={{
              color: OG.accent,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Aeronex
          </span>
          <span
            style={{
              color: OG.accent,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            {COMPANY.airport.iata}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 1, background: OG.accent, marginBottom: 40 }} />
          <span
            style={{
              color: OG.onPrimary,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.1,
            }}
          >
            {service?.h1 ?? service?.name ?? COMPANY.legalName}
          </span>
          <span style={{ color: OG.primaryFixedDim, fontSize: 26, marginTop: 28 }}>
            {service?.name ?? COMPANY.legalName} · {COMPANY.rc}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
