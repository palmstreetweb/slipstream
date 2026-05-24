"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Logo from "./Logo";
import { content } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-bg/85 backdrop-blur-md border-b border-rule" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-4 md:py-5 flex items-center justify-between gap-6">
          <a href="#top" className="-m-2 p-2">
            <Logo />
          </a>
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {content.nav.links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="font-sans text-[0.92rem] text-ink hover:text-accent transition-colors relative group"
              >
                {l.name}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 bg-accent group-hover:w-full transition-[width] duration-300"
                />
              </a>
            ))}
            <a
              href={content.nav.cta.href}
              className="group inline-flex items-center gap-2 bg-accent text-on-accent text-[0.92rem] font-medium px-5 py-2.5 hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_var(--color-ink)] transition-all"
            >
              {content.nav.cta.name}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </nav>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-2 text-ink"
            aria-expanded={open}
            aria-controls="ss-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="block w-6">
              <span className={`block h-px bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`block h-px bg-ink mt-[5px] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-px bg-ink mt-[5px] transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="ss-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 md:hidden bg-bg"
            initial={reduce ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pt-24 px-6 pb-12 h-full flex flex-col">
              <ul className="flex flex-col gap-4">
                {content.nav.links.map((l, i) => (
                  <li key={l.name} className="border-b border-rule py-3">
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="display text-[2.4rem] text-ink"
                    >
                      <span aria-hidden className="mono text-[0.75rem] tracking-[0.18em] text-accent mr-3 align-text-top">
                        0{i + 1}
                      </span>
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={content.nav.cta.href}
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-between bg-accent text-on-accent px-6 py-4 font-medium"
              >
                {content.nav.cta.name} <span aria-hidden>→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
