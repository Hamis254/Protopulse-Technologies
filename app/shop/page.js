import { PageIntro } from "@/components/page-intro";
import { ShopView } from "@/components/shop-view";
import { Faq } from "@/components/faq";
import { listProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Arduino, ESP32 & Electronic Components in Kenya | Prices",
  description: "Buy Arduino Uno, Nano, Mega, ESP32, ESP8266, MOSFETs, sensors, resistors and soldering tools in Kenya. See prices in KES and order on WhatsApp.",
  alternates: { canonical: "/shop" },
};

const FAQS = [
  ["How do I order Arduino or ESP32 boards?", "Tap Order via WhatsApp on any product. A message with the product name and price opens in WhatsApp and we confirm availability and delivery."],
  ["What is the price of Arduino and ESP32 in Kenya?", "Prices in Kenya shillings (KES) are listed on every product card and are updated regularly. Message us for student or bulk pricing."],
  ["Can you source a component that is not listed?", "Yes. Tell us the part number or what you are building and we will source it."],
];

export default async function ShopPage({ searchParams }) {
  const { q } = await searchParams;
  let products = await listProducts();
  if (q) {
    const needle = q.toLowerCase();
    products = products.filter((p) => `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(needle));
  }
  return (
    <>
      <PageIntro title={q ? `Search results for “${q}”` : "Arduino, ESP32 & electronic components in Kenya"}>
        <p>Boards, MOSFETs, sensors, resistors and tools for students, makers and technicians. Prices are in KES. Order through WhatsApp and we confirm stock and delivery.</p>
      </PageIntro>
      <ShopView products={products} query={q} />
      {!q && <Faq items={FAQS} />}
    </>
  );
}
