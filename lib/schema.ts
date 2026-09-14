import { SERVICES } from "@/lib/constants";

/**
 * One field table, one validator, used by the client form and by the server action.
 *
 * Section 6 names zod for this job and zod is not installed, so the shape it would have had is
 * kept here deliberately: a single source that both sides import. Swapping zod in later is an
 * edit to this file, not a rewrite of the form and the action.
 *
 * Client validation is a courtesy. The server action revalidates and is the actual control.
 */

export const QUOTE_FIELDS = [
  "company",
  "contactName",
  "email",
  "phone",
  "service",
  "origin",
  "destination",
  "cargo",
  "message",
] as const;

export type QuoteField = (typeof QUOTE_FIELDS)[number];
export type QuoteValues = Record<QuoteField, string>;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const EMPTY_QUOTE: QuoteValues = {
  company: "",
  contactName: "",
  email: "",
  phone: "",
  service: "",
  origin: "",
  destination: "",
  cargo: "",
  message: "",
};

const SERVICE_SLUGS: string[] = SERVICES.map((service) => service.slug);

// Deliberately permissive. A stricter pattern rejects real addresses, and the address is
// verified by whether the reply arrives, not by a regular expression.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Nigerian numbers arrive as +234…, 0…, or with spaces and brackets. Count the digits.
const MIN_PHONE_DIGITS = 7;

export function readQuoteValues(formData: FormData): QuoteValues {
  const values = { ...EMPTY_QUOTE };
  for (const field of QUOTE_FIELDS) {
    const raw = formData.get(field);
    values[field] = typeof raw === "string" ? raw.trim() : "";
  }
  return values;
}

/**
 * Errors say what went wrong and how to fix it, in the interface's voice (section 7). They do
 * not apologise and they are never vague.
 */
export function validateQuote(values: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};

  if (!values.company) errors.company = "Enter the company this shipment is for.";
  if (!values.contactName) errors.contactName = "Enter the name we should ask for.";

  if (!values.email) {
    errors.email = "Enter an email address we can reply to.";
  } else if (!EMAIL.test(values.email)) {
    errors.email = "That address is missing an @ or a domain. Check it and try again.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone) {
    errors.phone = "Enter a number we can call about this shipment.";
  } else if (phoneDigits.length < MIN_PHONE_DIGITS) {
    errors.phone = "That number is too short. Include the area or country code.";
  }

  if (!values.service) {
    errors.service = "Choose the service line this shipment falls under.";
  } else if (!SERVICE_SLUGS.includes(values.service)) {
    errors.service = "Choose one of the listed service lines.";
  }

  if (!values.origin) errors.origin = "Where does the cargo start? A city or airport is enough.";
  if (!values.destination) errors.destination = "Where should it end up?";

  if (!values.cargo) {
    errors.cargo = "Describe the cargo. Commodity, weight and dimensions let us quote properly.";
  } else if (values.cargo.length < 10) {
    errors.cargo = "Add a little more — commodity, weight and dimensions if you have them.";
  }

  return errors;
}

export function hasErrors(errors: QuoteErrors): boolean {
  return Object.keys(errors).length > 0;
}
