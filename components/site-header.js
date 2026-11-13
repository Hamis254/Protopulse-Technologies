import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks } from "@/components/nav-links";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight" aria-label={`${SITE.name} home`}>
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <rect width="28" height="28" rx="5" fill="hsl(42 63% 48%)" />
            <path d="M3 15h6l3-8 4 14 3-6h6" fill="none" stroke="hsl(163 62% 14%)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>ProtoPulse <span className="hidden font-medium text-primary-foreground/70 sm:inline">Technologies</span></span>
        </Link>
        <NavLinks items={NAV} />
        <div className="flex items-center gap-2">
          <WhatsAppButton size="sm" message="Hello ProtoPulse, I have a question." aria-label="Chat on WhatsApp"><span className="hidden sm:inline">WhatsApp</span></WhatsAppButton>
          <MobileNav items={NAV} />
        </div>
      </div>
    </header>
  );
}
