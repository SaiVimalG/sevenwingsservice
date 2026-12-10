import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";
import { LOGO_512_URL } from "@/lib/seo";
import { SITE } from "@/lib/site";

const CONFIG: BrandPillarConfig = {
  path: "/hyderabad-office",
  seoTitle: "7 Wings Immigration Hyderabad | HITEC City, Madhapur Office",
  metaDescription:
    "Visit 7 Wings Immigration in HITEC City, Madhapur, Hyderabad (Jain Sadguru Capital Park). Walk-in PR, work, study & visitor visa assessments.",
  eyebrow: "Hyderabad · Telangana Head Office",
  h1: "7 Wings Immigration — Hyderabad Head Office (HITEC City)",
  subtitle:
    "Senior-led visa and permanent residency consultations from our Madhapur office—serving Hyderabad, Secunderabad, and Telangana applicants with in-person document reviews.",
  breadcrumbLabel: "Hyderabad Office",
  showHyderabadMap: true,
  introHeading: "In-Person Immigration Guidance in HITEC City, Madhapur",
  introParagraphs: [
    "7 Wings Immigration operates its primary India consultancy office at 308, 3rd Floor, Jain Sadguru Capital Park, Silicon Valley, Madhapur, HITEC City, Hyderabad, Telangana 500081. Working professionals, graduates, and families across Hyderabad and Telangana can walk in or book a scheduled 30-minute assessment directly with senior counsellors.",
    "Whether you are evaluating Germany's Opportunity Card (Chancenkarte), Australia SkillSelect PR (Subclass 189/190/491), Canada Express Entry & PNP, UK Skilled Worker, or overseas study and visitor routes, our Hyderabad desk pairs local documentation, attestation, and VFS preparation with on-ground arrival support from our branch in Essen, Germany.",
  ],
  sections: [
    {
      eyebrow: "Office & Consultation Scope",
      heading: "What Our Hyderabad Desk Handles in Person",
      cards: [
        {
          badge: "Germany Desk",
          title: "Germany Opportunity Card & Blue Card",
          description:
            "ANABIN university checks, ZAB Statement of Comparability, blocked account (€1,091/mo in 2026) setup, and German mission / VFS file checks.",
          to: "/germany-opportunity-card-hyderabad",
          linkLabel: "Hyderabad Chancenkarte desk",
        },
        {
          badge: "Skilled Migration",
          title: "Australia & Canada PR Strategy",
          description:
            "Skills assessment preparation (ACS, Engineers Australia, VETASSESS), WES/IQAS ECA, CRS & SkillSelect scoring, and state/provincial nomination mapping.",
          to: "/permanent-residency",
          linkLabel: "Explore PR pathways",
        },
        {
          badge: "Global Careers",
          title: "Work Visas & JSS Job-Search Support",
          description:
            "Employer-sponsored visa preparation alongside ATS CV rebuilding and international recruiter outreach for Germany, Australia, Canada, and the UAE.",
          to: "/work-visas",
          linkLabel: "Explore work visas",
        },
        {
          badge: "Study & Travel",
          title: "Student & Visitor Visas from Telangana",
          description:
            "University admission alignment, APS/blocked account guidance for Germany, and clean tourist/business/family visit documentation.",
          to: "/study-abroad",
          linkLabel: "Study & visitor support",
        },
      ],
    },
    {
      eyebrow: "Walk-In Checklist",
      heading: "What to Bring to Your Hyderabad Consultation",
      bullets: [
        "Updated resume/CV listing roles, employers, and employment durations.",
        "Degree certificates, provisional certificates, and semester-wise transcripts (for ANABIN, ZAB, WES, or ACS review).",
        "IELTS, PTE, CELPIP, or Goethe/TestDaF language test scores—if already taken (not required for an initial assessment).",
        "Your free score printout or screenshot from our online Eligibility Calculators so we can verify every point line-by-line.",
      ],
    },
  ],
  faqs: [
    {
      q: "Where is the 7 Wings Immigration office in Hyderabad?",
      a: "Our Hyderabad head office is located at 308, 3rd Floor, Jain Sadguru Capital Park, Capital Park Road, VIP Hills, Silicon Valley, Madhapur, HITEC City, Hyderabad, Telangana 500081.",
    },
    {
      q: "Do I need an appointment before visiting the Madhapur office?",
      a: "Walk-ins are welcome, and booking a free 30-minute consultation online or via +91 80621 80254 guarantees a dedicated senior counsellor is ready for your profile review.",
    },
    {
      q: "Do you serve applicants outside Hyderabad in Telangana and Andhra Pradesh?",
      a: "Yes. While our physical India office is in HITEC City, Hyderabad, we conduct video consultations and manage digital document reviews for applicants across Telangana, Andhra Pradesh, and India.",
    },
  ],
  relatedTitle: "Explore 7 Wings Immigration in Hyderabad",
  relatedIntro: "Jump straight to our local Germany desk, compliance profile, or free calculators.",
  relatedLinks: [
    { to: "/germany-opportunity-card-hyderabad", label: "Germany Opportunity Card Consultants in Hyderabad", description: "Dedicated Chancenkarte desk backed by Essen, Germany." },
    { to: "/compliance", label: "7 Wings Immigration Compliance & Company Profile", description: "Verify our official offices, charter, and contact channels." },
    { to: "/fees-and-process", label: "Fees, Milestones & Refund Policy", description: "See how transparent fixed-fee engagements work." },
    { to: "/book-consultation", label: "Book Free 30-Min Consultation", description: "Schedule an in-office or video assessment." },
  ],
  extraJsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://www.7wingsimmigration.com/hyderabad-office#localbusiness",
      name: "7 Wings Immigration — Hyderabad Head Office",
      parentOrganization: { "@id": "https://www.7wingsimmigration.com/#organization" },
      url: "https://www.7wingsimmigration.com/hyderabad-office",
      image: LOGO_512_URL,
      telephone: SITE.phone,
      email: SITE.email,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "308, 3rd Floor, Jain Sadguru Capital Park, Silicon Valley, Madhapur, HITEC City",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500081",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 17.4469672, longitude: 78.3862461 },
      areaServed: ["Hyderabad", "Secunderabad", "Telangana", "India"],
    },
  ],
};

export const Route = createFileRoute("/hyderabad-office")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
