// Product storage. Uses Postgres when DATABASE_URL is set, otherwise data/products.json.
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
    sqlClient = postgres(process.env.DATABASE_URL, { max: 1 });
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
      const [{ count }] = await db`select count(*)::int as count from products`;
      if (count === 0) {
        for (const p of await readSeed()) {
          await db`insert into products (id, slug, name, description, price, category, image, in_stock, featured)
            values (${p.id}, ${p.slug}, ${p.name}, ${p.description}, ${p.price}, ${p.category}, ${p.image || null}, ${p.inStock}, ${p.featured})
            on conflict do nothing`;
        }
      }
    })();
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
});

export async function listProducts() {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    const rows = await db`select * from products order by featured desc, created_at desc, name asc`;
    return rows.map(fromRow);
  }
  const all = await readSeed();
  return all.sort((a, b) => Number(b.featured) - Number(a.featured));
}

export async function getProductBySlug(slug) {
  return (await listProducts()).find((p) => p.slug === slug) || null;
}

async function uniqueSlug(name) {
  const base = slugify(name) || "product";
  const taken = new Set((await listProducts()).map((p) => p.slug));
  let slug = base;
  let i = 2;
  while (taken.has(slug)) slug = `${base}-${i++}`;
  return slug;
}

export async function addProduct(data) {
  const product = {
    id: randomUUID(),
    slug: await uniqueSlug(data.name),
    name: data.name,
    description: data.description,
    price: data.price,
    category: data.category,
    image: data.image || "",
    inStock: data.inStock,
    featured: data.featured,
  };
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    await db`insert into products (id, slug, name, description, price, category, image, in_stock, featured)
      values (${product.id}, ${product.slug}, ${product.name}, ${product.description}, ${product.price}, ${product.category}, ${product.image || null}, ${product.inStock}, ${product.featured})`;
  } else {
    const all = await readSeed();
    all.unshift(product);
    await fs.writeFile(FILE, JSON.stringify(all, null, 2));
  }
  return product;
}

export async function updateProduct(id, patch) {
  if (useDb()) {
    await ensureDb();
    const db = await sql();
    if ("inStock" in patch) await db`update products set in_stock = ${patch.inStock} where id = ${id}`;
    if ("featured" in patch) await db`update products set featured = ${patch.featured} where id = ${id}`;
    return;
  }
  const all = await readSeed();
  const i = all.findIndex((p) => p.id === id);
  if (i >= 0) all[i] = { ...all[i], ...patch };
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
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
