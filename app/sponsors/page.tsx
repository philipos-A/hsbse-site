import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { org, sponsors } from "@/lib/content";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Sponsors" };

export default function Sponsors() {
  return (
    <>
      <PageHeader title="Sponsors">The partners who make our events, trips, and recruiting programs possible.</PageHeader>
      <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {sponsors.map((s, i) => (
            <li key={s.name}>
              <Reveal delay={i * 0.05}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-36 items-center justify-center rounded-[22px] bg-[#f4efe4] px-8 transition-transform hover:-translate-y-1 sm:h-44"
                >
                  <Image src={s.logo} alt={s.name} width={240} height={90} className="max-h-14 w-auto object-contain" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-[1400px] px-4 py-28 sm:px-8">
        <Reveal className="rounded-[28px] bg-gold p-10 text-ink sm:p-14">
          <h2 className="display text-4xl sm:text-6xl">Empower, connect, lead with us.</h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink/80">
            Our sponsorship packet covers event formats, member reach, and partnership tiers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={org.sponsorPacket}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-gold transition-transform active:scale-[0.98]"
            >
              Sponsorship packet
              <ArrowUpRight weight="bold" aria-hidden />
            </a>
            <a href={`mailto:${org.email}?subject=Sponsoring%20HSBSE`} className="rounded-full border border-ink/30 px-6 py-3 font-semibold">
              Email the board
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
