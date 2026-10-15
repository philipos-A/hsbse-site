"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { board, slug } from "@/lib/content";
import { Reveal } from "@/components/reveal";

// Accordion strip on desktop: each face opens on hover or keyboard focus. Phones swipe a row of cards.
export function BoardStrip() {
  return (
    <section aria-labelledby="board-heading" className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 id="board-heading" className="display text-5xl sm:text-6xl">
          The 2026-27 board
        </h2>
        <Link href="/leadership/" className="group flex items-center gap-2 font-medium text-gold">
          Meet the board
          <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </Reveal>

      <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:h-[540px] md:overflow-visible md:pb-0" data-lenis-prevent-touch>
        {board.map((m) => (
          <li
            key={m.name}
            className="group relative w-[70vw] shrink-0 snap-start overflow-hidden rounded-[22px] bg-ink-2 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[40vw] md:w-auto md:flex-1 md:shrink md:hover:flex-[5] md:focus-within:flex-[5]"
          >
            <Link href={`/leadership/#${slug(m.name)}`} className="relative block h-[420px] md:h-full">
              <Image
                src={m.photo}
                alt=""
                fill
                sizes="(min-width: 768px) 30vw, 70vw"
                className="object-cover grayscale-[60%] transition duration-700 group-hover:grayscale-0 group-focus-within:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                <p className="font-mono text-xs text-gold">{m.role}</p>
                <p className="mt-1 text-lg font-semibold whitespace-nowrap">
                  {m.name} <span className="text-muted">{m.year}</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
