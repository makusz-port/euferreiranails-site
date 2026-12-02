"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Orchestrates all page motion:
 * - one authored hero entrance (staggered serif lines, portrait reveal, crown draw)
 * - restrained scroll reveals for [data-reveal]
 * - gentle parallax for [data-parallax] imagery
 * Everything is skipped (content stays visible) under prefers-reduced-motion.
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // ——— Hero entrance ———
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.05, stagger: 0.12 },
        0.15
      )
        .fromTo(
          "[data-hero-portrait]",
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.25, ease: "power4.out" },
          0.35
        )
        .fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          0.75
        )
        .fromTo(
          "[data-hero-sparkle]",
          { scale: 0, rotate: -40, opacity: 0 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: "back.out(2.2)",
          },
          1.0
        );

      // ——— Scroll reveals ———
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // ——— Parallax imagery ———
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
