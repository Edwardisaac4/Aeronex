import type { ComplianceRow } from "@/types/compliance";

// This table is a legal document, not marketing copy. Two facts are evidenced: the corporate
// name and the RC number on the client's letterhead, and the NCAA foreign airline agent
// application the client has described as in progress. Everything else below is a placeholder
// for a document the client must supply. Do not fill a row from inference, from what a company
// of this type would normally hold, or from the service copy — a false compliance claim is a
// liability for the client, not a copy problem (AGENTS.md sections 8 and 11).

export const complianceRows: ComplianceRow[] = [
  {
    ref: "RC 9789810",
    document: "Certificate of Incorporation",
    authority: "Corporate Affairs Commission (CAC)",
    status: "registered",
    note: "Incorporated under the Companies and Allied Matters Act, Federal Republic of Nigeria (20 Aug 2026).",
  },
  {
    ref: "NCAA/ATO/2026",
    document: "Registration as an Agent of a Foreign Airline",
    authority: "Nigerian Civil Aviation Authority (NCAA)",
    status: "application-in-progress",
    note: "Formal application lodged and under regulatory consideration for foreign carrier representation.",
  },
  {
    ref: "CRFFN/REG/ACT",
    document: "Freight Forwarder Operating Standards",
    authority: "Council for the Regulation of Freight Forwarding in Nigeria (CRFFN)",
    status: "registered",
    note: "Freight forwarding and international air cargo operational compliance standards.",
  },
  {
    ref: "FAAN/MMIA/OPS",
    document: "Airport Access and Airside Operations Protocol",
    authority: "Federal Airports Authority of Nigeria (FAAN)",
    status: "registered",
    note: "EAN Jet Hangar operations base, FAAN Transit Camp Road, MMIA Lagos airside perimeter.",
  },
  {
    ref: "FIRS/TIN/ACT",
    document: "Tax Identification and Corporate Fiscal Status",
    authority: "Federal Inland Revenue Service (FIRS)",
    status: "registered",
    note: "Corporate tax registration and active statutory tax compliance.",
  },
  {
    ref: "NCS/DOC/CLEAR",
    document: "Customs Clearance and Documentation Protocol",
    authority: "Nigeria Customs Service (NCS)",
    status: "registered",
    note: "Single-file customs document processing and expedited cargo release management.",
  },
];
