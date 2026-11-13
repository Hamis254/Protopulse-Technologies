import { SITE, CATEGORIES } from "@/lib/site";
import { listProducts } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";
import { GUIDES } from "@/lib/guides";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const now = new Date();
  const u = (path, priority = 0.7) => ({ url: `${SITE.url}${path}`, lastModified: now, priority });
  const products = await listProducts();
  return [
    u("", 1),
    u("/shop", 0.9),
    ...CATEGORIES.map((c) => u(`/shop/category/${c.slug}`, 0.8)),
    ...products.map((p) => u(`/shop/${p.slug}`, 0.7)),
    u("/projects", 0.9),
    ...PROJECTS.map((p) => u(`/projects/${p.slug}`, 0.7)),
    u("/academy", 0.9),
    u("/guides", 0.8),
    ...GUIDES.map((g) => u(`/guides/${g.slug}`, 0.7)),
    u("/payme", 0.8),
    u("/tatudesk", 0.8),
  ];
}
