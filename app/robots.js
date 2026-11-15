import { SITE } from "@/lib/site";

// The admin path is not listed here on purpose: robots.txt is public, so listing it would reveal it.
// The admin is hidden by middleware and sends a noindex header instead.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
