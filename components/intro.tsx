"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const tiles = [
  { symbol: "Hs", number: 108, name: "Hassium" },
  { symbol: "B", number: 5, name: "Boron" },
  { symbol: "Se", number: 34, name: "Selenium" },
];

// Opening sequence, first visit per session only: three element tiles land, spell HSBSE,
// then the curtain lifts. `html.intro` is set before paint by the script in layout.tsx.
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;

      if (!html.classList.contains("intro")) return;

      try {
        sessionStorage.setItem("hsbse-intro", "1");
      } catch {
        // Storage blocked: the intro simply plays again next time.
      }

      const finish = () => {
        html.classList.remove("intro");
        window.dispatchEvent(new Event("intro:done"));
      };

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
      tl.from(".intro-tile", { yPercent: 120, rotate: (i: number) => [-14, 6, 16][i], opacity: 0, duration: 0.9, stagger: 0.12 })
        .from(".intro-name", { opacity: 0, y: 10, duration: 0.5, stagger: 0.05 }, "-=0.5")
        .to(".intro-tile", { scale: 1.06, duration: 0.25, ease: "power2.out", stagger: 0.05 }, "+=0.15")
        .to(".intro-tile", { scale: 1, duration: 0.3, ease: "power2.in", stagger: 0.05 })
        .from(".intro-title", { opacity: 0, y: 16, duration: 0.6 }, "-=0.3")
        .to(".intro-stage", { y: -40, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.35")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.25");

      const skip = () => tl.progress(1);
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
      root.current?.querySelector("button")?.addEventListener("click", skip);
      window.addEventListener("keydown", onKey);

      return () => window.removeEventListener("keydown", onKey);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="intro-curtain fixed inset-0 z-[80] hidden flex-col items-center justify-center bg-ink">
      <div aria-hidden className="intro-stage flex flex-col items-center gap-8 px-6">
        <div className="flex gap-3 sm:gap-5">
          {tiles.map((t) => (
            <div
              key={t.symbol}
              className="intro-tile flex size-24 flex-col justify-between rounded-2xl border border-gold/50 bg-ink-2 p-2.5 sm:size-36 sm:p-3.5"
            >
              <span className="font-mono text-xs text-muted sm:text-sm">{t.number}</span>
              <span className="display logo-shadow text-center text-4xl sm:text-6xl">{t.symbol}</span>
              <span className="intro-name text-center font-mono text-[10px] text-muted sm:text-xs">{t.name}</span>
            </div>
          ))}
        </div>
        <p className="intro-title max-w-md text-center text-sm text-muted sm:text-base">Harvard Society of Black Scientists and Engineers</p>
      </div>
      <button type="button" className="absolute right-6 bottom-6 rounded-full border border-line px-4 py-2 text-sm text-muted hover:text-text">
        Skip intro
      </button>
    </div>
  );
}
