import { MessageCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
  className?: string;
}

/** Primary CTA: opens a WhatsApp chat with a pre-filled German message. */
export function WhatsAppButton({
  label = "Per WhatsApp anfragen",
  message,
  size = "lg",
  variant,
  className,
}: WhatsAppButtonProps) {
  return (
    <Button asChild size={size} variant={variant} className={cn(className)}>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="whatsapp"
      >
        <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}
