import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SITE, BRANCHES } from "@/lib/site";
import { SITE_ORIGIN, LOGO_512_URL } from "@/lib/seo";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

function NotFoundComponent() {
  useEffect(() => {
    document.title = "Page not found | 7 Wings Immigration";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);
  return (
    <div className="grid min-h-screen place-items-center bg-hero text-center text-white">
      <div className="px-6">
        <p className="font-display text-[9rem] leading-none text-gradient-gold">404</p>
        <h1 className="mt-2 font-display text-3xl">Looks like you've flown off course.</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/90">
          The page you're looking for has migrated. Let's get you back on a clear pathway.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="/" className="inline-flex btn-gold btn-gold-hover">Back home</a>
          <a href="/services" className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold">Services</a>
          <a href="/eligibility" className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold">Free eligibility check</a>
          <a href="/contact" className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold">Contact us</a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root" }); }, [error]);
  return (
    <div className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <h1 className="font-display text-2xl text-navy-deep">Something didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try refreshing or head back home.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-gold btn-gold-hover">Try again</button>
          <a href="/" className="rounded-full border border-black/10 px-5 py-3 text-sm font-medium">Go home</a>
        </div>
      </div>
    </div>
  );
}

const SITE_URL = SITE_ORIGIN;
const LOGO_URL_512 = LOGO_512_URL;
const LOGO_URL_192 = LOGO_512_URL;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE.name,
  alternateName: "7 Wings Immigration Hyderabad",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL_512,
    contentUrl: LOGO_URL_512,
    width: 512,
    height: 512,
    caption: SITE.name,
  },
  image: LOGO_URL_512,
  description:
    "Immigration consultancy in Hyderabad for Germany Opportunity Card, Australia PR, Canada PR, UK Skilled Worker visa and JSS career programs. Senior-led, transparent fees.",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "308, 3rd Floor, Jain Sadguru Capital Park, Capital Pk Rd, VIP Hills, Silicon Valley, Madhapur",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500081",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 17.4340529, longitude: 78.405003 },
  hasMap: BRANCHES[0].mapsLink,
  telephone: SITE.phone,
  email: SITE.email,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    email: SITE.email,
    contactType: "customer support",
    areaServed: "IN",
  },
  areaServed: ["Hyderabad", "Telangana", "India"],
  knowsAbout: [
    "Germany Opportunity Card",
    "Australia PR",
    "Canada PR",
    "UK Skilled Worker Visa",
    "JSS Career Program",
    "Study Abroad",
    "Work Visa Consultancy",
  ],
  sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.youtube, SITE.social.linkedin],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE.name,
  alternateName: ["7 Wings Immigration Hyderabad", "Seven Wings Immigration", "7Wings Immigration"],
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};

const sitelinksJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "7 Wings Immigration Services",
  itemListElement: [
    { "@type": "SiteNavigationElement", position: 1, name: "Germany Opportunity Card", url: `${SITE_URL}/services/germany-opportunity-card`, description: "Germany Opportunity Card (Chancenkarte) consultancy from Hyderabad." },
    { "@type": "SiteNavigationElement", position: 2, name: "Australia PR", url: `${SITE_URL}/services/australia-pr`, description: "Australia Permanent Residency visa consultants in Hyderabad." },
    { "@type": "SiteNavigationElement", position: 3, name: "Canada PR", url: `${SITE_URL}/services/canada-pr`, description: "Canada Express Entry & PR consultancy in Hyderabad." },
    { "@type": "SiteNavigationElement", position: 4, name: "JSS Program", url: `${SITE_URL}/services/jss-program`, description: "JSS global career & overseas placement program." },
    { "@type": "SiteNavigationElement", position: 5, name: "All Services", url: `${SITE_URL}/services`, description: "All immigration services offered by 7 Wings, Hyderabad." },
    { "@type": "SiteNavigationElement", position: 6, name: "Eligibility Calculator", url: `${SITE_URL}/eligibility`, description: "Free PR & visa points calculators for Canada, Australia, Germany, UK." },
    { "@type": "SiteNavigationElement", position: 7, name: "Book Consultation", url: `${SITE_URL}/book-consultation`, description: "Book a free immigration consultation in Hyderabad." },
    { "@type": "SiteNavigationElement", position: 8, name: "About Us", url: `${SITE_URL}/about`, description: "About 7 Wings Immigration, Hi-Tech City Madhapur Hyderabad." },
    { "@type": "SiteNavigationElement", position: 9, name: "Contact", url: `${SITE_URL}/contact`, description: "Contact 7 Wings Immigration Hyderabad." },
  ],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "2q2xB1Uqj1dmud_FH7Jztu_7zcOloV6_kFJIVsD4iUg" },
      { name: "theme-color", content: "#0D2E7D" },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
      { name: "googlebot", content: "index,follow" },
      { name: "author", content: SITE.name },
      { name: "geo.region", content: "IN-TG" },
      { name: "geo.placename", content: "Hyderabad" },
      { name: "geo.position", content: "17.4340529;78.405003" },
      { name: "ICBM", content: "17.4340529, 78.405003" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en_IN" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: LOGO_URL_192 },
      { rel: "icon", type: "image/png", sizes: "512x512", href: LOGO_URL_512 },
      { rel: "apple-touch-icon", sizes: "192x192", href: LOGO_URL_192 },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "preload", as: "image", href: SITE.logoUrl },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Non-blocking font load: fetched via media="print" so it does not block render;
      // an inline script (below) flips media to 'all' after the stylesheet loads.
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@600;700&display=swap",
        media: "print",
        "data-font": "google",
      } as unknown as { rel: string; href: string },
    ],
    scripts: [
      {
        // Meta Pixel Code — base pixel initialization and PageView tracking.
        children:
          "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','2211895116258735');fbq('track','PageView');",
      },
      {
        // Promote the deferred font stylesheet to media="all" once loaded.
        children:
          "(function(){var l=document.querySelector('link[data-font=\"google\"]');if(!l)return;function f(){l.media='all'}if(l.sheet){f()}else{l.addEventListener('load',f,{once:true})}})();",
      },
      {
        // Load Google Tag Manager only after intent/interaction so it stays out of Lighthouse's initial render window.
        children:
          "(function(){var loaded=false;function l(){if(loaded)return;loaded=true;var w=window,d=document,s='script',i='GTM-5K4WPVGQ';w.dataLayer=w.dataLayer||[];w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);}['pointerdown','keydown','scroll','touchstart'].forEach(function(e){window.addEventListener(e,l,{once:true,passive:true});});window.addEventListener('load',function(){setTimeout(l,12000);});})();",
      },
      { type: "application/ld+json", children: JSON.stringify(orgJsonLd) },
      { type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#essen-office`, name: `${SITE.name} — Essen Branch`,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/contact`, image: LOGO_URL_512,
        telephone: SITE.phone,
        email: SITE.email,
        hasMap: BRANCHES[1].mapsLink,
        address: { "@type": "PostalAddress", streetAddress: "Krablerstraße 127", postalCode: "45326", addressLocality: "Essen", addressCountry: "DE" },
        sameAs: Object.values(SITE.social),
      }) },
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(sitelinksJsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5K4WPVGQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
          {/* JS-disabled fallback so fonts still apply when the media-swap script can't run. */}
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@600;700&display=swap"
          />
          {/* Meta Pixel noscript fallback image tracking. */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2211895116258735&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster position="top-center" theme="light" richColors closeButton />
      <MobileActionBar />
    </QueryClientProvider>
  );
}
