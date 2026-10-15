"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "@phosphor-icons/react";
import { ElementTile } from "@/components/element-tile";
import { onIntroDone, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion() || !contextSafe) return;

      gsap.set([".hero-line", ".hero-fade"], { autoAlpha: 0 });
      gsap.set(".hero-photo", { clipPath: "inset(100% 0 0 0 round 28px)" });
      gsap.set(".hero-tile", { autoAlpha: 0, y: 40 });

      // contextSafe keeps the delayed timeline scoped to this component and reverted with it.
      const play = contextSafe(() =>
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(".hero-line", { yPercent: 110, autoAlpha: 1 }, { yPercent: 0, duration: 1.1, stagger: 0.09 })
          .to(".hero-fade", { autoAlpha: 1, duration: 0.8, stagger: 0.08 }, 0.4)
          .to(".hero-photo", { clipPath: "inset(0% 0 0 0 round 28px)", duration: 1.3, ease: "expo.inOut" }, 0.1)
          .fromTo(".hero-photo img", { scale: 1.25 }, { scale: 1, duration: 1.8 }, 0.2)
          .to(".hero-tile", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "back.out(1.6)" }, 0.8),
      );

      const stop = onIntroDone(play);

      // The photo sinks and the tiles drift apart as the hero scrolls away.
      gsap.to(".hero-photo", {
        yPercent: 12,
        scale: 0.94,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".hero-tile").forEach((tile, i) => {
        gsap.to(tile, {
          yPercent: -60 - i * 50,
          rotate: [-8, 6, 12][i],
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      return stop;
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[100dvh] max-w-[1400px] items-center gap-12 px-4 pt-24 pb-16 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="display text-[clamp(2.75rem,7vw,6rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block">A home for</span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span className="hero-line logo-shadow block">Black STEM</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block">at Harvard.</span>
            </span>
          </h1>
          <p className="hero-fade mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
            Mentorship, NSBE, and industry partners, run by students for students since 2005.
          </p>
          <div className="hero-fade mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact-us/"
              className="group flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-transform active:scale-[0.98]"
            >
              Get involved
              <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/leadership/"
              className="rounded-full border border-line px-6 py-3 font-medium text-text transition-colors hover:border-gold/60"
            >
              Meet the board
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="hero-photo relative aspect-[4/3] overflow-hidden rounded-[28px] lg:aspect-[4/5]">
            <Image
              src="/img/about/board-group.jpg"
              alt="HSBSE members in formal wear at the end-of-year banquet"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
          <div aria-hidden className="pointer-events-none absolute -bottom-6 left-3 flex gap-2 text-[88px] sm:-left-10 sm:text-[128px]">
            <ElementTile symbol="Hs" number={108} name="Hassium" className="hero-tile" />
            <ElementTile symbol="B" number={5} name="Boron" className="hero-tile" />
            <ElementTile symbol="Se" number={34} name="Selenium" className="hero-tile" />
          </div>
        </div>
      </div>
    </section>
  );
}
