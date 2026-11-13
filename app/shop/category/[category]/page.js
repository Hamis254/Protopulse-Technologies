import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { ShopView } from "@/components/shop-view";
import { listProducts } from "@/lib/store";
import { CATEGORIES, categoryBySlug } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = categoryBySlug(category);
  if (!c) return {};
  return { title: c.title, description: c.blurb, alternates: { canonical: `/shop/category/${c.slug}` } };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const c = categoryBySlug(category);
  if (!c) notFound();
  const products = (await listProducts()).filter((p) => p.category === c.name);
  return (
    <>
      <PageIntro title={c.title}><p>{c.blurb}</p></PageIntro>
      <ShopView products={products} activeSlug={c.slug} />
    </>
  );
}
