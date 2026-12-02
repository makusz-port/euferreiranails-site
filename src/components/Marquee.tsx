import { SparkleSmall } from "./Motifs";
import { marqueeWords } from "@/data/site";

export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div
      className="relative overflow-hidden border-y border-seam bg-plum py-5 md:py-6"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {row.map((word, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                {i % 2 === 0 ? (
                  <span className="font-display text-2xl italic leading-none text-paper/90 sm:text-3xl">
                    {word}
                  </span>
                ) : (
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-blush/80">
                    {word}
                  </span>
                )}
                <SparkleSmall className="mx-7 h-3 w-3 shrink-0 text-pink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
