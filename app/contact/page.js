import { Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Contact ProtoPulse Technologies | Nairobi, Kenya",
  description: "Call, WhatsApp or email ProtoPulse Technologies for electronics projects, components, Academy enrollment and technical support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact ProtoPulse Technologies",
        url: `${SITE.url}/contact`,
        about: { "@id": `${SITE.url}/#org` },
      }} />
      <PageIntro title="Contact ProtoPulse Technologies">
        <p>The fastest way to reach us is WhatsApp. You can also call or email, and we will reply as soon as we can.</p>
      </PageIntro>
      <div className="container max-w-3xl py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border bg-card p-6">
            <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-semibold">Call</h2>
            <a className="mt-1 inline-block py-1 text-lg underline-offset-4 hover:underline" href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
          </div>
          <div className="border bg-card p-6">
            <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-semibold">Email</h2>
            <a className="mt-1 inline-block break-all py-1 underline-offset-4 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className="border bg-card p-6 sm:col-span-2">
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-semibold">Location</h2>
            <p className="mt-1">{SITE.location}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I have a question.">Chat on WhatsApp</WhatsAppButton>
          <Button asChild variant="gold" size="lg" className="w-full sm:w-auto"><a href={`tel:${SITE.phone}`}><Phone className="h-5 w-5" aria-hidden="true" />Schedule a technical call</a></Button>
        </div>
      </div>
    </>
  );
}
