import { Instagram, MessageCircle } from "lucide-react";
import { Crown, Sparkle } from "./Motifs";
import { defaultBookingLink, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <Sparkle className="absolute left-[10%] top-16 h-4 w-4 text-pink/50" />
      <Sparkle className="absolute right-[14%] top-28 h-3 w-3 text-chrome/50" />

      <div className="mx-auto max-w-6xl px-5 pb-14 pt-20 text-center sm:px-8 md:pt-28">
        <div data-reveal className="flex justify-center">
          <Crown className="h-9 w-14 text-pink" />
        </div>

        <h2
          data-reveal
          data-delay="0.06"
          className="mx-auto mt-6 max-w-2xl font-display text-4xl font-medium leading-tight text-paper sm:text-6xl"
        >
          Suas mãos merecem esse <span className="italic text-pink">momento</span>
        </h2>

        <p data-reveal data-delay="0.12" className="mx-auto mt-5 max-w-md text-base leading-relaxed text-fog">
          Escolha o serviço, chama no WhatsApp e garanta seu horário. Atendimento
          em {site.city.replace(" · ", "/")} com hora marcada.
        </p>

        <div data-reveal data-delay="0.18" className="mt-9">
          <a
            href={defaultBookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-pink px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-pink-deep hover:shadow-[0_12px_40px_rgba(255,77,141,0.4)]"
          >
            <MessageCircle className="h-5 w-5" />
            Agendar pelo WhatsApp
          </a>
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 border-t border-white/8 pt-10 sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl font-semibold chrome-text">{site.monogram}</span>
            <div className="text-sm leading-tight">
              <p className="font-semibold text-paper">{site.name}</p>
              <p className="text-fog">
                {site.role} · {site.city}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-paper/85 transition-colors duration-300 hover:border-pink/60 hover:text-pink"
            >
              <Instagram className="h-4 w-4" />
              {site.instagramHandle}
            </a>
            <a
              href={defaultBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-paper/85 transition-colors duration-300 hover:border-pink/60 hover:text-pink"
            >
              <MessageCircle className="h-4 w-4" />
              {site.whatsappDisplay}
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs text-fog/70">
          © {new Date().getFullYear()} {site.name} — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
