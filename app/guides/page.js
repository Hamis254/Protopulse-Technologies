import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { GUIDES } from "@/lib/guides";

export const metadata = {
  title: "Electronics Guides: Soldering, Project Writing, Prototyping & Arduino vs ESP32",
  description: "Practical electronics guides for students and makers: soldering techniques, how to write a good project, prototyping from breadboard to PCB, and Arduino vs ESP32.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageIntro title="Electronics guides for students and makers">
        <p>Plain-language guides on soldering, writing a good project, prototyping and choosing between Arduino and ESP32.</p>
      </PageIntro>
      <div className="container max-w-3xl py-12">
        <ul className="divide-y border-y">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="block py-6 hover:bg-secondary/60">
                <h2 className="text-xl font-semibold">{g.title}</h2>
                <p className="mt-2 text-muted-foreground">{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
