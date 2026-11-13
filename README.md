# ProtoPulse Technologies website

Next.js (App Router, JavaScript) + Tailwind + shadcn/ui.

## Run it
```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and SESSION_SECRET
npm run dev                  # http://localhost:3000
```

## Admin
Go to `/admin` and log in with `ADMIN_PASSWORD`. Add, delete, feature and mark products in or out of stock.

## Where to edit things
- Products: `/admin` (seed data in `data/products.json` has sample prices, replace with yours)
- WhatsApp number, email, subdomain links, categories: `lib/site.js` (or env vars)
- Project ideas: `lib/projects.js`
- Guides (blog): `lib/guides.js`
- Academy syllabus: `lib/academy.js`

## Storage
- No `DATABASE_URL`: products are saved to `data/products.json` (works locally and on a VPS).
- With `DATABASE_URL` (Neon Postgres): the table is created and seeded automatically. Required on Vercel, because its filesystem is read-only.

## Deploy
Vercel: import the repo, add the env vars from `.env.example`, add `protopulsetechnologies.co.ke` as a domain and point DNS from Truehost to Vercel. The `payme.` and `tatudesk.` subdomains get their own CNAME records.

## SEO checklist after launch
1. Add the site in Google Search Console and submit `/sitemap.xml`.
2. Create a Google Business Profile for ProtoPulse Technologies (Nairobi).
3. Add real product photos (image link field in admin).
4. Keep adding guides and projects, that is what ranks for student searches.

