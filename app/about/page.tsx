import type { Metadata } from "next";
import Link from "next/link";

import PageIntro from "@/components/PageIntro";
import { about, pageMeta } from "@/content/site";

export const metadata: Metadata = {
  title: pageMeta.about.title,
  description: pageMeta.about.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title="About me"
        lead="Seven years teaching computers in Kathmandu, then business development in Doha. Now in Massachusetts, looking for IT support and business work."
      />

      {/* Statement */}
      <section className="shell pb-14 sm:pb-20">
        <div className="max-w-3xl">
          <p className="font-display text-[clamp(1.5rem,3.4vw,2.1rem)] leading-[1.45] text-ink">
            {about.statement.map((segment, index) => (
              <span key={index} className={segment.green ? "text-brand" : undefined}>
                {segment.text}
              </span>
            ))}
          </p>
          <p className="mt-7 max-w-2xl text-lg">{about.second}</p>
        </div>
      </section>

      {/* Journey */}
      <section className="border-y border-line bg-surface">
        <div className="shell py-14 sm:py-20">
          <p className="eyebrow">The journey</p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,2.9rem)] uppercase leading-[1.1]">
            Kathmandu, Doha, Massachusetts
          </h2>

          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {about.journey.map((stop) => (
              <li
                key={stop.step}
                className="flex flex-col rounded-3xl border border-line bg-canvas p-7"
              >
                <span className="eyebrow">Step {stop.step}</span>
                <h3 className="mt-3 text-2xl">{stop.place}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-brand">
                  {stop.country}
                </p>
                <p className="mt-4 text-ink/85">{stop.role}</p>
                <p className="mt-2 text-sm text-muted">{stop.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="shell py-14 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-canvas p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-[clamp(1.75rem,4vw,2.4rem)] uppercase leading-[1.1]">
              Let&apos;s work together
            </h2>
            <p className="mt-3 max-w-xl">{about.second}</p>
          </div>
          <Link href="/contact" className="btn btn-primary shrink-0">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
