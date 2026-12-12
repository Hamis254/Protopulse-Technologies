import { PageIntro } from "@/components/page-intro";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Terms of Service | PayMe",
  description: "The terms for using the PayMe point of sale and business management app.",
  alternates: { canonical: "/terms" },
};

// DRAFT: review before relying on it. Operator and contact details come from lib/site.js.
export default function TermsPage() {
  return (
    <>
      <PageIntro title="Terms of Service">
        <p>PayMe is operated by {SITE.name}. Effective 11 December 2026.</p>
      </PageIntro>
      <div className="container max-w-3xl py-12 leading-relaxed">
        <h2 className="mt-2 text-xl font-semibold">1. Using PayMe</h2>
        <p className="mt-2 text-muted-foreground">PayMe helps small shops record sales, stock, credit and payments. You must provide accurate information and keep your login details private. You are responsible for the activity on your account and for the records your staff enter.</p>

        <h2 className="mt-8 text-xl font-semibold">2. Your business records</h2>
        <p className="mt-2 text-muted-foreground">The sales, stock and money records you enter belong to you. PayMe helps you keep them, but you are responsible for checking them and for your own tax and legal obligations.</p>

        <h2 className="mt-8 text-xl font-semibold">3. Payments and tokens</h2>
        <p className="mt-2 text-muted-foreground">Some features use tokens that you buy through PayMe. Tokens are added to your account once the payment is confirmed. Tokens are non-refundable except where we say otherwise in writing or the law requires it. M-Pesa charges are set by Safaricom.</p>

        <h2 className="mt-8 text-xl font-semibold">4. Acceptable use</h2>
        <p className="mt-2 text-muted-foreground">Do not use PayMe to commit fraud, to send false payment records, to break or probe the service, or to break any law.</p>

        <h2 className="mt-8 text-xl font-semibold">5. Availability</h2>
        <p className="mt-2 text-muted-foreground">We work to keep PayMe available, but it may be interrupted for maintenance, updates or problems outside our control. We may suspend an account that breaks these terms.</p>

        <h2 className="mt-8 text-xl font-semibold">6. App updates</h2>
        <p className="mt-2 text-muted-foreground">PayMe may be installed outside the Google Play Store. Only install updates downloaded from PayMe itself. We may update or withdraw app versions.</p>

        <h2 className="mt-8 text-xl font-semibold">7. Liability</h2>
        <p className="mt-2 text-muted-foreground">PayMe is provided as is. To the extent the law allows, we are not liable for indirect or consequential losses, including lost profit, and our total liability is limited to the fees you paid us in the 12 months before the claim.</p>

        <h2 className="mt-8 text-xl font-semibold">8. Ending use</h2>
        <p className="mt-2 text-muted-foreground">You can stop using PayMe at any time. We may end access for breach of these terms.</p>

        <h2 className="mt-8 text-xl font-semibold">9. Governing law</h2>
        <p className="mt-2 text-muted-foreground">These terms are governed by the laws of Kenya. Courts in Kenya have jurisdiction.</p>

        <h2 className="mt-8 text-xl font-semibold">10. Changes</h2>
        <p className="mt-2 text-muted-foreground">We may update these terms. Continued use after an update means you accept the new terms.</p>

        <p className="mt-10 text-sm text-muted-foreground">Questions about these terms: <a className="underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </div>
    </>
  );
}
