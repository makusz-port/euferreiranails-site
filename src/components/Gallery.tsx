import Image from "next/image";
import { galleryImages } from "@/data/site";

const spanClass: Record<string, string> = {
  tall: "row-span-2 aspect-[3/5] sm:aspect-auto",
  wide: "col-span-2 aspect-[16/10] sm:aspect-auto",
  square: "aspect-square sm:aspect-auto",
};

export default function Gallery() {
  return (
    <section id="galeria" className="relative">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            data-reveal
            className="font-display text-4xl font-medium leading-tight text-paper sm:text-5xl"
          >
            Trabalhos que falam <span className="italic text-pink">por si</span>
          </h2>
          <p data-reveal data-delay="0.08" className="max-w-xs text-sm leading-relaxed text-fog">
            Um pouco do universo AF: brilho, precisão e aquele acabamento que
            chama atenção de longe.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:auto-rows-[240px]">
          {galleryImages.map((img, i) => (
            <figure
              key={img.src}
              data-reveal
              data-delay={Math.min(i * 0.06, 0.25)}
              className={`group relative overflow-hidden rounded-2xl ${spanClass[img.span]} ${
                i % 3 === 1 ? "sm:translate-y-6" : ""
              }`}
            >
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  data-parallax
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                  className="scale-[1.18] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.24]"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15"
                aria-hidden="true"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
