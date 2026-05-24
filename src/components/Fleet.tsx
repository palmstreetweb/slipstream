"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Fleet() {
  const reduce = useReducedMotion();
  const { section, heading, intro, items } = content.fleet;
  return (
    <section id="fleet" className="py-24 md:py-36 border-b border-rule bg-bg-section">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section} · FLEET</span>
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
                w === "fleet." ? (
                  <span key={i} className="text-accent italic">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="mt-7 max-w-[58ch] font-sans text-[1.05rem] leading-[1.7] text-ink/85">{intro}</p>
          </div>
        </div>

        <ul className="grid grid-cols-12 gap-x-6 gap-y-10">
          {items.map((b, i) => (
            <motion.li
              key={b.code}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
              className="col-span-12 md:col-span-6 group"
            >
              <article className="bg-bg border border-rule overflow-hidden transition-transform hover:-translate-y-1 hover:border-accent/60">
                <div className="relative aspect-[4/3] bg-bg-elev overflow-hidden">
                  <Image
                    src={b.image.src}
                    alt={b.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 mono text-[0.66rem] tracking-[0.18em] bg-accent text-on-accent px-2 py-1 uppercase">
                    ▸ {b.code}
                  </span>
                  <span className="absolute top-4 right-4 mono text-[0.66rem] tracking-[0.18em] bg-bg/80 backdrop-blur text-ink px-2 py-1 uppercase border border-rule">
                    {b.category}
                  </span>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="display text-[2rem] md:text-[2.4rem] text-ink">{b.name}</h3>
                    <span className="display text-[1.4rem] md:text-[1.6rem] text-accent">{b.price}</span>
                  </div>
                  <p className="mt-3 font-sans text-[1rem] leading-[1.55] text-ink/85 max-w-[42ch]">
                    {b.blurb}
                  </p>
                  <dl className="mt-6 grid grid-cols-4 gap-3 border-t border-rule pt-5">
                    <div><dt className="label">Range</dt><dd className="mono text-[0.95rem] text-ink mt-1">{b.range}</dd></div>
                    <div><dt className="label">Motor</dt><dd className="mono text-[0.95rem] text-ink mt-1">{b.motor.replace(" mid-drive", "").replace(" hub", "")}</dd></div>
                    <div><dt className="label">Weight</dt><dd className="mono text-[0.95rem] text-ink mt-1">{b.weight}</dd></div>
                    <div><dt className="label">Top</dt><dd className="mono text-[0.95rem] text-ink mt-1">{b.topSpeed}</dd></div>
                  </dl>
                  <a
                    href="#join"
                    className="mt-6 inline-flex items-center gap-2 mono text-[0.78rem] tracking-[0.14em] uppercase text-accent group-hover:underline"
                  >
                    Book a demo →
                  </a>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
