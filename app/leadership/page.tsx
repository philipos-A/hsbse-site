import type { Metadata } from "next";
import Image from "next/image";
import { board, openSeats, slug } from "@/lib/content";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Leadership" };

export default function Leadership() {
  return (
    <>
      <PageHeader title="Leadership">The HSBSE board for 2026-27.</PageHeader>
      <section className="mx-auto max-w-[1400px] px-4 pb-28 sm:px-8">
        <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((m, i) => (
            <li key={m.name} id={slug(m.name)} className="group scroll-mt-28">
              <Reveal delay={(i % 4) * 0.06}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-ink-2 ring-gold/0 transition group-target:ring-2 group-target:ring-gold">
                  <Image
                    src={m.photo}
                    alt={`Portrait of ${m.name}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-5 font-mono text-sm text-gold">{m.role}</p>
                <h2 className="mt-1 text-xl font-semibold">
                  {m.name} <span className="text-muted">{m.year}</span>
                </h2>
                <p className="mt-1 text-sm text-muted">{m.field}</p>
              </Reveal>
            </li>
          ))}
          {openSeats.map((seat) => (
            <li key={seat}>
              <div className="flex aspect-[4/5] flex-col justify-end rounded-[22px] border border-dashed border-line p-6">
                <p className="font-mono text-sm text-gold">Open seat</p>
                <h2 className="mt-1 text-xl font-semibold">{seat}</h2>
                <p className="mt-1 text-sm text-muted">Elections pending. Interested? Email the board.</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
