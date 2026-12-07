import type { ComplianceRow } from "@/types/compliance";

// This table is a legal document, not marketing copy. Two facts are evidenced: the corporate
// name and the RC number on the client's letterhead, and the NCAA registration as an agent of
// foreign airlines, confirmed granted by the client on 7 Dec 2026 (reference number not yet
// supplied, so the ref reads "—"). The footer badge states the same fact. The FAAN and NCS rows state protocols
// the company operates to, not registrations, so they carry no reference and read Active. Do
// not add a row from inference, from what a company of this type would normally hold, or from
// the service copy — a false compliance claim is a liability for the client, not a copy problem
// (AGENTS.md sections 8 and 11).

export const complianceRows: ComplianceRow[] = [
  {
    ref: "RC 9789810",
    document: "Certificate of Incorporation",
    authority: "Corporate Affairs Commission (CAC)",
    status: "registered",
    note: "Incorporated under the Companies and Allied Matters Act, Federal Republic of Nigeria (20 Aug 2026).",
  },
  {
    ref: "—",
    document: "Registration as an Agent of Foreign Airlines",
    authority: "Nigerian Civil Aviation Authority (NCAA)",
    status: "registered",
    note: "Registered by the NCAA as an agent of foreign airlines.",
  },
  {
    ref: "—",
    document: "Airport Access and Airside Operations Protocol",
    authority: "Federal Airports Authority of Nigeria (FAAN)",
    status: "active",
    note: "EAN Jet Hangar operations base, FAAN Transit Camp Road, MMIA Lagos airside perimeter.",
  },
  {
    ref: "—",
    document: "Customs Clearance and Documentation Protocol",
    authority: "Nigeria Customs Service (NCS)",
    status: "active",
    note: "Single-file customs document processing and expedited cargo release management.",
  },
];
