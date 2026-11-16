import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/lib/site";

export const metadata = {
  title: { absolute: "About ProtoPulse Technologies" },
  description: SITE.description,
  alternates: { canonical: "/about" },
};

const WORK = [
  ["Components shop", "Arduino, ESP32 and electronic components for projects and repairs.", "/shop"],
  ["Custom prototypes and IoT builds", "Custom electronics prototypes, embedded systems and IoT installations.", "/services"],
  ["ProtoPulse Academy", "An online electronics academy for students and aspiring technicians.", "/academy"],
  ["PayMe", "A point-of-sale and business management product.", "/payme"],
  ["TatuDesk", "A school management software product.", "/tatudesk"],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About ProtoPulse Technologies",
        url: `${SITE.url}/about`,
        mainEntity: { "@id": `${SITE.url}/#org` },
      }} />
      <PageIntro title="About ProtoPulse Technologies">
        <p>ProtoPulse Technologies is a Kenyan electronics and technology company based in Nairobi, founded by Hamisi Mjk.</p>
      </PageIntro>

      <div className="container max-w-4xl py-12">
        <section>
          <h2 className="text-2xl font-semibold md:text-3xl">What we do</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {WORK.map(([t, d, href]) => (
              <Link key={t} href={href} className="group border bg-card p-6 hover:border-primary">
                <h3 className="text-lg font-semibold underline-offset-4 group-hover:underline">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold md:text-3xl">Who we are</h2>
          <p className="mt-4 max-w-prose leading-7">
            ProtoPulse Technologies is led by Hamisi Mjk, an electrical and electronics engineer. We have delivered 100+ prototypes and installations and trained 50+ students.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold md:text-3xl">Contact</h2>
          <ul className="mt-4 space-y-2">
            <li><WhatsAppButton message="Hello ProtoPulse Technologies, I have a question.">WhatsApp</WhatsAppButton></li>
            <li><a className="underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="underline underline-offset-4" href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></li>
            <li>{SITE.location}</li>
          </ul>
        </section>
      </div>
    </>
  );
}
