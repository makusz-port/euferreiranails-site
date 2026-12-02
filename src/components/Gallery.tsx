import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { galleryImages, site } from "@/data/site";

const spanClass: Record<string, string> = {
  tall: "row-span-2 aspect-[3/5] sm:aspect-auto",
  wide: "col-span-2 aspect-[16/10] sm:aspect-auto",
  square: "aspect-square sm:aspect-auto",
};

/** Editorial offsets — the broken grid, desktop only */
const offsetClass = [
  "",
  "lg:translate-y-10",
  "lg:-translate-y-2",
  "",
  "lg:translate-y-6",
  "lg:-translate-y-4",
];

export default function Gallery() {
  return (
    <section id="galeria" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-20">
        <div className="lg:grid lg:grid-cols-[300px_1fr] lg:gap-16">
          {/* sticky chapter headline — desktop */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2
              data-drift
              className="font-display text-[2.6rem] font-medium leading-[1.02] text-paper sm:text-6xl lg:text-[4.4rem]"
            >
              Trabalhos que falam <span className="italic text-blush">por si</span>
            </h2>
            <p data-reveal data-delay="0.08" className="mt-5 max-w-xs text-sm leading-relaxed text-fog">
              Um pouco do universo AF: brilho, precisão e aquele acabamento que
              chama atenção de longe.
            </p>
            <a
              data-reveal
              data-delay="0.14"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-pink transition-colors hover:text-blush"
            >
              Ver mais no {site.instagramHandle}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* editorial spread */}
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-x-3 gap-y-8 sm:auto-rows-[200px] sm:gap-x-4 lg:mt-0 lg:auto-rows-[215px]">
            {galleryImages.map((img, i) => (
              <figure
                key={img.src}
                data-reveal
                data-delay={Math.min(i * 0.05, 0.2)}
                className={`flex flex-col ${spanClass[img.span]} ${offsetClass[i] ?? ""}`}
              >
                <div className="group relative min-h-0 w-full flex-1 overflow-hidden rounded-2xl">
                  <Image
                    data-parallax
                    data-speed={i % 2 === 0 ? "1" : "1.6"}
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 460px"
                    className={`scale-[1.22] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.28] ${
                      img.span === "wide" ? "object-[50%_28%]" : ""
                    }`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-baseline gap-2.5 text-[0.78rem] text-fog">
                  <span className="font-display text-base italic leading-none text-pink/85">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
