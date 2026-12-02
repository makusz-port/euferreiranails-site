import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { Crown, Sparkle, SparkleSmall } from "./Motifs";
import { defaultBookingLink, heroImage, site } from "@/data/site";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      {/* scattered sparkles — her promo-art signature */}
      <Sparkle data-hero-sparkle className="absolute left-[8%] top-28 h-4 w-4 text-chrome/70" />
      <SparkleSmall data-hero-sparkle className="absolute right-[12%] top-24 h-3 w-3 text-pink/80" />
      <Sparkle data-hero-sparkle className="absolute bottom-40 left-[4%] hidden h-3 w-3 text-pink/60 md:block" />
      <SparkleSmall data-hero-sparkle className="absolute bottom-64 right-[6%] hidden h-4 w-4 text-chrome/50 lg:block" />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-6 md:pb-24 md:pt-16">
        {/* Copy */}
        <div className="relative z-10 order-2 md:order-1">
          <div data-hero-fade className="mb-6 flex items-center gap-3">
            <Crown className="h-5 w-8 text-pink" />
            <span className="text-sm font-medium tracking-wide text-chrome">
              {site.role} — {site.city}
            </span>
          </div>

          <h1 className="font-display text-[17vw] leading-[0.95] font-medium text-paper sm:text-7xl lg:text-[6.2rem]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">Andressa</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block italic text-pink">Ferreira</span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-md font-display text-xl italic leading-snug text-blush/90 sm:text-2xl"
          >
            “{site.tagline}.”
          </p>

          <p data-hero-fade className="mt-5 max-w-md text-base leading-relaxed text-fog">
            Alongamento em acrílico e gel, francesinha desenhada à mão e nail art
            exclusiva — acabamento de salão premium, feito um atendimento por vez.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={defaultBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-full bg-pink px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:bg-pink-deep hover:shadow-[0_10px_36px_rgba(255,77,141,0.4)]"
            >
              Agendar horário
            </a>
            <a
              href="#servicos"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-base font-medium text-paper transition-colors duration-300 hover:border-pink/60 hover:text-pink"
            >
              Ver serviços
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <p data-hero-fade className="mt-8 flex items-center gap-2 text-sm text-fog">
            <MapPin className="h-4 w-4 text-pink" />
            Atendimento em Niterói/RJ · {site.followers} seguidoras no Instagram
          </p>
        </div>

        {/* Portrait — arched frame, her glam signature shape */}
        <div className="relative order-1 md:order-2">
          <div className="aura absolute inset-0 -z-0 scale-110" aria-hidden="true" />
          <div
            data-hero-portrait
            className="frame-chrome relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-t-[999px] rounded-b-3xl"
          >
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 768px) 88vw, 420px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-ink/10" aria-hidden="true" />
          </div>

          <div
            data-hero-fade
            className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/10 bg-coal/90 py-2.5 pl-4 pr-5 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur"
          >
            <span className="font-display text-xl font-semibold chrome-text">{site.monogram}</span>
            <span className="h-4 w-px bg-white/15" aria-hidden="true" />
            <span className="text-sm text-paper/85">Francesinha · 3D · Pedrarias</span>
          </div>
        </div>
      </div>
    </section>
  );
}
