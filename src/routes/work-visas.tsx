import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";

const CONFIG: BrandPillarConfig = {
  path: "/work-visas",
  seoTitle: "Work Visas & Skilled Migration | 7 Wings Immigration",
  metaDescription:
    "Explore 7 Wings Immigration work visa pathways for Germany (Opportunity Card, EU Blue Card), UK Skilled Worker, Australia 482 & Canada LMIA permits.",
  eyebrow: "Global Work Pathways",
  h1: "Work Visas & Skilled Migration — 7 Wings Immigration",
  subtitle:
    "Job-seeker and employer-sponsored work visa guidance for Indian IT professionals, engineers, healthcare specialists, and tradespeople from our Hyderabad desk.",
  breadcrumbLabel: "Work Visas",
  introHeading: "Choosing the Right International Work Visa",
  introParagraphs: [
    "Work migration pathways split into two clear tracks: job-seeker permits that allow you to enter a country before securing a contract (such as Germany's Opportunity Card), and employer-sponsored visas built around a confirmed job offer (such as the Germany EU Blue Card, Australia Subclass 482/186, UK Skilled Worker Visa, and Canada LMIA work permits).",
    "At 7 Wings Immigration, we assess your qualification recognition, language level, salary benchmarks, and occupation codes (ISCO-08 or NOC 2021) before recommending the cleanest work route.",
  ],
  sections: [
    {
      eyebrow: "Flagship Work Routes",
      heading: "Work Visa Programs Supported by 7 Wings Immigration",
      cards: [
        {
          badge: "No Job Offer Needed",
          title: "Germany Opportunity Card (Chancenkarte)",
          description:
            "12-month residence permit to search for skilled employment in Germany with up to 20 hours/week part-time work allowed.",
          to: "/services/germany-opportunity-card",
          linkLabel: "Explore Opportunity Card",
        },
        {
          badge: "Germany Offer Holders",
          title: "Germany EU Blue Card & Skilled Worker",
          description:
            "Long-term work residence permits under §18a/18b/18g AufenthG with fast-track permanent residency options.",
          to: "/programs/germany-eu-blue-card",
          linkLabel: "EU Blue Card guide",
        },
        {
          badge: "Australia Sponsor Track",
          title: "Australia Employer Sponsored (482 / 186)",
          description:
            "Sponsored work visas and Direct Entry / TRT permanent residency pathways for occupations in demand across Australia.",
          to: "/programs/australia-employer-sponsored",
          linkLabel: "Australia 482 / 186 guide",
        },
        {
          badge: "UK Talent & Sponsorship",
          title: "UK Skilled Worker & Global Talent",
          description:
            "CoS-backed UK work routes and non-sponsored Global Talent endorsements for tech and research leaders.",
          to: "/programs/uk-global-talent-visa",
          linkLabel: "UK Global Talent guide",
        },
      ],
    },
    {
      eyebrow: "Quick Comparison",
      heading: "Work Visa Comparison for Indian Professionals (2026)",
      table: {
        headers: ["Pathway", "Job Offer Required?", "Typical Stay / Validity", "Path to Permanent Residency"],
        rows: [
          ["Germany Opportunity Card", "No", "Up to 12 months", "Switch to EU Blue Card or Skilled Worker Permit"],
          ["Germany EU Blue Card", "Yes", "Up to 4 years", "21–27 months (with B1 / A1 German)"],
          ["Australia Subclass 482", "Yes (Sponsor)", "Up to 4 years", "Subclass 186 TRT pathway"],
          ["UK Skilled Worker", "Yes (Licensed Sponsor)", "Up to 5 years", "ILR eligibility after 5 years"],
          ["Canada LMIA Work Permit", "Yes (Positive LMIA)", "1–3 years", "Boosts CEC & Express Entry CRS"],
        ],
      },
    },
  ],
  faqs: [
    {
      q: "Which work visa can I apply for without a job offer in 2026?",
      a: "The Germany Opportunity Card (Chancenkarte) lets qualified non-EU professionals enter Germany for up to 12 months without a prior job offer, provided you hold a fully recognised qualification or score at least 6 points and show €1,091/month in funds.",
    },
    {
      q: "Does 7 Wings Immigration guarantee overseas job offers?",
      a: "No ethical consultancy can guarantee a job offer or visa approval. Through our JSS Program, we provide ATS CV rebuilding, targeted recruiter outreach, and interview preparation alongside compliant work-visa filing.",
    },
    {
      q: "Can I check if my profession qualifies as a shortage occupation in Germany?",
      a: "Yes — search your job title or ISCO-08 code in our free Germany Shortage Occupation List tool to see if it earns +1 Chancenkarte point or qualifies for the reduced Blue Card salary threshold.",
    },
  ],
  relatedTitle: "Tools & Services for Work Visa Applicants",
  relatedIntro: "Check your occupation code, calculate your points, or pair your visa plan with JSS job-search support.",
  relatedLinks: [
    { to: "/eligibility/germany/opportunity-card-calculator", label: "Germany Opportunity Card Calculator", description: "Score your Chancenkarte eligibility in 60 seconds." },
    { to: "/germany/shortage-occupations", label: "Germany Shortage Occupation List", description: "Verify ISCO-08 Mangelberufe status." },
    { to: "/services/jss-program", label: "JSS Global Job-Search Program", description: "Structured CV, LinkedIn & employer outreach support." },
    { to: "/eligibility/uk/skilled-worker-visa-calculator", label: "UK Skilled Worker Calculator", description: "Check 70-point UK Skilled Worker criteria." },
  ],
};

export const Route = createFileRoute("/work-visas")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
