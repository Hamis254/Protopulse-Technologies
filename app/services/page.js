import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/json-ld";
import { Faq } from "@/components/faq";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Electronics Prototyping, IoT & Embedded Systems Services in Kenya",
  description: "ProtoPulse Technologies designs and builds electronics prototypes, IoT devices, PCBs and embedded systems in Kenya, and develops web and mobile software for businesses and schools.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  ["Electronics prototyping", "From idea to working prototype: circuit design, component selection, breadboard and PCB builds, testing and documentation.", ["Final year and research projects", "Product prototypes", "Custom controllers and automation"]],
  ["IoT and embedded systems", "Connected devices built on ESP32, ESP8266 and Arduino, with dashboards, MQTT, mobile apps and over-the-air updates.", ["Monitoring and control systems", "Smart scoreboards and displays", "Sensor networks"]],
  ["PCB design and fabrication", "Schematic capture and board layout, Gerber files, board ordering, SMD assembly and rework.", ["Single and multi-layer boards", "Custom Arduino-compatible boards", "Assembly and repair"]],
  ["Electronics and device repair", "Board-level diagnosis and repair of phones, laptops, audio equipment and power electronics.", ["Charging and power faults", "Water damage", "Firmware and BIOS"]],
  ["Software development", "Web and mobile applications with Node.js, Flutter and Django backends, including M-Pesa integrations.", ["Business management systems", "School management (TatuDesk)", "Point of sale (PayMe)"]],
  ["Training and mentorship", "Online electronics and repair engineering programme, plus private coaching for students and technicians.", ["ProtoPulse Academy", "Project guidance", "Workshop setup advice"]],
];

const FAQS = [
  ["Can you build my final year project?", "We guide you from idea to working prototype, and we also build projects to a specification. Message us on WhatsApp with your idea and we will tell you what is involved."],
  ["How do I get a quote?", "Describe what you need on WhatsApp or by email. We usually ask a few questions, then send a quote with the scope and timeline."],
  ["Do you work outside Nairobi?", "Yes. Prototyping, software and training can all be delivered remotely, and we arrange delivery of hardware across Kenya."],
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "ProtoPulse Technologies services",
        itemListElement: SERVICES.map(([name, description], i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Service", name, description, provider: { "@id": `${SITE.url}/#org` }, areaServed: "KE" },
        })),
      }} />
      <PageIntro title="Electronics engineering and software services in Kenya">
        <p>Prototypes, IoT devices, PCBs, repair and software, built by engineers who also run an online academy and a components shop.</p>
      </PageIntro>

      <div className="container py-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([title, desc, points]) => (
            <section key={title} className="flex flex-col border bg-card p-6">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I would like a quote for a project.">Request a quote on WhatsApp</WhatsAppButton>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto"><Link href="/projects">See project ideas</Link></Button>
        </div>
      </div>
      <Faq items={FAQS} />
    </>
  );
}
