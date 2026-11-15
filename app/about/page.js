import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About ProtoPulse Technologies | Electronics Engineering Company in Nairobi, Kenya",
  description: "ProtoPulse Technologies is a Kenyan electronics R&D, prototyping and software company with an online electronics academy, a components shop, and products like PayMe and TatuDesk.",
  alternates: { canonical: "/about" },
};

const DIVISIONS = [
  ["Engineering and prototyping", "Custom electronics, IoT devices and embedded systems built on Arduino, ESP32 and ESP8266, from schematic to working prototype and installation.", "/services"],
  ["Components shop", "Arduino, ESP32, MOSFETs, sensors, resistors and tools, tested and available to order on WhatsApp.", "/shop"],
  ["ProtoPulse Academy", "An online electronics and repair engineering programme, from complete beginner to board-level technician.", "/academy"],
  ["Software products", "PayMe for small business sales and stock, and TatuDesk for school management, both built for Kenyan users.", "/payme"],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About ProtoPulse Technologies",
        url: `${SITE.url}/about`,
        about: { "@id": `${SITE.url}/#org` },
      }} />
      <PageIntro title="About ProtoPulse Technologies">
        <p>We are an electronics engineering and software company in {SITE.location}. We build things, sell the parts to build them, and teach others how to do it.</p>
      </PageIntro>

      <div className="container max-w-4xl py-12">
        <h2 className="text-2xl font-semibold md:text-3xl">Who we are</h2>
        <div className="mt-4 max-w-prose space-y-4 leading-7">
          <p>ProtoPulse Technologies is a Kenyan electronics research, fabrication and software development business. Our team combines electrical and electronics engineering with full-stack software development and embedded systems work.</p>
          <p>We have delivered over 100 prototypes and installations, trained engineering students, and built software that Kenyan small businesses and schools use every day. Everything we sell or teach comes from work we do ourselves.</p>
        </div>

        <h2 className="mt-14 text-2xl font-semibold md:text-3xl">What we do</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {DIVISIONS.map(([t, d, href]) => (
            <Link key={t} href={href} className="group border bg-card p-6 hover:border-primary">
              <h3 className="text-lg font-semibold underline-offset-4 group-hover:underline">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Link>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-semibold md:text-3xl">How we work</h2>
        <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-7">
          <li>We test every board and component before it leaves the bench.</li>
          <li>We design with the Kenyan market in mind: M-Pesa, WhatsApp, local power conditions and local budgets.</li>
          <li>We document what we build, with schematics and code, so you can maintain and extend it.</li>
          <li>We teach what we practise. The Academy syllabus follows the real work we do.</li>
        </ul>

        <div className="mt-14 bg-primary px-6 py-10 text-primary-foreground">
          <h2 className="text-2xl font-semibold">Let us work on something together</h2>
          <p className="mt-2 max-w-xl text-primary-foreground/80">Tell us about your project, a part you need, or the course you want to take.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I would like to talk about a project.">Message us on WhatsApp</WhatsAppButton>
            <Button asChild variant="onDark" size="lg" className="w-full sm:w-auto"><Link href="/contact">Contact us</Link></Button>
          </div>
        </div>
      </div>
    </>
  );
}
