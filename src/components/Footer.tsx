import { business } from "@/lib/business";
import { content } from "@/lib/content";
import Logo from "./Logo";
import Marquee from "./Marquee";

const utm = `?utm_source=${encodeURIComponent(
  business.name.toLowerCase().replace(/\s+/g, "-")
)}`;

export default function Footer() {
  const { copyright, statement, links } = content.footer;
  return (
    <footer id="footer" className="relative pt-20 md:pt-24 pb-8">
      {/* Marquee at top of footer */}
      <div className="display text-[2.6rem] md:text-[3.4rem] text-accent/30 leading-none border-y border-rule py-3">
        <Marquee items={["RIDE ELECTRIC ●", "RIDE TOGETHER ●", "ride often ●", "every week ●", "PORTLAND OR ●"]} />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-8 mt-16 md:mt-20">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5">
            <Logo />
            <p className="mt-6 font-sans text-[0.98rem] text-ink/85 max-w-[36ch] leading-[1.55]">
              {business.tagline}
            </p>
            <p className="mt-6 mono text-[0.8rem] tracking-[0.14em] uppercase text-ink-muted leading-[1.65] max-w-[42ch]">
              {statement}
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <h3 className="label mb-4">Shop</h3>
            <ul className="space-y-2 font-sans text-[0.95rem] text-ink">
              <li>{business.address}</li>
              <li className="text-ink-muted">{business.phone}</li>
              <li>
                <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors">
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-4">
            <h3 className="label mb-4">Sections</h3>
            <ul className="space-y-2 font-sans text-[0.95rem] text-ink">
              {content.nav.links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="hover:text-accent transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
            <h3 className="label mt-8 mb-4">Elsewhere</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {business.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[0.95rem] text-ink hover:text-accent transition-colors"
                  >
                    {s.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="display mt-16 md:mt-20 leading-[0.78] tracking-[-0.05em] text-[24vw] md:text-[18rem] text-ink/[0.08] select-none"
        >
          slipstream
        </div>

        <div className="border-t border-rule mt-6 pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p className="mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-muted">{copyright}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 mono text-[0.72rem] tracking-[0.14em] uppercase text-ink-muted">
            {links.map((l) => (
              <li key={l.name}>
                <a href={l.href} className="hover:text-accent transition-colors">{l.name}</a>
              </li>
            ))}
            <li>
              <a
                href={`https://palmstreetweb.design${utm}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Website by Palm Street Web ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
