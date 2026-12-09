// Hosts that must never be indexed: every page permanently moves to the
// canonical www.7wingsimmigration.com address. Preview hosts are not listed.
const REDIRECT_HOSTS = new Set([
  "home.7wingsimmigration.com",
  "7wingsimmigration.com",
  "sevenwingsservice.lovable.app",
]);

export const CANONICAL_HOST = "www.7wingsimmigration.com";

export function canonicalHostRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.pathname.startsWith("/lovable/") || url.pathname === "/email/unsubscribe") return null;
  if (!REDIRECT_HOSTS.has(url.hostname.toLowerCase())) return null;
  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  url.port = "";
  return new Response(null, {
    status: 301,
    headers: {
      Location: url.toString(),
      "Cache-Control": "public, max-age=3600",
    },
  });
}

const LEGACY_REDIRECTS: Record<string, string> = {
  "/visa": "/services",
  "/blogs": "/blog",
  "/-home": "/",
  "/home": "/",
  "/services/$slug": "/services",
  "/programs/$slug": "/services",
};

/** Permanently redirect legacy, typo, and literal template-placeholder URLs found in Search Console. */
export function legacySeoRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  const pathLower = url.pathname.toLowerCase();
  const targetPath = LEGACY_REDIRECTS[pathLower];
  if (targetPath) {
    url.pathname = targetPath;
    url.search = "";
    return new Response(null, {
      status: 301,
      headers: {
        Location: url.toString(),
        "Cache-Control": "public, max-age=3600",
      },
    });
  }
  if (url.searchParams.get("q") === "{search_term_string}") {
    url.searchParams.delete("q");
    return new Response(null, {
      status: 301,
      headers: {
        Location: url.toString(),
        "Cache-Control": "public, max-age=3600",
      },
    });
  }
  return null;
}
