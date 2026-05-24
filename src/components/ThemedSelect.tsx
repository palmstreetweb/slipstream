"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ThemedSelectOption = { value: string; label: string; description?: string };

type Props = {
  id?: string;
  label: string;
  options: ThemedSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  name?: string;
};

export default function ThemedSelect({ id, label, options, value, onChange, placeholder = "Select", name }: Props) {
  const reactId = useId();
  const triggerId = id ?? `tsel-${reactId}`;
  const listboxId = `${triggerId}-list`;
  const labelId = `${triggerId}-label`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => {
    const i = options.findIndex((o) => o.value === value);
    return i >= 0 ? i : 0;
  });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (
        listRef.current?.contains(e.target as Node) ||
        triggerRef.current?.contains(e.target as Node)
      ) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [open, activeIndex]);

  const commit = (i: number) => {
    const o = options[i];
    if (!o) return;
    onChange(o.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      open ? setActiveIndex((i) => Math.min(options.length - 1, i + 1)) : setOpen(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      open ? setActiveIndex((i) => Math.max(0, i - 1)) : setOpen(true);
    } else if (e.key === "Home") { e.preventDefault(); if (open) setActiveIndex(0); }
    else if (e.key === "End") { e.preventDefault(); if (open) setActiveIndex(options.length - 1); }
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open ? commit(activeIndex) : setOpen(true);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div className="relative">
      <label id={labelId} htmlFor={triggerId} className="label block mb-2">{label}</label>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={`${labelId} ${triggerId}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onKey}
        className={`w-full text-left bg-bg-elev border border-rule px-4 py-3.5 text-[0.98rem] text-ink flex items-center justify-between gap-3 transition-colors hover:border-accent/60 ${
          open ? "border-accent" : ""
        }`}
      >
        <span className={selected ? "text-ink" : "text-ink-muted"}>
          {selected ? selected.label : placeholder}
        </span>
        <span aria-hidden className={`text-accent transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="absolute z-30 left-0 right-0 mt-2 bg-bg-elev border border-rule shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] max-h-72 overflow-auto"
          >
            {options.map((o, i) => {
              const sel = o.value === value;
              const act = i === activeIndex;
              return (
                <li
                  key={o.value}
                  data-index={i}
                  role="option"
                  aria-selected={sel}
                  onClick={() => commit(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`px-4 py-3 cursor-pointer border-b border-rule/60 last:border-b-0 transition-colors ${
                    act ? "bg-bg-section" : ""
                  }`}
                >
                  <div className={`text-[0.98rem] flex items-center gap-3 ${sel ? "text-accent" : "text-ink"}`}>
                    <span aria-hidden className={sel || act ? "text-accent" : "text-ink-muted"}>▸</span>
                    <span>{o.label}</span>
                  </div>
                  {o.description && (
                    <p className="mt-1 ml-6 font-sans text-[0.85rem] text-ink-muted leading-[1.5]">
                      {o.description}
                    </p>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
