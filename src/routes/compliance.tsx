import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";
import { SITE } from "@/lib/site";

const CONFIG: BrandPillarConfig = {
  path: "/compliance",
  seoTitle: "7 Wings Immigration Services | Official Profile & Compliance",
  metaDescription:
    "Verify 7 Wings Immigration Services: official HITEC City Hyderabad & Essen Germany offices, ethical non-guarantee charter, contact details & refund policy.",
  eyebrow: "Official Profile · Client Charter",
  h1: "7 Wings Immigration Services — Official Company Profile & Compliance",
  subtitle:
    "Verified contact details, dual-branch locations, transparent service scope, and client protection standards for prospective applicants researching 7 Wings Immigration.",
  breadcrumbLabel: "Compliance & Profile",
  introHeading: "Official Verification & Service Scope",
  introParagraphs: [
    "7 Wings Immigration provides professional immigration consultation, points and eligibility scoring, qualification recognition support, document preparation, and visa application filing from our India head office in HITEC City, Madhapur, Hyderabad and our European branch in Essen, Germany.",
    "Before engaging any consultancy, applicants should verify official domain names, office addresses, written engagement terms, and refund commitments directly on the company's own website rather than relying on unverified third-party directories.",
  ],
  sections: [
    {
      eyebrow: "Verified Entity Details",
      heading: "Official 7 Wings Immigration Channels",
      table: {
        headers: ["Detail", "Verified Official Record"],
        rows: [
          ["Brand Name", SITE.name],
          ["Official Website", "https://www.7wingsimmigration.com"],
          ["India Head Office", "308, 3rd Floor, Jain Sadguru Capital Park, Silicon Valley, Madhapur, HITEC City, Hyderabad, Telangana 500081"],
          ["Germany Branch", "Krablerstraße 127, 45326 Essen-Stadtbezirke V, Germany"],
          ["Official Phone & WhatsApp", SITE.phone],
          ["Official Email", SITE.email],
        ],
      },
    },
    {
      eyebrow: "Ethical Charter",
      heading: "Our Commitments & Anti-Fraud Standards",
      bullets: [
        "No visa or job-placement guarantees: Final visa decisions rest solely with government immigration authorities and embassies (BAMF, German Missions, Home Affairs, IRCC, UKVI).",
        "Zero document fabrication: Every experience letter, transcript, translation, and financial record submitted must be genuine and verifiable.",
        "Transparent written agreements: Program scope, fixed consultancy charges, and refund conditions are shared in writing before any payment.",
        "Direct separation of government fees: Official embassy, VFS, ZAB, WES, language test, and blocked account charges are paid directly to the respective authorities or official providers.",
        "Direct official communication only: Official correspondence comes exclusively from @7wingsimmigration.com email addresses and +91 80621 80254.",
      ],
    },
  ],
  faqs: [
    {
      q: "How can I verify that an email or call is genuinely from 7 Wings Immigration?",
      a: `All official correspondence from ${SITE.name} uses our verified domain email (${SITE.email}) and official phone/WhatsApp line (${SITE.phone}). You can also walk into our HITEC City, Madhapur office to verify any representative.`,
    },
    {
      q: "Does 7 Wings Immigration guarantee visa approval or overseas jobs?",
      a: "No. No legitimate consultancy can guarantee a visa grant or employment offer. We maximise your readiness through accurate eligibility screening, thorough documentation, and compliant submissions.",
    },
    {
      q: "Where can I read your Privacy, Terms, and Refund policies?",
      a: "All three legal policies—Privacy Policy (/privacy), Terms & Conditions (/terms), and Cancellation & Refund Policy (/refund)—are published publicly in our footer and linked below.",
    },
  ],
  relatedTitle: "Governance, Fees & Official Policies",
  relatedIntro: "Review our full fee transparency guide, legal terms, and office pages.",
  relatedLinks: [
    { to: "/fees-and-process", label: "Fees, Milestones & Refund Transparency", description: "How consultancy fees and government charges work." },
    { to: "/refund", label: "Cancellation & Refund Policy", description: "Full written refund eligibility terms." },
    { to: "/hyderabad-office", label: "Hyderabad Head Office (HITEC City)", description: "Directions, map, and walk-in information." },
    { to: "/terms", label: "Terms & Conditions", description: "Client responsibilities and service scope." },
  ],
};

export const Route = createFileRoute("/compliance")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
