"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Why() {
  const reduce = useReducedMotion();
  const { section, heading, items } = content.why;
  return (
    <section className="py-24 md:py-36 border-b border-rule">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section} · WHY</span>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.6rem,7vw,6rem)] text-ink"
            >
              {heading.split(" ").map((w, i) =>
                w === "electric." ? (
                  <span key={i} className="text-accent italic">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
          </div>
        </div>

        <ol className="border-t border-rule">
          {items.map((item, i) => (
            <motion.li
              key={item.no}
              initial={reduce ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="border-b border-rule group transition-colors hover:bg-bg-section/40"
            >
              <div className="grid grid-cols-12 gap-x-4 gap-y-3 py-7 md:py-10 items-baseline">
                <div className="col-span-3 md:col-span-2">
                  <span aria-hidden className="mono text-[0.9rem] tracking-[0.18em] text-accent">
                    / {item.no}
                  </span>
                </div>
                <div className="col-span-9 md:col-span-5">
                  <h3 className="display text-[2rem] md:text-[3.2rem] text-ink leading-[0.95] skew-hover">
                    {item.title}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-5 md:pl-6">
                  <p className="font-sans text-[1.05rem] leading-[1.6] text-ink/85 max-w-[44ch]">
                    {item.body}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
