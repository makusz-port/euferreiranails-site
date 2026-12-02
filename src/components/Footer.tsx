import { Instagram, MessageCircle } from "lucide-react";
import { Crown, Sparkle } from "./Motifs";
import { defaultBookingLink, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative">
      {/* ——— Climax CTA: full-bleed pink ——— */}
      <section className="relative overflow-hidden bg-pink text-[#1a0a12]">
        <Sparkle className="absolute left-[8%] top-12 h-5 w-5 text-[#1a0a12]/25" />
        <Sparkle className="absolute bottom-14 right-[10%] h-4 w-4 text-white/40" />
        <Crown className="absolute right-[16%] top-10 h-6 w-10 rotate-6 text-[#1a0a12]/30" />

        <div className="relative mx-auto max-w-[1440px] px-5 py-20 text-center sm:px-8 md:py-28 lg:px-20">
          <div data-reveal className="flex justify-center">
            <Crown className="h-9 w-14 text-[#1a0a12]" />
          </div>

          <h2
            data-reveal
            data-delay="0.06"
            className="mx-auto mt-7 max-w-4xl font-display text-[2.7rem] font-medium leading-[1.04] sm:text-6xl lg:text-[4.6rem]"
          >
            Seu momento de beleza <span className="italic">começa nas suas mãos</span>
          </h2>

          <p
            data-reveal
            data-delay="0.12"
            className="mx-auto mt-6 max-w-md text-base font-medium leading-relaxed text-[#1a0a12]/75"
          >
            Escolha o serviço, chama no WhatsApp e garanta seu horário.
            Atendimento em {site.city.replace(" · ", "/")} com hora marcada.
          </p>

          <div data-reveal data-delay="0.18" className="mt-10">
            <a
              href={defaultBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] items-center gap-2.5 rounded-full bg-ink px-9 text-base font-semibold text-paper shadow-[0_18px_44px_rgba(10,10,11,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_54px_rgba(10,10,11,0.45)]"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ——— Footer proper ——— */}
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-12 sm:px-8 sm:pb-12 lg:px-20">
        <div className="flex flex-col items-center gap-7 sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <span className="font-display text-[1.7rem] font-semibold leading-none chrome-text">
              {site.monogram}
            </span>
            <div className="text-sm leading-tight">
              <p className="font-semibold text-paper">{site.name}</p>
              <p className="text-fog">
                {site.role} · {site.city}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 px-4 text-sm text-paper/85 transition-colors duration-300 hover:border-pink/60 hover:text-pink"
            >
              <Instagram className="h-4 w-4" />
              {site.instagramHandle}
            </a>
            <a
              href={defaultBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 px-4 text-sm text-paper/85 transition-colors duration-300 hover:border-pink/60 hover:text-pink"
            >
              <MessageCircle className="h-4 w-4" />
              {site.whatsappDisplay}
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-fog/70 sm:text-left">
          © {new Date().getFullYear()} {site.name} — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
