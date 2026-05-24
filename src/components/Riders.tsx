"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Riders() {
  const reduce = useReducedMotion();
  const { section, heading, intro, people } = content.riders;
  return (
    <section id="riders" className="py-24 md:py-36 border-b border-rule bg-bg-section">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section} · RIDERS</span>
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
                w === "collective." ? (
                  <span key={i} className="text-accent italic">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="mt-7 max-w-[58ch] font-sans text-[1.05rem] leading-[1.7] text-ink/85">{intro}</p>
          </div>
        </div>

        <ul className="grid grid-cols-12 gap-x-6 gap-y-12">
          {people.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="col-span-12 sm:col-span-6 lg:col-span-3"
            >
              <Link href={`/riders/${p.slug}`} className="group block focus:outline-none">
                <div className="relative aspect-[4/5] bg-bg-elev overflow-hidden border border-rule">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 mono text-[0.66rem] tracking-[0.18em] bg-accent text-on-accent px-2 py-1 uppercase">
                    ▸ {p.stats[0].value}
                  </span>
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg via-bg/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute bottom-3 right-3 font-sans text-[0.85rem] text-on-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    View profile →
                  </span>
                </div>
                <h3 className="mt-5 display text-[1.6rem] text-ink leading-tight">{p.name}</h3>
                <p className="mt-1 mono text-[0.75rem] tracking-[0.16em] uppercase text-accent">
                  {p.role}
                </p>
                <p className="mt-3 font-sans text-[0.95rem] leading-[1.55] text-ink/80">{p.bio}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.bikes.map((b) => (
                    <span key={b} className="mono text-[0.65rem] tracking-[0.12em] uppercase border border-rule text-ink-muted px-1.5 py-0.5">
                      {b}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
