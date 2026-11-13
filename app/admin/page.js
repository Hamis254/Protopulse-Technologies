import { isAdmin, adminConfigured } from "@/lib/auth";
import { listProducts } from "@/lib/store";
import { CATEGORIES } from "@/lib/site";
import { formatKES } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  loginAction, logoutAction, addProductAction, toggleStockAction, toggleFeaturedAction, deleteProductAction,
} from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage({ searchParams }) {
  const sp = await searchParams;

  if (!(await isAdmin())) {
    return (
      <div className="container max-w-md py-6 md:py-20">
        <Card>
          <CardHeader>
            <CardTitle>Admin login</CardTitle>
            <CardDescription>
              {adminConfigured() ? "Enter the admin password to manage products." : "Set ADMIN_PASSWORD in your environment variables to enable the admin."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={loginAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required autoComplete="current-password" />
              </div>
              {sp?.error && <p className="text-sm text-destructive">Wrong password. Try again.</p>}
              <Button type="submit" className="w-full" disabled={!adminConfigured()}>Log in</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  const products = await listProducts();

  return (
    <div className="container py-6 md:py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage products</h1>
          <p className="text-sm text-muted-foreground">{products.length} products in the shop</p>
        </div>
        <form action={logoutAction}><Button variant="outline" type="submit">Log out</Button></form>
      </div>
      {sp?.message && <p className="mb-6 border-l-4 border-accent bg-secondary px-4 py-3 text-sm">{sp.message}</p>}

      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Add a product</CardTitle>
            <CardDescription>It appears in the shop straight away.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={addProductAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product name</Label>
                <Input id="name" name="name" required placeholder="Arduino Uno R3" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" required placeholder="What it is and what it is used for" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (KES)</Label>
                  <Input id="price" name="price" type="number" min="0" step="1" placeholder="1500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <select id="category" name="category" required className="flex h-11 w-full rounded-md border border-input bg-card px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:text-sm">
                    {CATEGORIES.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Image link (optional)</Label>
                <Input id="image" name="image" type="url" placeholder="https://..." />
              </div>
              <div className="flex gap-6 text-sm">
                <label className="flex items-center gap-2 py-2"><input type="checkbox" name="inStock" defaultChecked className="h-4 w-4 accent-[hsl(163_62%_14%)]" /> In stock</label>
                <label className="flex items-center gap-2 py-2"><input type="checkbox" name="featured" className="h-4 w-4 accent-[hsl(163_62%_14%)]" /> Feature on home page</label>
              </div>
              <Button type="submit" className="w-full">Add product</Button>
            </form>
          </CardContent>
        </Card>

        <div className="md:overflow-x-auto md:border md:bg-card">
          <table className="hidden w-full text-left text-sm md:table">
            <thead className="border-b bg-secondary">
              <tr><th className="p-3">Product</th><th className="p-3">Price</th><th className="p-3">Status</th><th className="p-3 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b last:border-0 align-top">
                  <td className="p-3">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.category}</p>
                  </td>
                  <td className="p-3 font-mono">{formatKES(p.price) || "-"}</td>
                  <td className="space-y-1 p-3">
                    <Badge variant={p.inStock ? "secondary" : "destructive"}>{p.inStock ? "In stock" : "Out of stock"}</Badge>
                    {p.featured && <Badge variant="gold" className="ml-1">Featured</Badge>}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <form action={toggleStockAction}>
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="inStock" value={String(p.inStock)} />
                        <Button size="sm" variant="outline" type="submit">{p.inStock ? "Mark out of stock" : "Mark in stock"}</Button>
                      </form>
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 md:hidden">
          {products.map((p) => (
            <section key={p.id} className="min-w-0 border bg-card p-4">
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="break-words font-medium">{p.name}</p>
                  <p className="mt-1 break-words text-sm text-muted-foreground">{p.category}</p>
                  <p className="mt-2 font-mono text-sm">{formatKES(p.price) || "-"}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <Badge variant={p.inStock ? "secondary" : "destructive"}>{p.inStock ? "In stock" : "Out of stock"}</Badge>
                  {p.featured && <Badge variant="gold">Featured</Badge>}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2">
                <form action={toggleStockAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <input type="hidden" name="inStock" value={String(p.inStock)} />
                  <Button className="w-full" variant="outline" type="submit">{p.inStock ? "Mark out of stock" : "Mark in stock"}</Button>
                </form>
                <form action={toggleFeaturedAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <input type="hidden" name="featured" value={String(p.featured)} />
                  <Button className="w-full" variant="outline" type="submit">{p.featured ? "Unfeature" : "Feature"}</Button>
                </form>
                <form action={deleteProductAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <Button className="w-full" variant="destructive" type="submit">Delete</Button>
                </form>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
