import Image from "next/image";
import Link from "next/link";
import { sponsors } from "@/lib/content";

// The site's one marquee. Logos sit on light chips so full-color marks stay legible on black.
export function SponsorWall() {
  const row = [...sponsors, ...sponsors];

  return (
    <section aria-labelledby="sponsor-heading" className="border-y border-line py-10">
      <h2 id="sponsor-heading" className="sr-only">
        Our sponsors
      </h2>
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex w-max gap-4">
          {row.map((s, i) => (
            <li key={`${s.name}-${i}`} aria-hidden={i >= sponsors.length}>
              <Link
                href="/sponsors/"
                tabIndex={i >= sponsors.length ? -1 : undefined}
                className="flex h-20 w-52 items-center justify-center rounded-2xl bg-[#f4efe4] px-7 transition-transform hover:-translate-y-0.5"
              >
                <Image src={s.logo} alt={s.name} width={180} height={60} className="max-h-10 w-auto object-contain" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
