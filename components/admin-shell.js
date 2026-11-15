import Link from "next/link";
import { Button } from "@/components/ui/button";
import { adminUrl } from "@/lib/admin-path";
import { logoutAction } from "@/app/admin/actions";

// Shared top bar for every admin page.
export function AdminShell({ active, title, subtitle, message, children }) {
  const tab = (key, label, href) => (
    <Link
      href={href}
      className={`rounded-full border px-4 py-2 text-sm font-medium ${active === key ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}
    >
      {label}
    </Link>
  );
  return (
    <div className="container py-6 md:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tab("products", "Products and stock", adminUrl())}
          {tab("courses", "Academy courses", adminUrl("/courses"))}
        </div>
        <form action={logoutAction}><Button variant="outline" type="submit">Log out</Button></form>
      </div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {message && <p className="mb-6 border-l-4 border-accent bg-secondary px-4 py-3 text-sm">{message}</p>}
      {children}
    </div>
  );
}

export const selectClass =
  "flex h-11 w-full rounded-md border border-input bg-card px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:text-sm";
