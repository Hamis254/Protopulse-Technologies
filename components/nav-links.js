"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({ items }) {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(item.href + "/");

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex h-16 items-center px-1 text-sm font-medium transition-colors ${
              active
                ? "text-accent"
                : "text-primary-foreground/80 hover:text-primary-foreground"
            }`}
          >
            {item.label}
            {active && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />}
          </Link>
        );
      })}
    </nav>
  );
}
