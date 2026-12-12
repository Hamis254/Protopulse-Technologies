import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { TraceBackdrop } from "@/components/trace-backdrop";
import { ProductGrid } from "@/components/product-card";
import { Faq } from "@/components/faq";
import { listProducts } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { Phone } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: "ProtoPulse Technologies | Arduino, ESP32 Components, Project Ideas & Electronics Academy Kenya" },
  description: "ProtoPulse Technologies: where impossibles are made possible. The Home of Innovations. Arduino and ESP32 components, custom prototypes, an online electronics academy, and PayMe, the point of sale app for Kenyan small businesses.",
  alternates: { canonical: "/" },
};

const FAQS = [
  ["Where can I buy Arduino and ESP32 boards in Kenya?", "ProtoPulse Technologies sells Arduino Uno, Nano and Mega boards, ESP32 and ESP8266 modules, MOSFETs, sensors and other components. Prices are on each product page and you can order through WhatsApp."],
  ["Do you build final year projects for students?", "ProtoPulse guides students from idea to working prototype, and has delivered over 100 prototypes and installations. Message us on WhatsApp with your project idea."],
  ["Can I learn Arduino programming and ESP32 online?", "Yes. ProtoPulse Technologies Academy is a 12-module online course that starts from zero and covers Arduino, ESP32, PCB design and electronics repair."],
  ["What are PayMe and TatuDesk?", "PayMe is a point of sale and business management app for Kenyan small businesses. TatuDesk is a school management system for Kenyan schools. Both are built by ProtoPulse Technologies."],
];

export default async function Home() {
  const all = await listProducts();
  const featured = (all.filter((p) => p.featured).length >= 4 ? all.filter((p) => p.featured) : all).slice(0, 4);
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <TraceBackdrop />
        <div className="container relative py-14 sm:py-20 md:py-28">
          <div className="mb-6 max-w-3xl border-l-4 border-accent pl-5">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent sm:text-base">ProtoPulse Technologies</p>
            <p className="mt-1 font-display text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">Where impossibles are made possible.</p>
            <p className="mt-2 text-base text-primary-foreground/80 sm:text-lg">The Home of Innovations</p>
          </div>
          <h1 className="max-w-3xl text-[2rem] font-bold leading-tight sm:text-5xl md:text-6xl">
            Electronics engineering, embedded systems and prototyping in Kenya
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
            ProtoPulse Technologies builds IoT devices and custom prototypes, sells Arduino, ESP32 and electronic components, trains engineers online, and develops software for Kenyan businesses and schools.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg" className="w-full sm:w-auto"><Link href="/shop">Shop Arduino, ESP32 and components</Link></Button>
            <Button asChild variant="onDark" size="lg" className="w-full sm:w-auto"><Link href="/academy">Join the Academy</Link></Button>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            {[["100+", "prototypes and installations delivered"], ["50+", "engineering students trained"], ["12", "module online academy"]].map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <dt className="font-display text-2xl font-bold text-accent">{n}</dt>
                <dd className="text-primary-foreground/80">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container py-10 md:py-16">
        <h2 className="text-2xl font-semibold md:text-3xl">What ProtoPulse does</h2>
        <div className="mt-8 grid border-t md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Components shop", "Arduino, ESP32, MOSFETs, sensors, resistors and tools, available to order on WhatsApp.", "/shop", "Browse the shop"],
            ["Projects and builds", "Student project ideas, delivered prototypes and custom builds with schematics and code.", "/projects", "See project ideas"],
            ["ProtoPulse Academy", "Learn electronics, Arduino programming, ESP32, soldering and phone repair online.", "/academy", "View the syllabus"],
            ["Software products", "PayMe for small business sales and stock. TatuDesk for school management.", "/payme", "Explore PayMe"],
          ].map(([t, d, href, cta]) => (
            <div key={t} className="border-b py-6 pr-6 md:border-r md:last:border-r-0 md:px-6 md:first:pl-0">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              <Link href={href} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">{cta}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-10 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Arduino, ESP32 and component prices</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">Popular boards and parts for students and makers. Tap order and we reply on WhatsApp.</p>
          </div>
          <Link href="/shop" className="hidden text-sm font-medium underline underline-offset-4 sm:block">See all components</Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="mt-12 bg-secondary">
        <div className="container grid gap-8 py-10 md:grid-cols-2 md:py-16">
          <div className="border bg-card p-8">
            <h2 className="text-2xl font-semibold">PayMe: POS and business management</h2>
            <p className="mt-3 text-muted-foreground">Record sales, track stock, manage credit and hire purchase, log expenses and download verified statements. Built for Kenyan small businesses.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button asChild><Link href="/payme">About PayMe</Link></Button>
              <Button variant="outline" asChild><Link href="/get-payme.html">Download for Android</Link></Button>
            </div>
          </div>
          <div className="border bg-card p-8">
            <h2 className="text-2xl font-semibold">TatuDesk: school management system</h2>
            <p className="mt-3 text-muted-foreground">One platform for admissions, academics, exams, attendance, fees and communication, designed for Kenyan secondary schools.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button asChild><Link href="/tatudesk">About TatuDesk</Link></Button>
              <Button variant="outline" disabled aria-disabled="true">Get this software</Button>
              <span className="text-sm font-medium text-muted-foreground">Coming soon</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold md:text-3xl">Electronics project ideas for students</h2>
          <Link href="/projects" className="hidden text-sm font-medium underline underline-offset-4 sm:block">All project ideas</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group border bg-card p-5 hover:border-primary">
              <p className="text-xs font-medium text-muted-foreground">{p.level}{p.delivered ? " (delivered by ProtoPulse)" : ""}</p>
              <h3 className="mt-2 text-lg font-semibold group-hover:underline underline-offset-4">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container py-10 md:py-16">
        <h2 className="text-2xl font-semibold md:text-3xl">Guides for students and makers</h2>
        <ul className="mt-6 divide-y border-y">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="block py-4 hover:bg-secondary/60">
                <span className="font-medium">{g.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={FAQS} />

      <section className="container">
        <div className="bg-primary px-5 py-10 text-primary-foreground sm:px-8 md:px-12">
          <h2 className="max-w-2xl text-2xl font-semibold md:text-3xl">Need a project built, a component sourced or a place in the Academy?</h2>
          <p className="mt-3 max-w-xl text-primary-foreground/80">Tell us what you are building, or schedule a technical call on 0746 478 955 if you have an issue.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I need help with a project." >Message us on WhatsApp</WhatsAppButton>
            <Button asChild variant="onDark" size="lg" className="w-full sm:w-auto"><a href={`mailto:${SITE.email}`}>Email us</a></Button>
            <Button asChild variant="gold" size="lg" className="w-full sm:w-auto"><a href={`tel:${SITE.phone}`}><Phone className="h-5 w-5" aria-hidden="true" />Schedule a technical call</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}
