"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Service() {
  const reduce = useReducedMotion();
  const { section, heading, intro, items } = content.service;
  return (
    <section id="service" className="py-24 md:py-36 border-b border-rule">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-14">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section} · SERVICE</span>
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
                w === "Repair." ? (
                  <span key={i} className="text-accent italic">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="mt-7 max-w-[58ch] font-sans text-[1.05rem] leading-[1.7] text-ink/85">{intro}</p>
          </div>
        </div>

        <ul className="grid grid-cols-12 gap-px bg-rule border border-rule">
          {items.map((s, i) => (
            <motion.li
              key={s.code}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="col-span-12 sm:col-span-6 lg:col-span-4 bg-bg p-6 md:p-8 group hover:bg-bg-elev transition-colors"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="mono text-[0.78rem] tracking-[0.18em] uppercase text-accent">▸ {s.code}</span>
                <span className="mono text-[0.78rem] tracking-[0.14em] uppercase text-ink-muted">{s.duration}</span>
              </div>
              <h3 className="mt-4 display text-[1.6rem] md:text-[1.8rem] text-ink leading-tight">
                {s.name}
              </h3>
              <p className="mt-3 font-sans text-[0.95rem] leading-[1.55] text-ink/80 min-h-[3rem]">
                {s.details}
              </p>
              <p className="mt-5 display text-[1.5rem] text-accent">{s.price}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
