import { ArrowUpRight, Gem, MapPin, UserRound } from "lucide-react";
import { defaultBookingLink, whyBook } from "@/data/site";

const icons = [UserRound, Gem, MapPin];

export default function WhyBook() {
  return (
    <section className="relative border-y border-seam bg-plum">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-20">
        <h2 data-reveal className="sr-only">
          Por que agendar com Andressa Ferreira
        </h2>
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {whyBook.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item.title} data-reveal data-delay={i * 0.08}>
                <Icon className="h-6 w-6 text-pink" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-[1.7rem] font-medium leading-tight text-paper">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-[34ch] text-[0.95rem] leading-relaxed text-fog">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <p data-reveal className="mt-14 text-center md:text-left">
          <a
            href={defaultBookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-1.5 font-display text-2xl italic text-paper transition-colors hover:text-pink"
          >
            Reservar meu horário
            <ArrowUpRight className="h-5 w-5 text-pink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </p>
      </div>
    </section>
  );
}
