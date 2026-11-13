import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "TatuDesk: School Management System for Kenyan Schools",
  description: "TatuDesk by ProtoPulse Technologies is a school management system for Kenyan secondary schools: admissions, academics, exams and grading, attendance, fees, hostel and parent communication.",
  alternates: { canonical: "/tatudesk" },
};

const MODULES = [
  ["Admissions and students", "Student records and admissions in one reliable place."],
  ["Academics and exams", "Subjects, terms and exam results with configurable grading scales for each subject."],
  ["Attendance", "Student and staff attendance, including data from biometric devices schools already use."],
  ["Fees and finance", "Fee records that reduce missing cash payments and give parents and the school a clear history."],
  ["Hostel and security", "Hostel management and security tools for boarding schools."],
  ["Communication", "Keep parents and guardians informed so school information reaches home."],
  ["Reports and audit", "Reports and an audit trail so every change to marks and records can be traced."],
];

export default function TatuDeskPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "TatuDesk",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        description: "School management system for Kenyan secondary schools.",
        publisher: { "@type": "Organization", name: SITE.name },
        url: `${SITE.url}/tatudesk`,
      }} />
      <PageIntro title="TatuDesk: a school management system for Kenyan schools">
        <p>TatuDesk is built to be the source of truth for a school: admissions, academics, attendance, fees and more. Marks and money are recorded once, in one system, and can be trusted.</p>
      </PageIntro>
      <div className="container py-12">
        <div className="flex flex-wrap items-center gap-3">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I would like a TatuDesk demo for our school.">Request early access</WhatsAppButton>
          <Button size="lg" variant="default" className="w-full sm:w-auto" disabled aria-disabled="true">Get TatuDesk</Button>
          <span className="text-sm font-medium text-muted-foreground">Coming soon</span>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">TatuDesk is in active development. Schools can request early access and a demo.</p>
        <h2 className="mt-14 text-2xl font-semibold md:text-3xl">What TatuDesk covers</h2>
        <div className="mt-6 grid border-t md:grid-cols-2">
          {MODULES.map(([t, d], i) => (
            <div key={t} className={`border-b py-5 md:pr-8 ${i % 2 ? "md:border-l md:pl-8" : ""}`}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-muted-foreground">TatuDesk is one of two flagship software products from ProtoPulse Technologies, alongside <a className="underline underline-offset-4" href="/payme">PayMe</a>, our point of sale app for small businesses.</p>
      </div>
    </>
  );
}
