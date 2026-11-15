// Product storage. Uses Postgres (Neon) when DATABASE_URL is set, otherwise data/products.json.
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { slugify } from "@/lib/utils";

const FILE = path.join(process.cwd(), "data", "products.json");
const useDb = () => Boolean(process.env.DATABASE_URL);

let sqlClient;
let ready;
async function sql() {
  if (!sqlClient) {
    const postgres = (await import("postgres")).default;
    sqlClient = postgres(process.env.DATABASE_URL, { max: 1, ssl: "require" });
  }
  return sqlClient;
}

async function readSeed() {
  return JSON.parse(await fs.readFile(FILE, "utf8"));
}

async function ensureDb() {
  if (!ready) {
    ready = (async () => {
      const db = await sql();
      await db`create table if not exists products (
        id text primary key,
        slug text unique not null,
        name text not null,
        description text not null,
        price integer,
        category text not null,
        image text,
        in_stock boolean not null default true,
        featured boolean not null default false,
        created_at timestamptz not null default now()
      )`;
      await db`alter table products add column if not exists stock integer`;
      await db`alter table products add column if not exists sku text`;
      await db`alter table products add column if not exists updated_at timestamptz not null default now()`;
      const [{ count }] = await db`select count(*)::int as count from products`;
      if (count === 0) {
        for (const p of await readSeed()) {
          await db`insert into products (id, slug, name, description, price, category, image, in_stock, featured, stock, sku)
            values (${p.id}, ${p.slug}, ${p.name}, ${p.description}, ${p.price}, ${p.category}, ${p.image || null}, ${p.inStock}, ${p.featured}, ${p.stock ?? null}, ${p.sku || null})
            on conflict do nothing`;
        }
      }
    })().catch((e) => {
      ready = undefined;
      throw e;
    });
  }
  return ready;
}

const fromRow = (r) => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  description: r.description,
  price: r.price,
  category: r.category,
  image: r.image || "",
  inStock: r.in_stock,
  featured: r.featured,
  stock: r.stock ?? null,
  sku: r.sku || "",
});

// When a stock quantity is given, the in-stock flag follows it.
function normalise(data) {
  const out = { ...data };
  if (out.stock !== undefined && out.stock !== null) out.inStock = out.stock > 0;
  return out;
}

export async function listProducts() {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    const rows = await db`select * from products order by featured desc, created_at desc, name asc`;
    return rows.map(fromRow);
  }
  const all = (await readSeed()).map((p) => ({ stock: null, sku: "", ...p }));
  return all.sort((a, b) => Number(b.featured) - Number(a.featured));
}

export async function getProductBySlug(slug) {
  return (await listProducts()).find((p) => p.slug === slug) || null;
}

export async function getProductById(id) {
  return (await listProducts()).find((p) => p.id === id) || null;
}

async function uniqueSlug(name, ignoreId) {
  const base = slugify(name) || "product";
  const taken = new Set((await listProducts()).filter((p) => p.id !== ignoreId).map((p) => p.slug));
  let slug = base;
  let i = 2;
  while (taken.has(slug)) slug = `${base}-${i++}`;
  return slug;
}

export async function addProduct(data) {
  const d = normalise(data);
  const product = {
    id: randomUUID(),
    slug: await uniqueSlug(d.name),
    name: d.name,
    description: d.description,
    price: d.price,
    category: d.category,
    image: d.image || "",
    inStock: d.inStock,
    featured: d.featured,
    stock: d.stock ?? null,
    sku: d.sku || "",
  };
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`insert into products (id, slug, name, description, price, category, image, in_stock, featured, stock, sku)
      values (${product.id}, ${product.slug}, ${product.name}, ${product.description}, ${product.price}, ${product.category}, ${product.image || null}, ${product.inStock}, ${product.featured}, ${product.stock}, ${product.sku || null})`;
  } else {
    const all = await readSeed();
    all.unshift(product);
    await fs.writeFile(FILE, JSON.stringify(all, null, 2));
  }
  return product;
}

// patch may contain: name, description, price, category, image, inStock, featured, stock, sku
export async function updateProduct(id, patch) {
  const p = normalise(patch);
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    const row = {};
    if ("name" in p) { row.name = p.name; row.slug = await uniqueSlug(p.name, id); }
    if ("description" in p) row.description = p.description;
    if ("price" in p) row.price = p.price;
    if ("category" in p) row.category = p.category;
    if ("image" in p) row.image = p.image || null;
    if ("inStock" in p) row.in_stock = p.inStock;
    if ("featured" in p) row.featured = p.featured;
    if ("stock" in p) row.stock = p.stock;
    if ("sku" in p) row.sku = p.sku || null;
    const cols = Object.keys(row);
    if (!cols.length) return;
    await db`update products set ${db(row, ...cols)}, updated_at = now() where id = ${id}`;
    return;
  }
  const all = await readSeed();
  const i = all.findIndex((x) => x.id === id);
  if (i >= 0) {
    const next = { ...all[i], ...p };
    if ("name" in p) next.slug = await uniqueSlug(p.name, id);
    all[i] = next;
  }
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
}

// Add or remove units. Starts from 0 if stock was not tracked before.
export async function adjustStock(id, delta) {
  const product = await getProductById(id);
  if (!product) return;
  const current = product.stock ?? (product.inStock ? 0 : 0);
  await updateProduct(id, { stock: Math.max(0, current + delta) });
}

export async function deleteProduct(id) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`delete from products where id = ${id}`;
    return;
  }
  const all = (await readSeed()).filter((p) => p.id !== id);
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
}
