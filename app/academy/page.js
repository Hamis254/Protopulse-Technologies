import { PageIntro } from "@/components/page-intro";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ACADEMY } from "@/lib/academy";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Arduino Programming, ESP32 & Electronics Repair Course Online | ProtoPulse Academy",
  description: "Learn electronics, Arduino programming, ESP32 IoT, PCB design, soldering and phone, laptop and audio repair online. 12 modules, beginner to expert, enroll any time.",
  alternates: { canonical: "/academy" },
};

export default function AcademyPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: "Electronics, Embedded Systems & Professional Repair Engineering",
        description: "A 12-module online course covering electronics, Arduino, ESP32, PCB design, soldering and board-level repair of phones, laptops and audio systems.",
        provider: { "@type": "Organization", name: SITE.name, sameAs: SITE.url },
        educationalLevel: "Beginner to Expert",
        inLanguage: "en",
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "P42W" },
      }} />
      <PageIntro title="Learn Arduino programming, ESP32 and electronics repair online">
        <p>ProtoPulse Technologies Academy takes a complete beginner to a professional technician: design and program Arduino and ESP32 systems, build IoT devices, design PCBs, solder SMD and BGA parts, and repair phones, laptops and audio equipment.</p>
      </PageIntro>

      <div className="container py-12">
        <dl className="grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {ACADEMY.facts.map(([k, v]) => (
            <div key={k} className="bg-card p-4">
              <dt className="text-sm font-semibold">{k}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I would like to enroll in the Academy. Please share the details." >Enroll on WhatsApp</WhatsAppButton>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto"><a href={`mailto:${SITE.email}?subject=Academy%20enrollment`}>Email to enroll</a></Button>
        </div>

        <h2 className="mt-16 text-2xl font-semibold md:text-3xl">Course syllabus: 12 modules</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">Every module builds on the previous one and ends with a practical project. You do not move on without hands-on evidence.</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {ACADEMY.modules.map((m) => (
            <li key={m.n} className="border bg-card p-5">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
                <h3 className="text-base font-semibold md:text-lg">Module {m.n}: {m.title}</h3>
                <Badge variant="secondary" className="shrink-0">{m.weeks} weeks</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{m.track}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                {m.topics.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <Faq items={ACADEMY.faqs} />
    </>
  );
}
