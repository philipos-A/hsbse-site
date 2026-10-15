"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { pages } from "@/lib/content";
import { useQuickFind } from "@/components/quick-find";
import { scroller } from "@/components/smooth-scroll";
import { easeOut } from "@/lib/motion";

export function SiteNav() {
  const pathname = usePathname();
  const { open } = useQuickFind();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The menu remembers which page it was opened on, so navigating closes it without an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menu = menuPath === pathname;

  // Only flips two booleans at thresholds, so React re-renders rarely.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 400 && y > prev && !menu);
  });

  useEffect(() => {
    if (menu) scroller.lenis?.stop();
    else scroller.lenis?.start();
  }, [menu]);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent"
        }`}
        animate={{ y: hidden && !reduce ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: easeOut }}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-4 sm:px-8">
          <Link href="/" className="shrink-0" aria-label="HSBSE home">
            <Image src="/img/logo.png" alt="" width={624} height={246} loading="eager" className="h-8 w-auto" />
          </Link>
          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {pages.map((p) => {
              const current = pathname === p.href;

              return (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={current ? "page" : undefined}
                    className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                      current ? "bg-ink-3 text-gold" : "text-muted hover:text-text"
                    }`}
                  >
                    {p.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={open}
            className="ml-auto flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-gold/60 hover:text-text lg:ml-0"
          >
            <MagnifyingGlass size={16} aria-hidden />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden font-mono text-xs sm:inline">⌘K</kbd>
          </button>
          <Link
            href="/contact-us/"
            className="hidden rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink transition-transform active:scale-[0.98] sm:block"
          >
            Get involved
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-text lg:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenuPath(menu ? null : pathname)}
          >
            {menu ? <X size={22} /> : <List size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink px-6 pt-24 pb-10 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: easeOut }}
          >
            <ul className="flex flex-col gap-2">
              {[{ href: "/", label: "Home" }, ...pages].map((p, i) => (
                <motion.li
                  key={p.href}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease: easeOut }}
                >
                  <Link
                    href={p.href}
                    onClick={() => setMenuPath(null)}
                    aria-current={pathname === p.href ? "page" : undefined}
                    className={`display block py-1 text-4xl ${pathname === p.href ? "logo-shadow" : "text-text"}`}
                  >
                    {p.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/contact-us/" onClick={() => setMenuPath(null)} className="mt-auto rounded-full bg-gold py-3 text-center font-semibold text-ink">
              Get involved
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
