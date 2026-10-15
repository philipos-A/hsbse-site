"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

// Title block for inner pages: the heading rises out of a mask, the intro line follows.
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(".ph-title", { yPercent: 110, duration: 1.1 })
        .from(".ph-body", { opacity: 0, y: 16, duration: 0.8 }, 0.3);
    },
    { scope: root },
  );

  return (
    <header ref={root} className="mx-auto max-w-[1400px] px-4 pt-32 pb-12 sm:px-8 sm:pt-40">
      <h1 className="display overflow-hidden pb-[0.1em] text-[clamp(3rem,9vw,7.5rem)]">
        <span className="ph-title logo-shadow block">{title}</span>
      </h1>
      {children ? <div className="ph-body mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">{children}</div> : null}
    </header>
  );
}
