"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowSquareOut,
  At,
  CopySimple,
  FileText,
  File,
  MagnifyingGlass,
  User,
  Buildings,
} from "@phosphor-icons/react";
import { board, org, pages, slug, sponsors } from "@/lib/content";
import { scroller } from "@/components/smooth-scroll";
import { easeOut } from "@/lib/motion";

type Item = {
  id: string;
  label: string;
  hint: string;
  group: "Pages" | "People" | "Sponsors" | "Actions";
  icon: ReactNode;
  run: () => void;
};

const QuickFindContext = createContext({ open: () => {} });

export const useQuickFind = () => useContext(QuickFindContext);

// A ⌘K / Ctrl K search over every page, board member, sponsor, and common action.
export function QuickFindProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <QuickFindContext.Provider value={value}>
      {children}
      <AnimatePresence>{isOpen ? <Palette onClose={() => setOpen(false)} /> : null}</AnimatePresence>
    </QuickFindContext.Provider>
  );
}

function Palette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      onClose();
      router.push(href);
    };

    const visit = (url: string) => () => {
      onClose();
      window.open(url, "_blank", "noopener");
    };

    return [
      { id: "home", label: "Home", hint: "Start", group: "Pages", icon: <File />, run: go("/") },
      ...pages.map((p) => ({ id: p.href, label: p.label, hint: p.href, group: "Pages" as const, icon: <File />, run: go(p.href) })),
      ...board.map((m) => ({
        id: m.name,
        label: m.name,
        hint: m.role,
        group: "People" as const,
        icon: <User />,
        run: go(`/leadership/#${slug(m.name)}`),
      })),
      ...sponsors.map((s) => ({ id: s.name, label: s.name, hint: "Sponsor", group: "Sponsors" as const, icon: <Buildings />, run: go("/sponsors/") })),
      {
        id: "copy-email",
        label: "Copy our email",
        hint: org.email,
        group: "Actions",
        icon: <CopySimple />,
        run: () => {
          navigator.clipboard.writeText(org.email).then(
            () => setNote("Email copied"),
            () => setNote(org.email),
          );
        },
      },
      { id: "packet", label: "Sponsorship packet", hint: "Google Drive", group: "Actions", icon: <FileText />, run: visit(org.sponsorPacket) },
      { id: "alumni", label: "Alumni form", hint: "Google Forms", group: "Actions", icon: <ArrowSquareOut />, run: visit(org.alumniForm) },
      { id: "instagram", label: "Instagram", hint: "@_hsbse", group: "Actions", icon: <At />, run: visit(org.instagram) },
      { id: "linkedin", label: "LinkedIn", hint: "harvardsbse", group: "Actions", icon: <At />, run: visit(org.linkedin) },
    ];
  }, [onClose, router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return items;

    return items.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    scroller.lenis?.stop();
    inputRef.current?.focus();
    const previous = document.activeElement;

    return () => {
      scroller.lenis?.start();

      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(results.length - 1, i + 1));
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    }

    if (e.key === "Enter") results[active]?.run();
  };

  let lastGroup = "";

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Quick find"
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-[0_30px_80px_rgb(0_0_0/0.6)]"
        initial={reduce ? false : { y: 16, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={reduce ? undefined : { y: 8, scale: 0.98 }}
        transition={{ duration: 0.3, ease: easeOut }}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <MagnifyingGlass size={18} className="text-muted" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setNote("");
            }}
            placeholder="Search pages, people, sponsors"
            aria-label="Search the site"
            role="combobox"
            aria-expanded="true"
            aria-controls="quick-find-list"
            aria-activedescendant={results[active] ? `qf-${active}` : undefined}
            className="h-14 flex-1 bg-transparent text-base text-text outline-none placeholder:text-muted"
          />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-xs text-muted">Esc</kbd>
        </div>
        <ul ref={listRef} id="quick-find-list" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
          {results.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">
              Nothing matches “{query}”. Try a name, a page, or “email”.
            </li>
          ) : (
            results.map((item, i) => {
              const header = item.group !== lastGroup ? item.group : null;
              lastGroup = item.group;

              return (
                <li key={item.id} role="presentation">
                  {header ? <div className="px-3 pt-3 pb-1 font-mono text-xs text-muted">{header}</div> : null}
                  <div
                    id={`qf-${i}`}
                    role="option"
                    aria-selected={i === active}
                    data-index={i}
                    onMouseMove={() => setActive(i)}
                    onClick={item.run}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      i === active ? "bg-gold text-ink" : "text-text"
                    }`}
                  >
                    <span aria-hidden className="text-base">
                      {item.icon}
                    </span>
                    <span className="flex-1 font-medium">{item.label}</span>
                    <span className={i === active ? "text-ink/70" : "text-muted"}>{item.hint}</span>
                  </div>
                </li>
              );
            })
          )}
        </ul>
        <div className="flex justify-between border-t border-line px-4 py-2.5 font-mono text-xs text-muted" aria-live="polite">
          <span>{note || "↑ ↓ to move, Enter to open"}</span>
          <span>⌘K</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
