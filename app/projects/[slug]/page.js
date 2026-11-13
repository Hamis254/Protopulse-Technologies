import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { PROJECTS, projectBySlug } from "@/lib/projects";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.title}: Project Idea, Components & Build`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  return (
    <article className="container py-10">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: p.title,
        description: p.summary,
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name },
        mainEntityOfPage: `${SITE.url}/projects/${p.slug}`,
      }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/projects" className="hover:underline">Projects</Link>
      </nav>
      <div className="flex flex-wrap gap-2">
        <Badge>{p.level}</Badge>
        {p.delivered && <Badge variant="gold">Delivered by ProtoPulse</Badge>}
      </div>
      <h1 className="mt-3 max-w-3xl text-3xl font-bold md:text-5xl">{p.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{p.summary}</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="prose-pp lg:col-span-2">
          <h2>About this project</h2>
          <p>{p.description}</p>
          <h2>What it does</h2>
          <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h2>Components needed</h2>
          <ul>{p.components.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>
            You can find these parts in our <Link className="underline underline-offset-4" href="/shop">components shop</Link>. To learn the skills behind this project, see the <Link className="underline underline-offset-4" href="/academy">ProtoPulse Academy</Link> or read our guide on <Link className="underline underline-offset-4" href="/guides/how-to-write-a-good-electronics-project">how to write a good electronics project</Link>.
          </p>
        </div>
        <aside className="h-fit border bg-secondary p-6">
          <h2 className="text-lg font-semibold">Want this built or explained?</h2>
          <p className="mt-2 text-sm text-muted-foreground">We can supply the parts, build the prototype, or guide you through building and documenting it yourself.</p>
          <WhatsAppButton className="mt-5 w-full" message={`Hello ProtoPulse, I am interested in this project: ${p.title}. Can you help?`}>Request this project</WhatsAppButton>
        </aside>
      </div>
    </article>
  );
}
