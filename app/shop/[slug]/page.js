import Link from "next/link";
import { notFound } from "next/navigation";
import { Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ProductGrid, productOrderMessage } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { getProductBySlug, listProducts } from "@/lib/store";
import { categoryByName, SITE } from "@/lib/site";
import { formatKES } from "@/lib/utils";
import { stockState, stockLabel } from "@/lib/stock";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  const price = formatKES(p.price);
  return {
    title: `${p.name} Price in Kenya`,
    description: `${p.name}${price ? ` for ${price}` : ""} in Kenya. ${p.description}`.slice(0, 160),
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: p.image ? { images: [p.image] } : undefined,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const cat = categoryByName(product.category);
  const price = formatKES(product.price);
  const related = (await listProducts()).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container pb-24 pt-10 md:py-10">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        category: product.category,
        brand: { "@type": "Brand", name: SITE.name },
        ...(product.image ? { image: product.image } : {}),
        ...(product.sku ? { sku: product.sku } : {}),
        ...(product.price ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "KES",
            price: product.price,
            availability: stockState(product) === "out" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
            url: `${SITE.url}/shop/${product.slug}`,
            seller: { "@type": "Organization", name: SITE.name },
          },
        } : {}),
      }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/shop" className="hover:underline">Shop</Link>
        {cat && <> / <Link href={`/shop/category/${cat.slug}`} className="hover:underline">{cat.name}</Link></>}
      </nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border bg-secondary md:aspect-square">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <Cpu className="h-24 w-24 text-primary/30" aria-hidden="true" />
          )}
        </div>
        <div>
          <Badge>{product.category}</Badge>
          <h1 className="mt-3 text-2xl font-bold md:text-4xl">{product.name}</h1>
          {price && <p className="mt-4 font-mono text-2xl font-semibold">{price}</p>}
          <p className="mt-1 text-sm text-muted-foreground">{stockState(product) === "out" ? "Currently out of stock. Message us and we will source it." : `${stockLabel(product)}. Confirm availability on WhatsApp.`}</p>
          <p className="mt-6 max-w-prose leading-7">{product.description}</p>
          <WhatsAppButton size="lg" className="mt-8 hidden md:inline-flex" message={productOrderMessage(product)} />
          <p className="mt-4 text-sm text-muted-foreground">Looking for project ideas that use this part? See our <Link href="/projects" className="underline underline-offset-4">student project ideas</Link>.</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-2xl font-semibold">More in {product.category}</h2>
          <ProductGrid products={related} />
        </section>
      )}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background p-3 md:hidden">
        <WhatsAppButton size="lg" className="w-full" message={productOrderMessage(product)} />
      </div>
    </div>
  );
}
