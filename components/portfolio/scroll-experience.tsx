"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollExperience({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1200px)" }, (context) => {
      if (!context.conditions?.motion) return;
      const desktop = context.conditions.desktop;
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from("[data-hero-line]", { yPercent: 105, duration: 1, stagger: 0.1, clearProps: "transform" })
        .from("[data-hero-reveal]", { y: 16, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: "transform,opacity" }, 0.2);

      gsap.utils.toArray<HTMLElement>("[data-reveal]", root.current).forEach((element) => {
        gsap.from(element, {
          y: desktop ? 48 : 24,
          opacity: 0,
          duration: desktop ? 0.85 : 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });

      if (desktop) {
        gsap.fromTo("[data-stack-orbit]", { rotation: -24 }, {
          rotation: 30,
          ease: "none",
          scrollTrigger: { trigger: "#techstack", start: "top bottom", end: "bottom top", scrub: 1 },
        });
      }
    });

    let frame = 0;
    let disposed = false;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); });
    };
    // Responsive layout and loaded fonts change the positions of later sections.
    const resize = new ResizeObserver(refresh);
    if (root.current) resize.observe(root.current);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    return () => { disposed = true; resize.disconnect(); cancelAnimationFrame(frame); media.revert(); };
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
