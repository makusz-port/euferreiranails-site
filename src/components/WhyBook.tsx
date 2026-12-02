import { Gem, MapPin, UserRound } from "lucide-react";
import { whyBook } from "@/data/site";

const icons = [UserRound, Gem, MapPin];

export default function WhyBook() {
  return (
    <section className="relative border-y border-white/8 bg-coal">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <h2 data-reveal className="sr-only">
          Por que agendar com Andressa Ferreira
        </h2>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {whyBook.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item.title} data-reveal data-delay={i * 0.08}>
                <Icon className="h-6 w-6 text-pink" strokeWidth={1.6} />
                <h3 className="mt-4 font-display text-[1.35rem] font-medium text-paper">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fog">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
