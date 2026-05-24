"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useState } from "react";
import { content } from "@/lib/content";

export default function Faq() {
  const reduce = useReducedMotion();
  const { heading, items } = content.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-36 border-b border-rule">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">07 · FAQ</span>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.6rem,6vw,5rem)] text-ink"
            >
              {heading}
            </motion.h2>
          </div>
        </div>

        <ul className="border-t border-rule">
          {items.map((q, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`ss-faq-${i}`}
                  className="w-full text-left py-6 md:py-8 grid grid-cols-12 gap-3 items-baseline transition-colors hover:bg-bg-section/40 px-3 -mx-3"
                >
                  <span className="col-span-2 md:col-span-1 mono text-[0.78rem] tracking-[0.16em] text-accent">
                    0{i + 1}
                  </span>
                  <span className="col-span-9 md:col-span-10 display text-[1.4rem] md:text-[1.8rem] text-ink leading-tight">
                    {q.question}
                  </span>
                  <span aria-hidden className={`col-span-1 text-right text-accent transition-transform text-[1.2rem] ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`ss-faq-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-3 pb-7 md:pb-8">
                        <div className="col-span-12 md:col-start-2 md:col-span-10">
                          <p className="font-sans text-[1.02rem] leading-[1.65] text-ink/85 max-w-[62ch]">
                            {q.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
