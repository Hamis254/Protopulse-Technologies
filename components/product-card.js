import Link from "next/link";
import { Cpu } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { formatKES } from "@/lib/utils";
import { stockState, stockLabel } from "@/lib/stock";

export function productOrderMessage(product) {
  const price = formatKES(product.price);
  return `Hello ProtoPulse, I would like to order: ${product.name}${price ? ` (${price})` : ""}. Is it available?`;
}

export function ProductCard({ product }) {
  const price = formatKES(product.price);
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <Link href={`/shop/${product.slug}`} className="block" aria-label={product.name}>
        <div className="flex aspect-square items-center justify-center bg-secondary sm:aspect-[4/3]">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <Cpu className="h-12 w-12 text-primary/40" aria-hidden="true" />
          )}
        </div>
      </Link>
      <CardContent className="flex-1 p-3 pt-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="secondary">{product.category}</Badge>
          {stockState(product) !== "in" && <Badge variant="destructive">{stockState(product) === "out" ? "Out of stock" : stockLabel(product)}</Badge>}
        </div>
        <h3 className="break-words text-sm font-semibold leading-snug sm:text-base">
          <Link href={`/shop/${product.slug}`} className="hover:underline underline-offset-4">{product.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-xs text-muted-foreground sm:line-clamp-3 sm:text-sm">{product.description}</p>
        {price && <p className="mt-3 font-mono text-sm font-semibold">{price}</p>}
      </CardContent>
      <CardFooter className="p-3 pt-0 sm:p-5 sm:pt-0">
        <WhatsAppButton message={productOrderMessage(product)} className="w-full px-3 text-xs sm:text-sm" />
      </CardFooter>
    </Card>
  );
}

export function ProductGrid({ products }) {
  if (!products.length) {
    return <p className="rounded-md border border-dashed p-8 text-center text-muted-foreground">No products found. Message us on WhatsApp and we will source it for you.</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
