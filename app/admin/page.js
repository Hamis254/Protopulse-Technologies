import { isAdmin } from "@/lib/auth";
import { listProducts } from "@/lib/store";
import { CATEGORIES } from "@/lib/site";
import { formatKES } from "@/lib/utils";
import { stockState, stockLabel, LOW_STOCK } from "@/lib/stock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminShell, selectClass } from "@/components/admin-shell";
import { AdminLogin } from "@/components/admin-login";
import {
  addProductAction, updateProductAction, adjustStockAction, toggleFeaturedAction, deleteProductAction,
} from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

function ProductFields({ p }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Product name</Label>
        <Input name="name" required defaultValue={p?.name} placeholder="Arduino Uno R3" />
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea name="description" required defaultValue={p?.description} placeholder="What it is and what it is used for" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label>Price (KES)</Label>
          <Input name="price" type="number" min="0" step="1" defaultValue={p?.price ?? ""} placeholder="1500" />
        </div>
        <div className="space-y-2">
          <Label>Quantity in stock</Label>
          <Input name="stock" type="number" min="0" step="1" defaultValue={p?.stock ?? ""} placeholder="e.g. 25" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label>Category</Label>
          <select name="category" required defaultValue={p?.category} className={selectClass}>
            {CATEGORIES.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <Label>SKU (optional)</Label>
          <Input name="sku" defaultValue={p?.sku || ""} placeholder="PP-ARD-001" />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Image link (optional)</Label>
        <Input name="image" type="url" defaultValue={p?.image || ""} placeholder="https://..." />
      </div>
      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2 py-2"><input type="checkbox" name="inStock" defaultChecked={p ? p.inStock : true} className="h-4 w-4" /> In stock (used only when quantity is empty)</label>
        <label className="flex items-center gap-2 py-2"><input type="checkbox" name="featured" defaultChecked={p?.featured} className="h-4 w-4" /> Feature on home page</label>
      </div>
    </div>
  );
}

export default async function AdminPage({ searchParams }) {
  const sp = await searchParams;
  if (!(await isAdmin())) return <AdminLogin error={sp?.error} />;

  const products = await listProducts();
  const out = products.filter((p) => stockState(p) === "out");
  const low = products.filter((p) => stockState(p) === "low");

  return (
    <AdminShell
      active="products"
      title="Products and stock"
      subtitle={`${products.length} products, ${low.length} low (${LOW_STOCK} or fewer), ${out.length} out of stock`}
      message={sp?.message}
    >
      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Add a product</CardTitle>
            <CardDescription>It appears in the shop straight away.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={addProductAction} className="space-y-4">
              <ProductFields />
              <Button type="submit" className="w-full">Add product</Button>
            </form>
          </CardContent>
        </Card>

        <div className="grid min-w-0 gap-3">
          {products.map((p) => {
            const state = stockState(p);
            return (
              <section key={p.id} className="min-w-0 border bg-card p-4">
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-words font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.category}{p.sku ? ` · ${p.sku}` : ""}</p>
                    <p className="mt-1 font-mono text-sm">{formatKES(p.price) || "No price"}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge variant={state === "in" ? "secondary" : "destructive"}>{stockLabel(p)}</Badge>
                    {p.featured && <Badge variant="gold">Featured</Badge>}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {[-10, -1, 1, 10].map((d) => (
                    <form key={d} action={adjustStockAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="delta" value={d} />
                      <Button size="sm" variant="outline" type="submit">{d > 0 ? `+${d}` : d}</Button>
                    </form>
                  ))}
                  <form action={toggleFeaturedAction}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="featured" value={String(p.featured)} />
                    <Button size="sm" variant="outline" type="submit">{p.featured ? "Unfeature" : "Feature"}</Button>
                  </form>
                  <form action={deleteProductAction}>
                    <input type="hidden" name="id" value={p.id} />
                    <Button size="sm" variant="destructive" type="submit">Delete</Button>
                  </form>
                </div>

                <details className="mt-3 border-t pt-3">
                  <summary className="cursor-pointer text-sm font-medium">Edit details</summary>
                  <form action={updateProductAction} className="mt-4 space-y-4">
                    <input type="hidden" name="id" value={p.id} />
                    <ProductFields p={p} />
                    <Button type="submit">Save changes</Button>
                  </form>
                </details>
              </section>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
