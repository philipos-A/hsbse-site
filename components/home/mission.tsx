"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { org } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// The mission reads in as you scroll, word by word, so it gets the reader's full attention.
export function Mission() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const split = SplitText.create(".mission-text", { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".mission-text", start: "top 75%", end: "bottom 40%", scrub: true },
        },
      );
      gsap.from(".mission-year", {
        textContent: 1985,
        snap: { textContent: 1 },
        ease: "power2.out",
        duration: 1.6,
        scrollTrigger: { trigger: ".mission-year", start: "top 85%", once: true },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="mission-heading" className="mx-auto max-w-[1100px] px-4 py-32 sm:px-8 sm:py-40">
      <h2 id="mission-heading" className="font-mono text-sm text-gold">
        Our mission since <span className="mission-year tabular-nums">{org.founded}</span>
      </h2>
      <p className="mission-text display mt-8 text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.08]">{org.mission}</p>
    </section>
  );
}
