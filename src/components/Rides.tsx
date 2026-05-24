"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

const STATUS_STYLE = {
  open: { label: "OPEN", className: "bg-accent text-on-accent" },
  full: { label: "FULL", className: "border border-rule text-ink-muted" },
  members: { label: "MEMBERS", className: "border border-accent text-accent" },
} as const;

export default function Rides() {
  const reduce = useReducedMotion();
  const { section, heading, intro, entries } = content.rides;
  return (
    <section id="rides" className="py-24 md:py-36 border-b border-rule">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section} · RIDES</span>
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
                w === "free." ? (
                  <span key={i} className="text-accent italic">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="mt-7 max-w-[58ch] font-sans text-[1.05rem] leading-[1.7] text-ink/85">{intro}</p>
          </div>
        </div>

        <div className="border border-rule overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead className="bg-bg-section">
              <tr className="mono text-[0.7rem] tracking-[0.16em] uppercase text-ink-muted">
                <th className="text-left p-4">Day</th>
                <th className="text-left p-4">Date</th>
                <th className="text-left p-4">Time</th>
                <th className="text-left p-4">Ride</th>
                <th className="text-left p-4 hidden md:table-cell">Distance</th>
                <th className="text-left p-4 hidden lg:table-cell">Pace</th>
                <th className="text-left p-4 hidden xl:table-cell">Meetup</th>
                <th className="text-right p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e, i) => {
                const s = STATUS_STYLE[e.status];
                return (
                  <motion.tr
                    key={i}
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="border-t border-rule hover:bg-bg-section/60 transition-colors group"
                  >
                    <td className="p-4 display text-[1.1rem] text-ink">{e.day}</td>
                    <td className="p-4 mono text-[0.85rem] text-ink-muted">{e.date}</td>
                    <td className="p-4 mono text-[0.95rem] text-ink">{e.time}</td>
                    <td className="p-4 font-sans text-[1.05rem] text-ink font-medium">
                      {e.ride}
                      {e.status !== "full" && (
                        <span aria-hidden className="ml-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                          →
                        </span>
                      )}
                    </td>
                    <td className="p-4 mono text-[0.9rem] text-ink hidden md:table-cell">{e.distance}</td>
                    <td className="p-4 mono text-[0.9rem] text-ink-muted hidden lg:table-cell">{e.pace}</td>
                    <td className="p-4 font-sans text-[0.9rem] text-ink-muted hidden xl:table-cell">{e.meetup}</td>
                    <td className="p-4 text-right">
                      <span className={`mono text-[0.7rem] tracking-[0.16em] uppercase px-2.5 py-1 ${s.className}`}>
                        {s.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
