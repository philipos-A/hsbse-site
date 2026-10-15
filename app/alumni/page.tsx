import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { org } from "@/lib/content";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Alumni" };

export default function Alumni() {
  return (
    <>
      <PageHeader title="Alumni">
        We are building an HSBSE alumni database to celebrate what you have done since Harvard and to give current students a network they can learn from.
      </PageHeader>
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 pb-28 sm:px-8 md:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl">Are you an HSBSE alum?</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">
            The form takes a few minutes. Your answers help future members find mentors in their field and help us stay in touch.
          </p>
          <a
            href={org.alumniForm}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-transform active:scale-[0.98]"
          >
            Fill out the alumni form
            <ArrowUpRight weight="bold" aria-hidden />
          </a>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
          <Image src="/img/gallery/IMG_6236.jpg" alt="HSBSE members outside a Harvard building" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </section>
    </>
  );
}
