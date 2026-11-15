import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, PlayCircle } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VideoEmbed } from "@/components/video-embed";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getCourseBySlug } from "@/lib/courses-store";
import { SITE } from "@/lib/site";
import { formatKES } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = await getCourseBySlug(slug, { onlyPublished: true });
  if (!c) return {};
  return {
    title: `${c.title} Online Course in Kenya`,
    description: `${c.summary} ${c.level} level, ${c.duration || "self-paced"}. ProtoPulse Technologies Academy.`.slice(0, 160),
    alternates: { canonical: `/academy/courses/${c.slug}` },
    openGraph: c.image ? { images: [c.image] } : undefined,
  };
}

export default async function CoursePage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const course = await getCourseBySlug(slug, { onlyPublished: true });
  if (!course) notFound();

  const lessons = course.lessons;
  const preview = lessons.filter((l) => l.isPreview && l.videoUrl);
  const selected = lessons.find((l) => l.id === sp?.lesson && l.isPreview) || preview[0] || lessons.find((l) => l.isPreview) || null;
  const price = formatKES(course.price);
  const enrollMessage = `Hello ProtoPulse, I would like to enroll in the course: ${course.title}. Please share the details.`;

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.title,
        description: course.summary,
        provider: { "@type": "Organization", name: SITE.name, sameAs: SITE.url },
        educationalLevel: course.level,
        inLanguage: "en",
        url: `${SITE.url}/academy/courses/${course.slug}`,
        ...(course.image ? { image: course.image } : {}),
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
        ...(course.price ? { offers: { "@type": "Offer", priceCurrency: "KES", price: course.price, category: "Paid" } } : {}),
      }} />
      <PageIntro title={course.title}>
        <p>{course.summary}</p>
      </PageIntro>

      <div className="container py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link href="/academy" className="hover:underline">Academy</Link> / {course.title}
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            {selected ? (
              <>
                <VideoEmbed url={selected.videoUrl} title={selected.title} />
                <h2 className="mt-4 text-xl font-semibold">{selected.title}</h2>
                {selected.summary && <p className="mt-2 max-w-prose text-muted-foreground">{selected.summary}</p>}
              </>
            ) : (
              <VideoEmbed url="" title={course.title} />
            )}

            <h2 className="mt-12 text-2xl font-semibold">What you will learn</h2>
            <ol className="mt-4 divide-y border-y">
              {lessons.map((l, i) => {
                const open = l.isPreview;
                return (
                  <li key={l.id} className="flex items-start gap-3 py-3">
                    <span className="mt-0.5 w-6 shrink-0 text-sm text-muted-foreground">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      {open && l.videoUrl ? (
                        <Link href={`/academy/courses/${course.slug}?lesson=${l.id}`} className="font-medium underline-offset-4 hover:underline">{l.title}</Link>
                      ) : (
                        <p className="font-medium">{l.title}</p>
                      )}
                      {l.summary && <p className="mt-1 text-sm text-muted-foreground">{l.summary}</p>}
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                      {l.duration && <span>{l.duration}</span>}
                      {open ? <Badge variant="gold"><PlayCircle className="mr-1 h-3 w-3" aria-hidden="true" />Free preview</Badge> : <Lock className="h-4 w-4" aria-label="Enrolled students only" />}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <aside className="h-fit border bg-card p-6 lg:sticky lg:top-24">
            <p className="font-mono text-2xl font-semibold">{price || "Price on request"}</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Level</dt><dd>{course.level}</dd></div>
              {course.duration && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Duration</dt><dd>{course.duration}</dd></div>}
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Lessons</dt><dd>{lessons.length}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Delivery</dt><dd>Online, self-paced</dd></div>
            </dl>
            <WhatsAppButton size="lg" className="mt-6 w-full" message={enrollMessage}>Enroll on WhatsApp</WhatsAppButton>
            <Button asChild variant="outline" size="lg" className="mt-3 w-full">
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Enroll: " + course.title)}`}>Email to enroll</a>
            </Button>
          </aside>
        </div>
      </div>
    </>
  );
}
