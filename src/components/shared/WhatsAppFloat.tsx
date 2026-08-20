import { MessageCircle } from "lucide-react";
import { company } from "@/data/company";

export function WhatsAppFloat() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar com a ${company.name} pelo WhatsApp`}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-ruby text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-colors hover:bg-ruby-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby-light sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
