import { JsonLd } from "@/components/json-ld";

export function Faq({ items, title = "Frequently asked questions" }) {
  return (
    <section className="container py-14" aria-labelledby="faq-title">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }} />
      <h2 id="faq-title" className="text-2xl font-semibold md:text-3xl">{title}</h2>
      <div className="mt-6 max-w-3xl divide-y border-y">
        {items.map(([q, a]) => (
          <details key={q} className="group py-4">
            <summary className="cursor-pointer list-none font-medium marker:hidden">{q}</summary>
            <p className="mt-2 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
