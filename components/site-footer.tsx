import Link from "next/link";
import Image from "next/image";
import { org, pages } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Image src="/img/logo.png" alt="HSBSE" width={624} height={246} className="h-12 w-auto" />
          <p className="mt-4 text-sm leading-relaxed text-muted">{org.name}. A home for Black STEM students at Harvard since {org.founded}.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-muted transition-colors hover:text-gold">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid gap-2 text-sm">
          <li>
            <a href={`mailto:${org.email}`} className="text-muted transition-colors hover:text-gold">
              {org.email}
            </a>
          </li>
          <li>
            <a href={org.instagram} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-gold">
              Instagram
            </a>
          </li>
          <li>
            <a href={org.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-gold">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
      <div className="mx-auto max-w-[1400px] px-4 pb-8 text-xs text-muted sm:px-8">© {new Date().getFullYear()} HSBSE Community</div>
    </footer>
  );
}
