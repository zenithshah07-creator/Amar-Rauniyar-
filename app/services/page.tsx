import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import PageIntro from "@/components/PageIntro";
import { pageMeta, services } from "@/content/site";

export const metadata: Metadata = {
  title: pageMeta.services.title,
  description: pageMeta.services.description,
  alternates: { canonical: "/services" },
};

const tones = {
  sage: "bg-sage",
  mist: "bg-mist",
  sand: "bg-sand",
} as const;

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Services"
        title="What I do"
        lead="Three areas of work. Pick the one that matches what you need and send me a note — the form already knows the topic."
      />

      <section className="shell pb-14 sm:pb-20">
        <div className="grid gap-6">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className={`scroll-mt-28 grid gap-8 rounded-3xl border border-line p-7 sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-14 ${tones[service.tone]}`}
            >
              <div>
                <p className="eyebrow">
                  Service {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-[clamp(1.85rem,4vw,2.6rem)] uppercase leading-[1.1]">
                  {service.name}
                </h2>
                <p className="mt-5 text-lg text-ink/85">{service.description}</p>

                <Link
                  href={`/contact?service=${service.id}`}
                  className="btn btn-dark mt-8"
                >
                  Ask about this
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl bg-white/70 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl">How I can help</h3>
                  <span className="rounded-full border border-dashed border-brand/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                    [Owner to confirm]
                  </span>
                </div>

                <ul className="mt-5 grid gap-3">
                  {service.help.map((point) => (
                    <li key={point} className="flex gap-3 text-ink/85">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                      />
                      <span>
                        {point}{" "}
                        <span className="text-sm text-brand/80">
                          [OWNER TO CONFIRM]
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
