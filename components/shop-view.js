import Link from "next/link";
import { CATEGORIES } from "@/lib/site";
import { ProductGrid } from "@/components/product-card";
import { cn } from "@/lib/utils";

export function ShopView({ products, activeSlug, query }) {
  return (
    <div className="container py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Product categories" className="flex gap-2 overflow-x-auto whitespace-nowrap pb-2 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:flex-wrap">
          <Link href="/shop" className={cn("shrink-0 rounded-full border px-3 py-1.5 text-sm", !activeSlug ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop/category/${c.slug}`} className={cn("shrink-0 rounded-full border px-3 py-1.5 text-sm", activeSlug === c.slug ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>{c.name}</Link>
          ))}
        </nav>
        <form action="/shop" method="get" role="search" className="flex w-full gap-2">
          <input name="q" defaultValue={query || ""} placeholder="Search Arduino, ESP32, MOSFET…" aria-label="Search products" className="h-11 min-w-0 flex-1 rounded-full border border-input bg-card px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:text-sm" />
          <button className="h-11 shrink-0 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:h-10">Search</button>
        </form>
      </div>
      <div className="mt-8"><ProductGrid products={products} /></div>
    </div>
  );
}
