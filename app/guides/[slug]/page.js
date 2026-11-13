import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: "article", publishedTime: g.date } };
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();
  return (
    <article className="container max-w-3xl py-10">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: g.title,
        description: g.description,
        datePublished: g.date,
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name },
        mainEntityOfPage: `${SITE.url}/guides/${g.slug}`,
      }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/guides" className="hover:underline">Guides</Link>
      </nav>
      <h1 className="text-3xl font-bold md:text-4xl">{g.title}</h1>
      <div className="prose-pp mt-8">
        {g.blocks.map(([type, content], i) => {
          if (type === "h2") return <h2 key={i}>{content}</h2>;
          if (type === "ul") return <ul key={i}>{content.map((li) => <li key={li}>{li}</li>)}</ul>;
          if (type === "ol") return <ol key={i}>{content.map((li) => <li key={li}>{li}</li>)}</ol>;
          return <p key={i}>{content}</p>;
        })}
      </div>
      <div className="mt-10 border bg-secondary p-6">
        <p className="font-semibold">Need components or help with your project?</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <WhatsAppButton className="w-full sm:w-auto" message={`Hello ProtoPulse, I read your guide "${g.title}" and need help.`}>Message us</WhatsAppButton>
          <Link href="/shop" className="inline-flex h-11 w-full items-center justify-center rounded-full border border-input bg-card px-4 text-sm font-medium hover:bg-secondary sm:h-10 sm:w-auto">Browse components</Link>
        </div>
      </div>
    </article>
  );
}
