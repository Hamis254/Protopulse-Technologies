import Link from "next/link";
import { Phone } from "lucide-react";
import { CATEGORIES, SITE, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary pb-20 text-primary-foreground md:pb-0">
      <div className="container">
        <div className="flex flex-col gap-4 border-b border-primary-foreground/15 pb-8 pt-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold">Having a technical issue?</p>
            <p className="text-sm text-primary-foreground/80">Schedule a technical call and we will help you sort it out.</p>
          </div>
          <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
            <a href={`tel:${SITE.phone}`}><Phone className="h-5 w-5" aria-hidden="true" />Call {SITE.phoneDisplay}</a>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-8 pb-14 pt-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-xl font-bold">{SITE.name}</p>
            <p className="mt-1 text-sm text-primary-foreground/70">{SITE.tagline}</p>
            <p className="mt-4 text-sm text-primary-foreground/80">
              Electronics engineering, embedded systems, prototyping, training and software from {SITE.location}.
            </p>
          </div>
          <div>
            <p className="mb-3 font-semibold">Shop components</p>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.slug}><Link className="inline-block py-1 hover:underline" href={`/shop/category/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold">Learn and build</p>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link className="inline-block py-1 hover:underline" href="/about">About</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/services">Services</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/contact">Contact</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/privacy">Privacy policy</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/terms">Terms of service</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/academy">ProtoPulse Academy</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/projects">Project ideas</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/guides">Guides</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/payme">PayMe</Link></li>
              <li><Link className="inline-block py-1 hover:underline" href="/tatudesk">TatuDesk school management</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold">Contact</p>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a className="inline-block break-words py-1 hover:underline" href={`tel:${SITE.phone}`}>Call: {SITE.phoneDisplay}</a></li>
              <li><a className="inline-block py-1 hover:underline" href={whatsappLink("Hello ProtoPulse, I have a question.")} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className="inline-block break-words py-1 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
