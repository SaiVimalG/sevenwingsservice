import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import offerImage from "@/assets/black-friday-offer.png.asset.json";
import previewImage from "@/assets/black-friday-preview.jpg.asset.json";

const PAGE_URL = "https://www.7wingsimmigration.com/black-friday-offer";
const PREVIEW_URL = "https://www.7wingsimmigration.com" + previewImage.url;
const TITLE = "Black Friday Offer | 7 Wings Immigration";
const DESCRIPTION = "7 Wings Immigration Black Friday offer: 30% discount, 27–30 November, for the first 30 members only. Contact us on WhatsApp for details.";
const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello 7 Wings Immigration, I would like details about your Black Friday offer. " + PAGE_URL)}`;

export const Route = createFileRoute("/black-friday-offer")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: PREVIEW_URL },
      { property: "og:image:secure_url", content: PREVIEW_URL },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "7 Wings Immigration Black Friday offer artwork" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: PREVIEW_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: BlackFridayOffer,
});

function BlackFridayOffer() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <h1 className="sr-only">7 Wings Immigration Black Friday Offer</h1>
      <div className="mx-auto max-w-screen-xl">
        <img
          src={offerImage.url}
          alt="7 Wings Immigration Black Friday offer: 30% discount, 27–30 November, first 30 members only. Kumar’s Opportunity Card is approved—why haven’t you started yet?"
          width={1536}
          height={864}
          fetchPriority="high"
          className="block h-auto w-full object-contain"
        />
      </div>
      <div className="flex justify-center px-4 py-8">
        <Button asChild size="lg" className="h-12 max-w-full px-6">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" /> Contact us on WhatsApp
          </a>
        </Button>
      </div>
    </main>
  );
}