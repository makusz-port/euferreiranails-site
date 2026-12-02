import { SparkleSmall } from "./Motifs";
import { marqueeWords } from "@/data/site";

export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div
      className="relative overflow-hidden border-y border-white/8 bg-coal py-4"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {row.map((word, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="font-display text-lg italic tracking-wide text-paper/85 sm:text-xl">
                  {word}
                </span>
                <SparkleSmall className="mx-6 h-3 w-3 shrink-0 text-pink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
