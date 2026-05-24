"use client";

type Props = {
  items: string[];
  className?: string;
  reverse?: boolean;
};

export default function Marquee({ items, className = "", reverse = false }: Props) {
  const repeated = [...items, ...items];
  return (
    <div
      className={`flex overflow-hidden whitespace-nowrap select-none ${className}`}
      aria-hidden
    >
      <div className={`flex shrink-0 gap-12 pr-12 ${reverse ? "marquee-reverse" : "marquee-track"}`}>
        {repeated.map((s, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            {s}
            <span className="text-accent">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
