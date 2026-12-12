import { SITE, CATEGORIES } from "@/lib/site";
import { listProducts } from "@/lib/store";
import { listCourses } from "@/lib/courses-store";
import { PROJECTS } from "@/lib/projects";
import { GUIDES } from "@/lib/guides";

// Rebuilt at most once an hour, so products and courses added in the admin appear in the sitemap.
export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();
  const u = (path, priority = 0.7) => ({ url: `${SITE.url}${path}`, lastModified: now, priority });
  // PayMe pages carry the app logo so search engines can show it with the listing.
  const payLogo = [`${SITE.url}/payme-logo.png`];
  const withLogo = (path, priority) => ({ ...u(path, priority), images: payLogo });
  const products = await listProducts();
  const courses = await listCourses({ onlyPublished: true });
  return [
    u("", 1),
    u("/about", 0.8),
    u("/services", 0.9),
    u("/contact", 0.7),
    u("/shop", 0.9),
    ...CATEGORIES.map((c) => u(`/shop/category/${c.slug}`, 0.8)),
    ...products.map((p) => u(`/shop/${p.slug}`, 0.7)),
    u("/academy", 0.9),
    ...courses.map((c) => u(`/academy/courses/${c.slug}`, 0.8)),
    u("/projects", 0.9),
    ...PROJECTS.map((p) => u(`/projects/${p.slug}`, 0.7)),
    u("/guides", 0.8),
    ...GUIDES.map((g) => u(`/guides/${g.slug}`, 0.7)),
    withLogo("/payme", 0.8),
    withLogo("/get-payme.html", 0.9),
    u("/tatudesk", 0.8),
    u("/privacy", 0.3),
    u("/terms", 0.3),
  ];
}
