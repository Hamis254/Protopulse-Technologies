import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton({ message, children = "Order via WhatsApp", variant = "whatsapp", size = "default", className, "aria-label": ariaLabel }) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
        <WhatsAppIcon className="h-5 w-5" />
        {children}
      </a>
    </Button>
  );
}
