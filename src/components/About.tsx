import Image from "next/image";
import { Crown } from "./Motifs";
import { aboutImage, site } from "@/data/site";

export default function About() {
  return (
    <section id="sobre" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <div data-reveal className="relative mx-auto w-full max-w-[440px]">
          <div className="frame-chrome relative aspect-[4/5] overflow-hidden rounded-3xl">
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
          <Crown className="absolute -right-3 -top-6 h-8 w-12 rotate-6 text-pink md:-right-6" />
        </div>

        <div>
          <h2
            data-reveal
            className="font-display text-4xl font-medium leading-tight text-paper sm:text-5xl"
          >
            Prazer, eu sou a <span className="italic text-pink">Andressa</span>
          </h2>

          <div data-reveal data-delay="0.08" className="mt-6 space-y-5 text-base leading-relaxed text-fog">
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
            className="mt-8 border-l-2 border-pink pl-5 font-display text-xl italic leading-snug text-blush/90"
          >
            “{site.tagline} — e o meu trabalho é fazer você sentir isso toda vez
            que olhar para elas.”
          </blockquote>

          <div data-reveal data-delay="0.2" className="mt-9 flex items-center gap-4">
            <span className="font-display text-4xl font-semibold chrome-text">{site.monogram}</span>
            <div className="text-sm leading-tight text-fog">
              <p className="font-semibold text-paper">{site.name}</p>
              <p>
                {site.role} · {site.city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
