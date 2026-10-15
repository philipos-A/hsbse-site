import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { org } from "@/lib/content";
import { Reveal } from "@/components/reveal";

// Three audiences, three doors: students, alumni, and partners.
export function GetInvolved() {
  const doors = [
    {
      who: "Students",
      title: "Join the community",
      body: "Every Black STEM student at Harvard is welcome. Say hi and we will add you to the list.",
      cta: "Get involved",
      href: "/contact-us/",
      external: false,
    },
    {
      who: "Alumni",
      title: "Stay connected",
      body: "Add yourself to the new alumni database so current students can learn from your path.",
      cta: "Alumni form",
      href: org.alumniForm,
      external: true,
    },
    {
      who: "Partners",
      title: "Sponsor HSBSE",
      body: "Meet driven scientists and engineers early. Our packet lays out events and tiers.",
      cta: "Sponsorship packet",
      href: org.sponsorPacket,
      external: true,
    },
  ];

  return (
    <section aria-labelledby="involved-heading" className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
      <h2 id="involved-heading" className="display mb-10 text-5xl sm:text-6xl">
        Find your way in
      </h2>
      <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line lg:grid-cols-[1.3fr_1fr_1fr]">
        {doors.map((d, i) => (
          <Reveal key={d.who} delay={i * 0.08} className={`flex flex-col bg-ink p-8 sm:p-10 ${i === 0 ? "lg:bg-ink-2" : ""}`}>
            <p className="font-mono text-sm text-gold">{d.who}</p>
            <h3 className={`display mt-4 ${i === 0 ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{d.title}</h3>
            <p className="mt-4 max-w-[36ch] leading-relaxed text-muted">{d.body}</p>
            {d.external ? (
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center gap-2 pt-10 font-semibold text-text transition-colors hover:text-gold"
              >
                {d.cta}
                <ArrowUpRight weight="bold" aria-hidden />
              </a>
            ) : (
              <Link href={d.href} className="mt-auto flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-transform active:scale-[0.98]">
                {d.cta}
                <ArrowRight weight="bold" aria-hidden />
              </Link>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
