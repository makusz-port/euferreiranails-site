import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Crown } from "./Motifs";
import { aboutImage, defaultBookingLink, site } from "@/data/site";

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:px-20">
        <div data-reveal className="relative mx-auto w-full max-w-[440px]">
          <div className="frame-offset">
            <div className="frame-chrome relative aspect-[4/5] overflow-hidden rounded-t-[180px] rounded-b-[24px]">
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  data-parallax
                  src={aboutImage.src}
                  alt={aboutImage.alt}
                  fill
                  sizes="(max-width: 768px) 88vw, 440px"
                  className="scale-[1.18] object-cover"
                />
              </div>
            </div>
          </div>
          <Crown className="absolute -right-2 -top-7 h-8 w-12 rotate-6 text-pink md:-right-5" />
        </div>

        <div>
          <h2
            data-reveal
            className="font-display text-[2.6rem] font-medium leading-[1.02] text-paper sm:text-6xl lg:text-[4.2rem]"
          >
            Prazer, eu sou a <span className="italic text-blush">Andressa</span>
          </h2>

          <div data-reveal data-delay="0.08" className="mt-7 max-w-xl space-y-5 text-base leading-relaxed text-fog">
            <p>
              Sou nail designer em Niterói/RJ e acredito que unha bonita não é
              detalhe — é o cartão de visitas que você carrega nas mãos todos os
              dias. Por isso, cada atendimento é individual: eu estudo o formato
              das suas mãos, o seu estilo e a sua rotina antes de começar.
            </p>
            <p>
              Do alongamento estruturado à francesinha desenhada à mão, trabalho
              com produtos profissionais e acabamento de alto brilho para que
              você saia daqui se sentindo pronta para qualquer ocasião.
            </p>
          </div>

          <blockquote
            data-reveal
            data-delay="0.14"
            className="mt-9 max-w-xl font-display text-[1.65rem] italic leading-[1.25] text-paper sm:text-3xl"
          >
            “{site.tagline} — e o meu trabalho é fazer você sentir isso toda vez
            que olhar para elas.”
          </blockquote>

          <div data-reveal data-delay="0.2" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-semibold leading-none chrome-text">
                {site.monogram}
              </span>
              <div className="text-sm leading-tight text-fog">
                <p className="font-semibold text-paper">{site.name}</p>
                <p>
                  {site.role} · {site.city}
                </p>
              </div>
            </div>
            <a
              href={defaultBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-pink transition-colors hover:text-blush"
            >
              Agendar com a Andressa
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
