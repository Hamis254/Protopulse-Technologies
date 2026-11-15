import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { SITE } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

const description =
  "ProtoPulse Technologies in Nairobi, Kenya: Arduino and ESP32 prices, electronic components, student project ideas, Arduino programming and electronics repair courses, and software like PayMe and TatuDesk school management system.";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "ProtoPulse Technologies | Arduino, ESP32 Components, Project Ideas & Electronics Academy Kenya",
    template: "%s | ProtoPulse Technologies",
  },
  description,
  applicationName: SITE.name,
  keywords: [
    "ProtoPulse Technologies", "Arduino price in Kenya", "ESP32 price in Kenya", "electronic components Kenya",
    "project ideas for students", "Arduino programming course", "ESP32 course", "soldering techniques",
    "prototyping Kenya", "PayMe POS Kenya", "TatuDesk school management system", "school management system Kenya",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_KE",
    url: SITE.url,
    title: "ProtoPulse Technologies: The Home Of Innovations",
    description,
  },
  twitter: { card: "summary_large_image", title: "ProtoPulse Technologies", description },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#0E3B2E" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE.url}/#org`,
              name: SITE.name,
              alternateName: "ProtoPulse",
              slogan: SITE.tagline,
              url: SITE.url,
              email: SITE.email,
              telephone: SITE.phone,
              logo: `${SITE.url}/icon.svg`,
              description: "Electronics R&D, prototyping, embedded systems, an online electronics academy, a components shop and software products in Kenya.",
              areaServed: "KE",
              address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
              contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: SITE.phone, email: SITE.email, areaServed: "KE", availableLanguage: ["en", "sw"] }],
              knowsAbout: ["Electronics engineering", "Embedded systems", "Arduino", "ESP32", "PCB design", "Electronics repair", "Software development"],
              sameAs: [SITE.payme, SITE.tatudesk],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE.url}/#website`,
              url: SITE.url,
              name: SITE.name,
              alternateName: "ProtoPulse",
              inLanguage: "en-KE",
              publisher: { "@id": `${SITE.url}/#org` },
              potentialAction: { "@type": "SearchAction", target: `${SITE.url}/shop?q={search_term_string}`, "query-input": "required name=search_term_string" },
            },
          ],
        }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
