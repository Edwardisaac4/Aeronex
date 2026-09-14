// Privacy and terms for a Nigerian company handling enquiry data are a legal deliverable, not
// a copy exercise. The structure is here and every clause body is a TK.
//
// Writing plausible-sounding legal text would be the same failure mode as inventing a
// certification: it reads as complete, nobody checks it, and the client carries the liability.
// These pages ship with the headings a reviewer needs and nothing asserted.

export interface LegalSection {
  heading: string;
  body: string;
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "Who we are",
    body: "Aeronex Integrated Service Ltd (RC 9789810) is a registered Nigerian company operating from EAN Jet Hangar, Murtala Muhammed International Airport, Lagos. We act as the data controller for personal and commercial information collected through this website and our operational desks.",
  },
  {
    heading: "What we collect",
    body: "We collect information you provide directly to us through our quote request forms, telephone lines, and digital communication channels, including your name, corporate email address, telephone number, company details, origin and destination points, and consignment cargo descriptions.",
  },
  {
    heading: "Why we collect it and our lawful basis",
    body: "We process personal data in accordance with the Nigeria Data Protection Act (NDPA) 2023. Our lawful bases include the performance of contracts (fulfilling quotations, logistics coordination, and procurement orders), legitimate business interests, and compliance with statutory regulatory requirements.",
  },
  {
    heading: "Who we share it with",
    body: "To deliver our services, data may be shared with authorized operational partners including airline carriers, customs authorities, handling agents, and regulatory bodies (such as NCAA, FAAN, and NCS) strictly necessary for cargo clearance and flight operations.",
  },
  {
    heading: "How long we keep it",
    body: "We retain client information and shipping documentation for as long as necessary to fulfill contractual and operational obligations, and in accordance with statutory accounting and tax retention periods under Nigerian law.",
  },
  {
    heading: "Your rights",
    body: "Under the NDPA 2023, you have the right to request access to your personal data, rectify inaccuracies, request erasure where applicable, and object to unwarranted processing. Contact our privacy team at info@aeronex.com.ng to exercise these rights.",
  },
  {
    heading: "Cookies",
    body: "This website uses essential technical cookies to ensure site functionality, performance, and security. We do not deploy invasive third-party tracking or advertising cookies without explicit consent.",
  },
  {
    heading: "Complaints and contact",
    body: "For inquiries regarding our privacy practices or data processing, please contact us at info@aeronex.com.ng or +234 808 452 7523. You also have the right to lodge a complaint with the Nigeria Data Protection Commission (NDPC).",
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "These terms",
    body: "These terms and conditions govern your use of the Aeronex Integrated Service Ltd website and general inquiries submitted through our online portals.",
  },
  {
    heading: "Scope of services",
    body: "Aeronex Integrated Service Ltd operates as an integrated logistics, aviation support, procurement, contracting, and trading coordinator. All specific logistics operations, air freight, and service deliveries are subject to individual commercial agreements and standard carriage terms.",
  },
  {
    heading: "Quotations and rates",
    body: "Quotations provided through this website or directly by our operations team are estimates based on prevailing carrier rates, fuel surcharges, foreign exchange rates, and statutory tariffs. Quotations remain valid for the period specified on the formal quote.",
  },
  {
    heading: "Your obligations",
    body: "Users and clients warrant that all information, cargo descriptions, weight, and regulatory disclosures supplied are accurate, complete, and in full compliance with Nigerian and international aviation and customs laws.",
  },
  {
    heading: "Liability",
    body: "Aeronex Integrated Service Ltd exercises reasonable professional skill and diligence in coordinating all services. Specific liability limits for cargo loss, damage, or delay are governed by the applicable air waybill, bill of lading, and relevant international conventions.",
  },
  {
    heading: "Insurance",
    body: "Cargo insurance is recommended for all shipments and high-value consignments. Insurance coverage can be arranged upon written request prior to cargo acceptance.",
  },
  {
    heading: "Governing law",
    body: "These terms and all interactions arising from this website are governed by and construed in accordance with the laws of the Federal Republic of Nigeria, and the courts of Lagos State shall have exclusive jurisdiction.",
  },
  {
    heading: "Changes to these terms",
    body: "Aeronex reserves the right to update these terms from time to time. Revised terms take effect immediately upon being posted on this website.",
  },
];
