"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Orchestrates page motion:
 * - one authored hero entrance (masked name lines, portrait clip reveal, sparkles)
 * - contained scroll reveals for [data-reveal] (small y, power2.out)
 * - layered parallax for [data-parallax] imagery (data-speed = depth factor)
 * - scroll progress bar + gallery headline drift
 * Everything is skipped (content stays visible) under prefers-reduced-motion.
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // ——— Scroll progress ———
      gsap.to(".progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
      });

      // ——— Hero entrance ———
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 112 },
        { yPercent: 0, duration: 1.1, stagger: 0.13 },
        0.15
      )
        .fromTo(
          "[data-hero-portrait]",
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.05 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.3, ease: "power4.out" },
          0.4
        )
        .fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.09 },
          0.85
        )
        .fromTo(
          "[data-hero-sparkle]",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: "back.out(2)" },
          1.05
        );

      // ——— Contained reveals ———
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      // ——— Layered parallax on imagery only ———
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.speed ?? 1);
        const range = 6 * speed;
        gsap.fromTo(
          el,
          { yPercent: -range },
          {
            yPercent: range,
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

      // ——— Gallery headline drift (scrub) ———
      const drift = document.querySelector("[data-drift]");
      if (drift) {
        gsap.fromTo(
          drift,
          { xPercent: 0 },
          {
            xPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: drift,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
