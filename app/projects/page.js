import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { PROJECTS } from "@/lib/projects";

export const metadata = {
  title: "Electronics Project Ideas for Students (Arduino, ESP32 & IoT)",
  description: "Final year and diploma electronics project ideas using Arduino, ESP32 and ESP8266, with components lists and builds delivered by ProtoPulse Technologies.",
  alternates: { canonical: "/projects" },
};

function ProjectList({ items }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="group flex flex-col border bg-card p-5 hover:border-primary">
          <Badge variant={p.level === "Advanced" ? "gold" : "secondary"} className="w-fit">{p.level}</Badge>
          <h3 className="mt-3 text-lg font-semibold group-hover:underline underline-offset-4">{p.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
        </Link>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Electronics project ideas for students">
        <p>Project ideas for diploma and degree students, from beginner Arduino builds to advanced ESP32 IoT systems. Every idea lists the components you need, and ProtoPulse can guide you from idea to a working prototype.</p>
      </PageIntro>
      <div className="container space-y-14 py-12">
        <section>
          <h2 className="text-2xl font-semibold">Projects delivered by ProtoPulse</h2>
          <p className="mb-6 mt-2 max-w-2xl text-muted-foreground">Real builds with schematics, bill of materials and tested firmware.</p>
          <ProjectList items={PROJECTS.filter((p) => p.delivered)} />
        </section>
        <section>
          <h2 className="text-2xl font-semibold">More project ideas</h2>
          <p className="mb-6 mt-2 max-w-2xl text-muted-foreground">Good starting points for your own final year project. We can help you scope, build and document any of them.</p>
          <ProjectList items={PROJECTS.filter((p) => !p.delivered)} />
        </section>
        <section className="border bg-secondary p-8">
          <h2 className="text-xl font-semibold">Have your own project idea?</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">Tell us what you want to build and we will help you plan it, source the parts and get it working.</p>
          <WhatsAppButton className="mt-5" message="Hello ProtoPulse, I have a project idea and need help.">Discuss your project</WhatsAppButton>
        </section>
      </div>
    </>
  );
}
