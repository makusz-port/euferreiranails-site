import { ArrowUpRight } from "lucide-react";
import { serviceBookingLink, services } from "@/data/site";

export default function Services() {
  return (
    <section id="servicos" className="relative bg-coal">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            data-reveal
            className="max-w-xl font-display text-4xl font-medium leading-tight text-paper sm:text-5xl"
          >
            Serviços que fazem suas mãos <span className="italic text-pink">brilharem</span>
          </h2>
          <p data-reveal data-delay="0.08" className="max-w-xs text-sm leading-relaxed text-fog">
            Valores sob consulta — toque em um serviço para pedir o preço e os
            horários direto no WhatsApp.
          </p>
        </div>

        <ul className="mt-14">
          {services.map((service, i) => (
            <li key={service.name} data-reveal data-delay={Math.min(i * 0.05, 0.2)}>
              <a
                href={serviceBookingLink(service.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-2 border-t border-white/8 py-7 transition-colors duration-300 last:border-b hover:bg-white/[0.02] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:px-4"
              >
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display text-2xl font-medium text-paper transition-colors duration-300 group-hover:text-pink sm:text-[1.7rem]">
                      {service.name}
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-pink/90">
                      {service.note}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-fog">
                    {service.detail}
                  </p>
                </div>
                <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-paper/80 transition-all duration-300 group-hover:text-pink sm:mt-0">
                  Consultar valores
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
