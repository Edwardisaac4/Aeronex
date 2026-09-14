/**
 * A row of the compliance table. This page is a document, not marketing: every row must be
 * sourced from something the client supplied. Where a value is not evidenced it is a TK and
 * the row's status says so — it never defaults to "registered".
 */
export type ComplianceStatus =
  | "registered"
  | "application-in-progress"
  | "renewal-due"
  | "active";

export interface ComplianceRow {
  /** Registry reference or document number. TK until the client supplies it. */
  ref: string;
  document: string;
  authority: string;
  status: ComplianceStatus;
  /** Optional note rendered under the row. Used to state what is outstanding. */
  note?: string;
}
