import type { Metadata } from "next";
import Image from "next/image";
import { org, programs } from "@/lib/content";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ElementTile } from "@/components/element-tile";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHeader title="About us">A home for all Black STEM students on campus, aligned with the mission of the National Society of Black Engineers.</PageHeader>

      <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <Reveal className="relative aspect-[16/8] overflow-hidden rounded-[28px]">
          <Image src="/img/about/board-group.jpg" alt="The HSBSE board at the end-of-year banquet" fill loading="eager" sizes="100vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-12 px-4 py-24 sm:px-8 md:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[22px]">
            <Image src="/img/about/history.jpg" alt="Two members smiling at an HSBSE event" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <h2 className="display mt-8 text-4xl">Our history</h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">{org.history}</p>
        </Reveal>
        <Reveal delay={0.1} className="md:mt-24">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[22px]">
            <Image src="/img/about/mission.jpg" alt="A speaker talking with students after a presentation" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <h2 className="display mt-8 text-4xl">Our mission</h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">{org.mission}</p>
        </Reveal>
      </section>

      <section aria-labelledby="table-heading" className="mx-auto max-w-[1400px] px-4 pb-28 sm:px-8">
        <h2 id="table-heading" className="display text-4xl">
          The HSBSE table
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {programs.map((p, i) => (
            <li key={p.symbol}>
              <Reveal delay={i * 0.05}>
                <ElementTile symbol={p.symbol} number={p.number} name={p.name} className="text-[120px]" />
                <h3 className="mt-4 font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
