import { MessageCircle } from "lucide-react";
import { defaultBookingLink } from "@/data/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={defaultBookingLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar horário pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={0} />
      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-coal px-3.5 py-1.5 text-sm font-medium text-paper shadow-lg md:block">
        Agendar horário
      </span>
    </a>
  );
}
