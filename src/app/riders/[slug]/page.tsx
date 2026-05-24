import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { business } from "@/lib/business";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.riders.people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const person = content.riders.people.find((p) => p.slug === slug);
  if (!person) return {};
  return {
    title: `${person.name} — ${business.name}`,
    description: person.bio,
  };
}

export default async function RiderPage({ params }: Params) {
  const { slug } = await params;
  const person = content.riders.people.find((p) => p.slug === slug);
  if (!person) return notFound();
  const others = content.riders.people.filter((p) => p.slug !== slug);

  return (
    <>
      <Nav />
      <main className="flex-grow">
        <article className="pt-10 md:pt-14 pb-20 md:pb-28 border-b border-rule">
          <div className="max-w-[1440px] mx-auto px-5 md:px-8">
            <div className="flex items-center gap-3 mb-12 mono text-[0.72rem] tracking-[0.16em] uppercase text-ink-muted">
              <Link href="/" className="hover:text-accent transition-colors">{business.name.toLowerCase()}</Link>
              <span aria-hidden>/</span>
              <Link href="/#riders" className="hover:text-accent transition-colors">Riders</Link>
              <span aria-hidden>/</span>
              <span className="text-accent">{person.name}</span>
            </div>

            <div className="grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[4/5] bg-bg-elev overflow-hidden border border-rule">
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 mono text-[0.7rem] tracking-[0.18em] bg-accent text-on-accent px-2 py-1 uppercase">
                    ▸ {person.city}
                  </span>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-px bg-rule border border-rule">
                  {person.stats.map((s) => (
                    <div key={s.label} className="bg-bg-section p-4">
                      <dt className="label">{s.label}</dt>
                      <dd className="mono text-[1.1rem] text-ink mt-1">{s.value}</dd>
                    </div>
                  ))}
                </dl>

                <h2 className="label mt-8 mb-3">Bikes</h2>
                <ul className="flex flex-wrap gap-2">
                  {person.bikes.map((b) => (
                    <li key={b} className="mono text-[0.78rem] tracking-[0.14em] uppercase border border-rule bg-bg-section text-ink px-3 py-1.5">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 md:col-span-7 md:pl-6">
                <span className="mono text-[0.78rem] tracking-[0.16em] uppercase text-accent">{person.role}</span>
                <h1 className="display text-[clamp(2.8rem,7vw,5.5rem)] text-ink leading-[0.92] mt-4">
                  {person.name}
                </h1>

                <div className="mt-10 space-y-5">
                  {person.bioLong.map((p, i) => (
                    <p key={i} className="font-sans text-[1.05rem] leading-[1.7] text-ink/85">{p}</p>
                  ))}
                </div>

                <div className="mt-12">
                  <h2 className="label mb-5">Routes</h2>
                  <ul className="border border-rule">
                    {person.routes.map((r, i) => (
                      <li key={r.name} className={`p-5 ${i < person.routes.length - 1 ? "border-b border-rule" : ""}`}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="display text-[1.4rem] text-ink">{r.name}</span>
                          <span className="mono text-[0.85rem] text-accent">{r.distance}</span>
                        </div>
                        <p className="mt-1 font-sans text-[0.92rem] text-ink-muted">{r.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 pt-8 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/#riders"
                    className="mono text-[0.78rem] tracking-[0.14em] uppercase text-ink hover:text-accent transition-colors"
                  >
                    ← All riders
                  </Link>
                  <a
                    href="/#join"
                    className="inline-flex items-center gap-2 bg-accent text-on-accent px-5 py-3 font-medium hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_var(--color-ink)] transition-all"
                  >
                    Join the collective →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section className="py-16 md:py-24 bg-bg-section">
            <div className="max-w-[1440px] mx-auto px-5 md:px-8">
              <h2 className="label mb-10">More riders</h2>
              <ul className="grid grid-cols-12 gap-x-6 gap-y-10">
                {others.map((o) => (
                  <li key={o.slug} className="col-span-12 sm:col-span-6 lg:col-span-4">
                    <Link href={`/riders/${o.slug}`} className="group block">
                      <div className="relative aspect-[4/3] bg-bg-elev overflow-hidden border border-rule">
                        <Image
                          src={o.image.src}
                          alt={o.image.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <h3 className="mt-4 display text-[1.4rem] text-ink">{o.name}</h3>
                      <p className="mt-1 mono text-[0.75rem] tracking-[0.16em] uppercase text-accent">{o.role}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
