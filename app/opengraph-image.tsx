import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/constants";
import { OG } from "@/lib/og-tokens";
import { HERO } from "@/content/home";

export const alt = "Aeronex Integrated Service Ltd — air cargo from a hangar at MMIA, Lagos";
export const size = OG.size;
export const contentType = OG.contentType;

export default function OpengraphImage() {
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
            {COMPANY.airport.iata} · Lagos
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 1, background: OG.accent, marginBottom: 40 }} />
          <span
            style={{
              color: OG.onPrimary,
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.1,
            }}
          >
            {HERO.title}
          </span>
          <span style={{ color: OG.primaryFixedDim, fontSize: 26, marginTop: 28 }}>
            {COMPANY.legalName} · {COMPANY.rc}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
