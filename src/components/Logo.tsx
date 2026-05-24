import { business } from "@/lib/business";

type LogoProps = { className?: string };

/**
 * Tier-2 wordmark — kinetic skewed type + small chevron accent.
 * The chevron tilts to imply forward motion.
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-baseline gap-2 leading-none ${className}`}
      aria-label={business.name}
    >
      <span className="display text-[1.4rem] md:text-[1.5rem] text-ink leading-none lowercase">
        {business.name.toLowerCase()}
      </span>
      <svg
        aria-hidden
        width="14"
        height="14"
        viewBox="0 0 14 14"
        className="flex-none translate-y-[-2px]"
      >
        <path d="M 1 7 L 7 1 L 13 7" stroke="currentColor" strokeWidth="2.4" fill="none" className="text-accent" strokeLinecap="square" />
      </svg>
    </span>
  );
}
