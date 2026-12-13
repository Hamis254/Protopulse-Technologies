import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "PayMe: POS and Business Management App for Kenyan Small Businesses",
  description: "PayMe by ProtoPulse Technologies is a point of sale and financial management app for Kenyan SMEs: sales, stock, credit, hire purchase, expenses, M-Pesa payments and verified statements.",
  alternates: { canonical: "/payme" },
  openGraph: { images: [{ url: "/payme-og.png", width: 1200, height: 630, alt: "PayMe logo on a blue background" }] },
};

const FEATURES = [
  ["Sales and daily totals", "Record sales quickly and see daily sales and analytics at a glance."],
  ["Stock management", "Track stock levels, suppliers and low-stock alerts, with FIFO stock deduction."],
  ["Credit and hire purchase", "Manage credit sales, repayments and hire purchase installments in one place."],
  ["Expenses", "Record business expenses so your profit figures are accurate."],
  ["M-Pesa payments", "Request payment from customers through your own till or paybill."],
  ["Staff and branches", "Add attendants with their own logins and run multiple branches under one business."],
  ["Verified statements", "Download statements with a verification code and QR code to show they have not been altered."],
];

export default function PayMePage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "PayMe",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Android",
        description: "Point of sale and financial management app for Kenyan small businesses.",
        publisher: { "@type": "Organization", name: SITE.name },
        url: `${SITE.url}/payme`,
      }} />
      <PageIntro title="PayMe: point of sale and business management for Kenyan small businesses">
        <p>PayMe helps shops and small businesses record sales, manage stock and credit, track expenses and download statements they can trust. Built in Nairobi by ProtoPulse Technologies.</p>
      </PageIntro>
      <div className="container py-12">
        <div className="flex flex-wrap items-center gap-5">
          <img src="/payme-logo.png" alt="PayMe logo" width={96} height={96} className="h-20 w-20 rounded-2xl md:h-24 md:w-24" />
          <div className="flex flex-wrap items-center gap-3">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" message="Hello ProtoPulse, I am interested in PayMe for my business.">Ask about PayMe</WhatsAppButton>
          <Button size="lg" variant="default" className="w-full sm:w-auto" asChild>
            <a href="https://get.protopulsetechnologies.co.ke/download">Download PayMe for Android</a>
          </Button>
          </div>
        </div>
        <h2 className="mt-14 text-2xl font-semibold md:text-3xl">What PayMe does</h2>
        <div className="mt-6 grid border-t md:grid-cols-2">
          {FEATURES.map(([t, d], i) => (
            <div key={t} className={`border-b py-5 md:pr-8 ${i % 2 ? "md:border-l md:pl-8" : ""}`}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-muted-foreground">PayMe is one of two flagship software products from ProtoPulse Technologies, alongside the <a className="underline underline-offset-4" href="/tatudesk">TatuDesk school management system</a>.</p>
        <p className="mt-4 max-w-2xl text-muted-foreground">Full details, install steps and reviews are on the PayMe website: <a className="font-medium text-foreground underline underline-offset-4" href="https://get.protopulsetechnologies.co.ke">payme: stock and sales app for shops in Kenya</a>.</p>
      </div>
    </>
  );
}
