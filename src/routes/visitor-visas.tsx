import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";

const CONFIG: BrandPillarConfig = {
  path: "/visitor-visas",
  seoTitle: "Visitor, Tourist & Family Visas | 7 Wings Immigration",
  metaDescription:
    "Apply for Schengen, UK, USA (B1/B2), Canada & Australia visitor visas with 7 Wings Immigration Hyderabad. Clean cover letters, finances & itinerary prep.",
  eyebrow: "Short-Stay & Family Visit Visas",
  h1: "Visitor, Tourist & Family Visit Visas — 7 Wings Immigration",
  subtitle:
    "Structured tourist, business-visit, and family-sponsorship visitor visa preparation from Hyderabad—focused on clear financial ties and embassy-compliant documentation.",
  breadcrumbLabel: "Visitor Visas",
  introHeading: "Why Careful Documentation Matters for Visitor Visas",
  introParagraphs: [
    "Short-stay tourist and family-visit applications are routinely refused when applicants submit weak cover letters, unexplained bank deposits, incomplete itinerary/accommodation proofs, or insufficient home-country ties.",
    "7 Wings Immigration prepares complete, consistent visitor visa files for Schengen Europe, the United Kingdom, the United States (B1/B2), Canada, and Australia—covering form accuracy, sponsor invitation letters, financial framing, and interview readiness.",
  ],
  sections: [
    {
      eyebrow: "Supported Destinations",
      heading: "Visitor & Tourist Visas Handled by 7 Wings",
      cards: [
        {
          badge: "Europe · 27+ States",
          title: "Schengen Tourist & Business Visas",
          description:
            "Embassy selection (main destination rule), VFS slot planning, travel medical insurance (€30,000 coverage), itinerary, and invitation letters.",
          to: "/programs/schengen-tourist-visa",
          linkLabel: "Schengen tourist details",
        },
        {
          badge: "United Kingdom",
          title: "UK Standard Visitor Visa",
          description:
            "6-month and multi-year UK visit applications for tourism, family visits, and business meetings with clear income/savings evidence.",
          to: "/programs/uk-visitor-visa",
          linkLabel: "UK visitor details",
        },
        {
          badge: "United States",
          title: "USA B1/B2 Visitor Visa",
          description:
            "DS-160 accuracy, OFC & consular interview preparation, and strong home-ties framing for parents, tourists, and business travellers.",
          to: "/programs/usa-visitor-visa",
          linkLabel: "USA B1/B2 details",
        },
        {
          badge: "Canada & Australia",
          title: "Canada TRV & Australia Subclass 600",
          description:
            "Temporary Resident Visas, Parent/Grandparent Super Visas, and sponsored family visit files.",
          to: "/programs/canada-visitor-visa",
          linkLabel: "Canada visitor details",
        },
      ],
    },
    {
      eyebrow: "Standard Evidence Pack",
      heading: "What Every Strong Visitor File Needs",
      bullets: [
        "Clean 6-month personal bank statements and 3-year Income Tax Returns (ITR) without unexplained lump-sum deposits.",
        "Employment NOC / leave approval letter and payslips—or business registration & GST/CA statements for self-employed applicants.",
        "Property, family, or ongoing academic/professional commitments showing clear intent to return to India.",
        "Detailed day-by-day travel itinerary, refundable flight/hotel reservations, or notarised host invitation + residence proof.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can 7 Wings Immigration help parents visiting children in Germany, Canada, UK, or the USA?",
      a: "Yes. We prepare parent and family visit files including host invitation letters, Verpflichtungserklärung (formal obligation guidance for Germany where applicable), financial proofs, and return-tie documentation.",
    },
    {
      q: "Can you guarantee a Schengen or US B1/B2 visa approval?",
      a: "No consultancy can guarantee visa issuance—final decisions rest solely with the embassy or consulate. We eliminate avoidable documentation and form errors before your appointment.",
    },
    {
      q: "Should I buy non-refundable flight tickets before getting my visitor visa?",
      a: "No. Embassies advise against purchasing non-refundable tickets or bookings until your passport is returned with the visa.",
    },
  ],
  relatedTitle: "Need Help with a Visitor or Family Visa?",
  relatedIntro: "Review our fee structure or speak directly with our Hyderabad visa desk.",
  relatedLinks: [
    { to: "/fees-and-process", label: "Fees & Process Transparency", description: "See how fixed consultancy charges are structured." },
    { to: "/hyderabad-office", label: "Visit Our Hyderabad Office", description: "Walk in for a document check in HITEC City." },
    { to: "/contact", label: "Contact 7 Wings Immigration", description: "Call or WhatsApp our team for a quick review." },
    { to: "/book-consultation", label: "Book Free Consultation", description: "Schedule a 30-minute assessment." },
  ],
};

export const Route = createFileRoute("/visitor-visas")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
