"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimations({ enabled = true }: { enabled?: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .fromTo(".nav-shell", { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, clearProps: "transform,translate" })
        .fromTo(".nav-emblem", { scale: 0.78, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 }, "-=0.48")
        .fromTo(".hero-meta > *", { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, "-=0.35")
        .fromTo(".hero-name > span", { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.11, ease: "power4.out" }, "-=0.45")
        .fromTo(".hero-terminal, .hero-summary", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, "-=0.6")
        .fromTo(".hero-actions > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, "-=0.5");

      // On mobile the Icarus plate sits below the fold, so only fade the hero out on desktop
      if (window.matchMedia("(min-width: 901px)").matches) {
        gsap.to(".hero-content", {
          yPercent: -5,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "75% top", scrub: 1 },
        });
      }

      // Illustrations stay put; they only drift slightly for depth
      gsap.utils.toArray<HTMLElement>(".about-art, .experience-art").forEach((art) => {
        gsap.fromTo(art, { yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: art, start: "top bottom", end: "bottom top", scrub: 1.2 },
        });
      });

      // Athena settles from a slight zoom as the page reaches the end
      gsap.fromTo(".footer-scene img", { scale: 1.08 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: ".footer-scene", start: "top bottom", end: "bottom bottom", scrub: 1 },
      });

      gsap.to(".experience-watermark", {
        xPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: "#experience", start: "top bottom", end: "bottom top", scrub: 1.2 },
      });

      gsap.utils.toArray<HTMLElement>(".project-media img").forEach((image) => {
        gsap.fromTo(image, { yPercent: -4 }, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: image.closest(".project"), start: "top bottom", end: "bottom top", scrub: 1.1 },
        });
      });
    }, document.body);

    const refresh = window.setTimeout(() => {
      ScrollTrigger.refresh();
      ScrollTrigger.update();
    }, 250);
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [enabled]);

  return null;
}
