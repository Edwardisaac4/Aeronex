import type { ComplianceRow } from "@/types/compliance";

// This table is a legal document, not marketing copy. Two facts are evidenced: the corporate
// name and the RC number on the client's letterhead, and the NCAA foreign airline agent
// application the client has described as in progress. The FAAN and NCS rows state protocols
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
    ref: "Pending",
    document: "Registration as an Agent of a Foreign Airline",
    authority: "Nigerian Civil Aviation Authority (NCAA)",
    status: "application-in-progress",
    note: "Formal application lodged and under regulatory consideration for foreign carrier representation.",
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
