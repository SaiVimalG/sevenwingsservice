import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";

const CONFIG: BrandPillarConfig = {
  path: "/news",
  seoTitle: "7 Wings Immigration News, Updates & Announcements",
  metaDescription:
    "Official news and announcements from 7 Wings Immigration: 2026 Germany Opportunity Card rules, free NOC & shortage tools, and Hyderabad–Essen desk updates.",
  eyebrow: "Official Announcements · 2026",
  h1: "7 Wings Immigration News & Official Updates",
  subtitle:
    "Company announcements, 2026 visa requirement updates, and new digital tools released by 7 Wings Immigration in Hyderabad and Essen.",
  breadcrumbLabel: "News & Updates",
  introHeading: "Latest Updates from 7 Wings Immigration",
  introParagraphs: [
    "Stay updated on official 7 Wings Immigration service expansions, 2026 visa policy rule updates, and new interactive eligibility tools built for Indian skilled professionals, students, and families.",
  ],
  sections: [
    {
      eyebrow: "2026 Milestones & Releases",
      heading: "Recent Company & Platform Announcements",
      cards: [
        {
          badge: "2026 Policy Update",
          title: "Germany Opportunity Card 2026 Funds & Points Hub Live",
          description:
            "Updated our national Chancenkarte guide and calculator to reflect 2026 €1,091 net/month financial proof requirements and Route 1 vs. Route 2 criteria.",
          to: "/services/germany-opportunity-card",
          linkLabel: "Read 2026 Chancenkarte guide",
        },
        {
          badge: "Dual-Branch Desk",
          title: "Hyderabad HITEC City & Essen, Germany Branch Coordination",
          description:
            "Coordinated Germany Opportunity Card filing from Madhapur, Hyderabad paired with post-landing Anmeldung and job-search guidance from Krablerstraße 127, Essen.",
          to: "/germany-opportunity-card-hyderabad",
          linkLabel: "Explore Hyderabad–Essen desk",
        },
        {
          badge: "Free Tool Release",
          title: "Canada NOC 2021 & Germany Shortage List Search Upgraded",
          description:
            "Launched faster 2026 search tools covering 516 Canada NOC 2021 occupations (TEER 0–5) and 70 German Mangelberufe (ISCO-08) shortage professions.",
          to: "/canada/noc-finder",
          linkLabel: "Open NOC 2021 Finder",
        },
        {
          badge: "Interactive Calculators",
          title: "9 Free Visa & PR Eligibility Calculators Updated for 2026",
          description:
            "Refreshed Australia (189/190/491), Canada (CRS/FSWP/SINP/Quebec), Germany Opportunity Card, and UK Skilled Worker calculators with instant breakdown exports.",
          to: "/eligibility",
          linkLabel: "Open Eligibility Hub",
        },
      ],
    },
    {
      eyebrow: "Editorial Policy Briefings",
      heading: "Where to Read Full Visa Analysis",
      bullets: [
        "Germany Opportunity Card 2026 eligibility, points matrix, and document preparation guides on our Germany Blog.",
        "Canada Express Entry 2026 category-based draws (STEM, Healthcare, Trades, French) and CRS insights.",
        "Australia FY26 state nomination updates across NSW, Victoria, Queensland, and South Australia.",
      ],
    },
  ],
  faqs: [
    {
      q: "How often does 7 Wings Immigration update its 2026 visa calculators and guides?",
      a: "We review calculator thresholds and published requirement figures whenever official immigration bodies (such as Make it in Germany, IRCC, or Department of Home Affairs) publish updated rules.",
    },
    {
      q: "Where can I read full in-depth immigration policy articles?",
      a: "Visit our main Immigration Blog (/blog) for full country-by-country guides covering Germany, Canada, Australia, and the JSS Program.",
    },
  ],
  relatedTitle: "Explore Official Resources",
  relatedIntro: "Jump to our immigration blog, office pages, or free tools.",
  relatedLinks: [
    { to: "/blog", label: "7 Wings Immigration Blog", description: "In-depth 2026 policy & migration guides." },
    { to: "/hyderabad-office", label: "Hyderabad Head Office", description: "Meet our HITEC City, Madhapur team." },
    { to: "/germany/shortage-occupations", label: "Germany Shortage Occupation List", description: "Search 70 official Mangelberufe codes." },
    { to: "/compliance", label: "Official Profile & Compliance", description: "Verify 7 Wings Immigration channels & charter." },
  ],
};

export const Route = createFileRoute("/news")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
