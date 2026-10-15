"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { programs } from "@/lib/content";
import { ElementTile } from "@/components/element-tile";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Horizontal pan on wide screens: the section pins and scrolling moves through each program.
// Phones and reduced-motion users get a normal vertical list.
export function Programs() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const el = track.current;

        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;

        const pan = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.utils.toArray<HTMLElement>(".program-card img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: pan, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <section ref={wrap} aria-labelledby="programs-heading" className="relative overflow-hidden py-24 lg:flex lg:h-[100dvh] lg:items-center lg:py-0">
      <div ref={track} className="flex flex-col gap-6 px-4 sm:px-8 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pr-[10vw]">
        <div className="flex max-w-md shrink-0 flex-col justify-center lg:w-[30vw]">
          <h2 id="programs-heading" className="display text-5xl sm:text-6xl">
            What we do
          </h2>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-muted">Six ways members find each other, and find their footing, every semester.</p>
        </div>
        {programs.map((p) => (
          <article
            key={p.symbol}
            className="program-card grid shrink-0 overflow-hidden rounded-[28px] border border-line bg-ink-2 sm:grid-cols-[1fr_1.1fr] lg:h-[62vh] lg:w-[min(52vw,760px)]"
          >
            <div className="flex flex-col justify-between gap-8 p-7 sm:p-9">
              <ElementTile symbol={p.symbol} number={p.number} name={p.name} className="text-[96px]" />
              <div>
                <h3 className="display text-3xl">{p.name}</h3>
                <p className="mt-3 max-w-[34ch] leading-relaxed text-muted">{p.body}</p>
              </div>
            </div>
            <div className="relative min-h-60 overflow-hidden">
              <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 28vw, 100vw" className="scale-110 object-cover" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
