"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import { gallery } from "@/lib/content";
import { scroller } from "@/components/smooth-scroll";
import { easeOut } from "@/lib/motion";

// Masonry columns; a photo opens full screen and morphs from its spot in the grid.
export function LightboxGrid() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (open === null) return;
    scroller.lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);

      if (e.key === "ArrowRight") step(1);

      if (e.key === "ArrowLeft") step(-1);
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      scroller.lenis?.start();
    };
  }, [open, step]);

  const current = open === null ? null : gallery[open];

  return (
    <>
      <ul className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {gallery.map((g, i) => (
          <motion.li
            key={g.src}
            className="mb-3 break-inside-avoid"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeOut, delay: (i % 3) * 0.06 }}
          >
            <button type="button" onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-[22px]" aria-label={`Open photo: ${g.alt}`}>
              <motion.div layoutId={reduce ? undefined : g.src} className="overflow-hidden rounded-[22px]">
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
                />
              </motion.div>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {current ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div layoutId={reduce ? undefined : current.src} className="relative max-h-full overflow-hidden rounded-[22px]" onClick={(e) => e.stopPropagation()}>
              <Image src={current.src} alt={current.alt} width={current.w} height={current.h} className="max-h-[82vh] w-auto object-contain" sizes="90vw" />
            </motion.div>
            <p className="absolute bottom-6 left-1/2 w-[80vw] -translate-x-1/2 text-center text-sm text-muted">{current.alt}</p>
            <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className="absolute top-5 right-5 rounded-full bg-ink-3 p-3">
              <X size={20} />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-4 rounded-full bg-ink-3 p-3"
            >
              <CaretLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-4 rounded-full bg-ink-3 p-3"
            >
              <CaretRight size={20} />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
