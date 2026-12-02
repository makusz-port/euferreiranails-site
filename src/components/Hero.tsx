import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { Crown, Sparkle, SparkleSmall } from "./Motifs";
import { defaultBookingLink, heroImage, site } from "@/data/site";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      {/* rotating sparkle — her promo-art signature, the one moving ornament */}
      <Sparkle
        data-hero-sparkle
        className="spin-slow absolute right-[10%] top-24 z-20 h-5 w-5 text-pink md:right-[16%] md:top-32 md:h-7 md:w-7"
      />
      <SparkleSmall
        data-hero-sparkle
        className="absolute left-[6%] top-[46%] z-20 hidden h-3 w-3 text-chrome/70 md:block"
      />

      {/* vertical side text — desktop only */}
      <span
        aria-hidden="true"
        className="v-text absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rotate-180 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-fog lg:block"
      >
        Niterói — Rio de Janeiro
      </span>
      <span
        aria-hidden="true"
        className="v-text absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-fog lg:block"
      >
        {site.role} — desde o primeiro brilho
      </span>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-20">
        {/* ——— Magazine cover: giant name, portrait overlapping ——— */}
        <div className="relative pt-8 md:pt-12">
          <h1 className="relative z-0 text-center font-display font-medium uppercase leading-[0.82] tracking-[0.01em] text-paper">
            <span className="block overflow-hidden">
              <span data-hero-line className="block text-[16.5vw] lg:text-[11.5vw]">
                Andressa
              </span>
            </span>
            <span className="block overflow-hidden pb-3">
              <span
                data-hero-line
                className="block text-[16.5vw] normal-case italic leading-[0.9] text-blush lg:text-[11.5vw]"
              >
                Ferreira
              </span>
            </span>
          </h1>

          {/* portrait — tall arch, pulled up over the name */}
          <div className="relative z-10 mx-auto -mt-[4.5vw] w-[74%] max-w-[340px] sm:w-[54%] md:-mt-[6.5vw] md:max-w-[400px] lg:-mt-[5.2vw]">
            <div className="aura absolute inset-0 scale-125" aria-hidden="true" />
            <Crown
              data-hero-fade
              className="absolute -top-11 left-1/2 z-20 hidden h-9 w-14 -translate-x-1/2 text-pink md:block"
            />
            <div
              data-hero-portrait
              className="frame-chrome relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px]"
            >
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                sizes="(max-width: 768px) 74vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-ink/10" aria-hidden="true" />
            </div>
            <div
              data-hero-fade
              className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/10 bg-plum/95 py-2.5 pl-4 pr-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)]"
            >
              <span className="font-display text-xl font-semibold leading-none chrome-text">
                {site.monogram}
              </span>
              <span className="h-4 w-px bg-white/15" aria-hidden="true" />
              <span className="text-[0.8rem] text-paper/85">Francesinha · 3D · Pedrarias</span>
            </div>
          </div>
        </div>

        {/* ——— Tagline + actions ——— */}
        <div className="relative z-10 mx-auto max-w-3xl pb-20 pt-16 text-center md:pb-28 md:pt-20">
          <p
            data-hero-fade
            className="font-display text-[2rem] italic leading-[1.12] text-paper sm:text-5xl md:text-[3.4rem]"
          >
            “{site.tagline}.”
          </p>

          <p
            data-hero-fade
            className="mx-auto mt-6 max-w-md text-[0.95rem] leading-relaxed text-fog"
          >
            Alongamento em acrílico e gel, francesinha desenhada à mão e nail art
            exclusiva — acabamento de salão premium, um atendimento por vez.
          </p>

          <div
            data-hero-fade
            className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
          >
            <a
              href={defaultBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-pink px-8 text-base font-semibold text-[#1a0a12] transition-all duration-300 hover:bg-pink-deep hover:text-white hover:shadow-[0_12px_40px_rgba(255,77,141,0.4)] sm:w-auto"
            >
              Agendar horário
            </a>
            <a
              href="#servicos"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 text-base font-medium text-paper transition-colors duration-300 hover:border-pink/60 hover:text-pink sm:w-auto"
            >
              Ver serviços
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <p
            data-hero-fade
            className="mt-8 flex items-center justify-center gap-2 text-sm text-fog"
          >
            <MapPin className="h-4 w-4 shrink-0 text-pink" />
            Atendimento em Niterói/RJ · {site.followers} seguidoras no Instagram
          </p>
        </div>
      </div>
    </section>
  );
}
