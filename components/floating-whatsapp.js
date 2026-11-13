"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { whatsappLink } from "@/lib/site";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isProductPage =
    pathname.startsWith("/shop/") && !pathname.startsWith("/shop/category/");

  return (
    <a
      href={whatsappLink("Hello ProtoPulse, I have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#06210f] shadow-lg ${
        isProductPage ? "bottom-20 md:bottom-4" : "bottom-4"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
