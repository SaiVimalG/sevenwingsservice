# Architecture rules

- Keep private page reviews behind the blog admin credential, restrict every fetch and redirect to public production-domain pages, and stream evidence plus AI recommendations without claiming Google index status from crawler signals.
- New page-review AI calls use request-scoped Responses SDK helpers and no automatic retries so cancellations and terminal failures cannot replay billed work.

- Handle the admin hostname root redirect in request middleware using the browser-safe admin-domain helper; keep existing administration paths untouched so blog and leads requests do not loop or change hosts.
- Sitemap blog reads use the publishable server client and existing published-post access policy, paginate all results, and surface failures rather than return partial XML so discovery never relies on privileged access.
- Keep email queue RPC execution limited to service_role (revoke PUBLIC, anon and authenticated); queued message contents and mutations belong only to trusted email processing.
- Never log unsubscribe tokens or database error details from token updates; diagnostics must not expose reusable email-preference credentials.
- Keep Germany service and Hyderabad eligibility guidance in shared browser-safe content and components so requirements and curated canonical article links remain consistent without additional server reads.
- Keep blog draft and publishing validation in the browser-safe blog-post-input module; drafts may omit covers and excerpts, while publishing requires both, so unfinished work can be saved without weakening publication checks.
- Redirect every non-canonical production host (apex, legacy subdomains, the Lovable test address) to the www custom domain via the canonical-host helper in request middleware; preview and admin hosts stay untouched so only the custom domain is crawled and indexed.

- Consolidate the legacy Germany Opportunity Card program URL into the service route with a permanent redirect; internal links and sitemaps use the service, while the Hyderabad page retains its local intent.
- Render only configured company social profiles in navigation and structured data; omit unverified profiles rather than invent destinations.
- Dedicated offer pages serve original artwork without cropping and use a small, uncropped share rendition in server-rendered leaf metadata so messaging crawlers can retrieve the same creative.
