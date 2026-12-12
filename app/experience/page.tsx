import type { Metadata } from "next";

import PageIntro from "@/components/PageIntro";
import ResumeButton from "@/components/ResumeButton";
import { experience, pageMeta } from "@/content/site";

export const metadata: Metadata = {
  title: pageMeta.experience.title,
  description: pageMeta.experience.description,
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        label="Experience"
        title="Where I have worked"
        lead="Twelve years of work in education and business, across three countries. The full details are in the résumé below."
      />

      <section className="border-t border-line bg-surface">
        <div className="shell py-14 sm:py-20">
          <ol className="grid gap-6">
            {experience.map((role) => (
              <li
                key={role.role}
                className="grid gap-6 rounded-3xl border border-line bg-canvas p-7 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12"
              >
                <div>
                  <h2 className="text-[clamp(1.5rem,3vw,1.95rem)] leading-tight">
                    {role.role}
                  </h2>
                  <p className="mt-3 text-ink/85">{role.company}</p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-brand">
                    {role.location}
                  </p>
                  <p className="mt-4 inline-block rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink/80">
                    {role.period}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                    Highlights
                  </h3>
                  <ul className="mt-4 grid gap-3">
                    {role.points.map((point) => (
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
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <ResumeButton variant="primary" />
          </div>
        </div>
      </section>
    </>
  );
}
