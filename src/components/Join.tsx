"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import ThemedSelect from "./ThemedSelect";

export default function Join() {
  const reduce = useReducedMotion();
  const { section, heading, intro, membershipLevels, rideStyles, bikeStatus } = content.join;

  const [membership, setMembership] = useState(membershipLevels[1].value);
  const [ride, setRide] = useState(rideStyles[0].value);
  const [bike, setBike] = useState(bikeStatus[0].value);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [done, setDone] = useState(false);

  const validate = () => {
    const e: { [k: string]: string } = {};
    if (!name.trim()) e.name = "Name required.";
    if (!email.trim()) e.email = "Email required.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "That email looks off.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setDone(true);
  };

  return (
    <section id="join" className="py-24 md:py-36 border-b border-rule">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section} · JOIN</span>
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

        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          {/* Membership level cards */}
          <div className="col-span-12 lg:col-span-4">
            <h3 className="label mb-5">Membership levels</h3>
            <ul className="space-y-3">
              {membershipLevels.map((m) => (
                <li key={m.value}>
                  <button
                    type="button"
                    onClick={() => setMembership(m.value)}
                    className={`w-full text-left p-5 border transition-all ${
                      membership === m.value
                        ? "border-accent bg-accent/10"
                        : "border-rule bg-bg-section hover:border-accent/40"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <span className="display text-[1.3rem] text-ink">{m.label}</span>
                      <span aria-hidden className={`text-accent ${membership === m.value ? "" : "opacity-0"}`}>●</span>
                    </span>
                    {m.description && (
                      <span className="mt-2 block font-sans text-[0.92rem] text-ink-muted leading-[1.45]">
                        {m.description}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="col-span-12 lg:col-span-8 lg:pl-6 lg:border-l lg:border-rule">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="ok"
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-12"
                >
                  <span className="mono text-[0.78rem] tracking-[0.18em] uppercase text-accent">
                    ▸ MEMBER #613 · LOGGED
                  </span>
                  <h3 className="mt-4 display text-[2.6rem] md:text-[3.2rem] text-ink">
                    Welcome to the slipstream.
                  </h3>
                  <p className="mt-5 font-sans text-[1.05rem] leading-[1.65] text-ink/85 max-w-[52ch]">
                    Thank you, {name.split(" ")[0]}. The shop will write to <span className="text-accent">{email}</span> within a day with the rides calendar and how to find us on SE Division. The Sunday social leaves at 11.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setName(""); setEmail(""); setNotes("");
                      setErrors({});
                    }}
                    className="mt-8 inline-flex items-center gap-2 bg-accent text-on-accent px-6 py-3.5 font-medium hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_var(--color-ink)] transition-all"
                  >
                    Add another rider →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                  aria-label="Join the collective"
                  className="grid grid-cols-12 gap-x-6 gap-y-7"
                >
                  <div className="col-span-12 md:col-span-6">
                    <ThemedSelect label="Ride style" value={ride} onChange={setRide} options={rideStyles} name="ride" />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <ThemedSelect label="Bike status" value={bike} onChange={setBike} options={bikeStatus} name="bike" />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <label htmlFor="j-name" className="label block mb-2">Name</label>
                    <input
                      id="j-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={!!errors.name}
                      placeholder="Kai Tomori"
                      className="w-full bg-bg-elev border border-rule px-4 py-3.5 text-[0.98rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors"
                    />
                    {errors.name && <p className="mt-2 mono text-[0.78rem] tracking-[0.14em] text-accent">{errors.name}</p>}
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <label htmlFor="j-email" className="label block mb-2">Email</label>
                    <input
                      id="j-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!errors.email}
                      placeholder="kai@example.com"
                      className="w-full bg-bg-elev border border-rule px-4 py-3.5 text-[0.98rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors"
                    />
                    {errors.email && <p className="mt-2 mono text-[0.78rem] tracking-[0.14em] text-accent">{errors.email}</p>}
                  </div>
                  <div className="col-span-12">
                    <label htmlFor="j-notes" className="label block mb-2">Anything else?</label>
                    <textarea
                      id="j-notes"
                      rows={5}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Routes you'd like to ride, bike questions, the friend who got you here."
                      className="w-full bg-bg-elev border border-rule px-4 py-3.5 text-[0.98rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors resize-none leading-[1.5]"
                    />
                  </div>
                  <div className="col-span-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-4 border-t border-rule">
                    <p className="mono text-[0.78rem] tracking-[0.14em] uppercase text-ink-muted">
                      Reply within a day. Sunday Social leaves at 11.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 bg-accent text-on-accent px-7 py-4 font-medium hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_var(--color-ink)] transition-all"
                    >
                      Join the collective
                      <span aria-hidden>→</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
