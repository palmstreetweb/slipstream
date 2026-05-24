"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/lib/content";
import Marquee from "./Marquee";

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-8 md:pt-14 pb-0"
    >
      {/* Top marquee */}
      <div className="display text-[2.6rem] md:text-[3.4rem] text-ink/15 leading-none border-b border-rule py-3">
        <Marquee items={content.hero.marqueeWords} />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-8 pt-14 md:pt-20">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mono text-[0.78rem] tracking-[0.18em] uppercase text-accent mb-6"
        >
          ▸ {content.hero.eyebrow}
        </motion.p>

        {/* Big stacked headline */}
        <h1 className="display text-[clamp(4.5rem,16vw,15rem)] text-ink uppercase">
          {content.hero.headline.map((line, i) => (
            <motion.span
              key={i}
              initial={reduce ? false : { opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
              className={`block ${i === 1 ? "text-accent italic" : ""} ${i === 2 ? "text-right" : ""}`}
              style={{ marginLeft: i === 1 ? "0.5em" : 0 }}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mt-10 md:mt-14 items-end">
          <div className="col-span-12 lg:col-span-6">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="font-sans text-[1.1rem] md:text-[1.2rem] leading-[1.6] text-ink/85 max-w-xl"
            >
              {content.hero.sublede}
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#fleet"
                className="group inline-flex items-center gap-3 bg-accent text-on-accent text-[0.95rem] font-medium px-7 py-4 hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_var(--color-ink)] transition-all"
              >
                See the fleet
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#join"
                className="inline-flex items-center gap-2 border border-rule text-ink text-[0.95rem] font-medium px-7 py-4 hover:border-accent hover:text-accent transition-colors"
              >
                Join the collective
              </a>
            </motion.div>
          </div>

          {/* Image */}
          <div className="col-span-12 lg:col-span-6">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] bg-bg-section overflow-hidden border border-rule"
            >
              <motion.div className="absolute inset-0" style={{ y: imageY }}>
                <Image
                  src={content.hero.image.src}
                  alt={content.hero.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-bg/30 to-transparent" />
              <span className="absolute top-4 left-4 mono text-[0.66rem] tracking-[0.18em] bg-accent text-on-accent px-2 py-1 uppercase">
                ▸ Live · ride 1402
              </span>
            </motion.div>
          </div>
        </div>

        {/* Counters */}
        <motion.dl
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-rule border border-rule mt-16 md:mt-24"
        >
          {content.hero.counters.map((c) => (
            <motion.div
              key={c.label}
              variants={{
                hidden: reduce ? {} : { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="bg-bg p-5 md:p-7"
            >
              <dt className="label">{c.label}</dt>
              <dd className="display text-[2.4rem] md:text-[3rem] text-ink mt-2 flex items-baseline">
                {c.value}
                {c.suffix && <span className="mono text-accent text-[0.9rem] ml-2">{c.suffix}</span>}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>

      {/* Bottom marquee */}
      <div className="display text-[2.6rem] md:text-[3.4rem] text-accent/30 leading-none border-y border-rule py-3 mt-16 md:mt-24">
        <Marquee items={["RIDE TOGETHER ●", "RIDE OFTEN ●", "RIDE ELECTRIC ●", "EVERY WEEK ●", "ALWAYS FREE ●", "PORTLAND OR ●"]} reverse />
      </div>
    </section>
  );
}
