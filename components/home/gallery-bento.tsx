"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "@phosphor-icons/react";
import { gallery } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const cells = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", "md:col-span-2"];

// Five photos in a bento; each drifts slightly inside its frame for depth as the grid scrolls by.
export function GalleryBento() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".bento-img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: img.parentElement, scrub: true } });
      });
      gsap.from(".bento-cell", {
        clipPath: "inset(12% 12% 12% 12% round 22px)",
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="gallery-heading" className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
      <div className="grid auto-rows-[200px] grid-cols-1 gap-3 sm:auto-rows-[240px] md:grid-cols-4">
        <div className="flex flex-col justify-end rounded-[22px] bg-gold p-7 text-ink md:col-span-2">
          <h2 id="gallery-heading" className="display text-4xl sm:text-5xl">
            Moments
          </h2>
          <Link href="/gallery/" className="group mt-3 flex items-center gap-2 font-semibold">
            Open the gallery
            <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
        {gallery.slice(0, 5).map((g, i) => (
          <div key={g.src} className={`bento-cell relative overflow-hidden rounded-[22px] ${cells[i]}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="bento-img scale-[1.16] object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
