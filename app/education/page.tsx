import type { Metadata } from "next";

import PageIntro from "@/components/PageIntro";
import { education, pageMeta } from "@/content/site";

export const metadata: Metadata = {
  title: pageMeta.education.title,
  description: pageMeta.education.description,
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <>
      <PageIntro
        label="Education"
        title="Education"
        lead="Four degrees, across rural development, law, information management and education."
      />

      <section className="border-t border-line bg-surface">
        <div className="shell py-14 sm:py-20">
          <ul className="grid gap-5 sm:grid-cols-2">
            {education.map((item) => (
              <li
                key={item.degree}
                className="flex flex-col rounded-3xl border border-line bg-canvas p-7"
              >
                <p className="eyebrow">
                  <span className="placeholder">{item.institution}</span>
                  {" · "}
                  <span className="placeholder">{item.year}</span>
                </p>
                <h2 className="mt-4 text-2xl leading-snug">{item.degree}</h2>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-2xl text-sm">
            University names and years are still placeholders — add them in{" "}
            <code>content/site.ts</code> before publishing.
          </p>
        </div>
      </section>
    </>
  );
}
