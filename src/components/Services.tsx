"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { serviceBookingLink, services } from "@/data/site";

/**
 * Editorial service index. On desktop, a photo preview follows the cursor
 * and swaps per row; on touch devices every row carries its own photo.
 * The whole row is the WhatsApp booking link for that service.
 */
export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const preview = previewRef.current;
    if (!section || !preview) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;

    const xTo = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      xTo(e.clientX - rect.left - 120);
      yTo(e.clientY - rect.top - 330);
    };
    const onEnter = () => gsap.to(preview, { autoAlpha: 1, scale: 1, rotate: -3, duration: 0.45, ease: "power3.out" });
    const onLeave = () => gsap.to(preview, { autoAlpha: 0, scale: 0.9, rotate: 0, duration: 0.35, ease: "power3.out" });

    section.addEventListener("mousemove", onMove);
    const list = section.querySelector("[data-service-list]");
    list?.addEventListener("mouseenter", onEnter);
    list?.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      list?.removeEventListener("mouseenter", onEnter);
      list?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const setPreview = (src: string) => {
    const img = previewRef.current?.querySelector("img");
    if (img && img.getAttribute("src") !== src) {
      img.setAttribute("src", src);
    }
  };

  return (
    <section id="servicos" ref={sectionRef} className="relative overflow-hidden bg-plum">
      {/* cursor-following preview — desktop pointer only */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[300px] w-[240px] overflow-hidden rounded-t-[120px] rounded-b-2xl opacity-0 shadow-[0_30px_60px_rgba(0,0,0,0.55)] lg:block"
        style={{ visibility: "hidden" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={services[0].image} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            data-reveal
            className="max-w-2xl font-display text-[2.6rem] font-medium leading-[1.02] text-paper sm:text-6xl lg:text-[4.2rem]"
          >
            O que suas mãos <span className="italic text-blush">pedem</span>
          </h2>
          <p data-reveal data-delay="0.08" className="max-w-xs text-sm leading-relaxed text-fog">
            Valores sob consulta — toque em um serviço para pedir o preço e os
            horários direto no WhatsApp.
          </p>
        </div>

        <ul data-service-list className="mt-12 md:mt-16">
          {services.map((service, i) => (
            <li key={service.name} data-reveal data-delay={Math.min(i * 0.04, 0.16)}>
              <a
                href={serviceBookingLink(service.name)}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setPreview(service.image)}
                className="group block border-t border-seam py-7 last:border-b md:py-9"
              >
                {/* mobile photo — every row carries its own */}
                <span className="relative mb-5 block aspect-[16/9] overflow-hidden rounded-2xl lg:hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 1px"
                    className="object-cover"
                  />
                </span>

                <span className="grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 sm:gap-x-8 lg:grid-cols-[110px_1fr_auto] lg:items-center">
                  <span className="font-display text-2xl italic leading-none text-pink/85 sm:text-3xl lg:text-4xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-display text-[1.85rem] font-medium leading-[1.05] text-paper transition-colors duration-300 group-hover:text-blush sm:text-4xl lg:text-[2.9rem]">
                        {service.name}
                      </span>
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-pink">
                        {service.note}
                      </span>
                    </span>
                    <span className="mt-2.5 block max-w-2xl text-[0.93rem] leading-relaxed text-fog">
                      {service.detail}
                    </span>
                  </span>
                  <span className="col-start-2 inline-flex items-center gap-2 text-sm font-semibold text-paper/85 transition-colors duration-300 group-hover:text-pink lg:col-start-auto">
                    Consultar valores
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
