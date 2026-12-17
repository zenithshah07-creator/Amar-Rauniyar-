import type { Metadata } from "next";

import PageIntro from "@/components/PageIntro";
import { education, isPlaceholder, pageMeta } from "@/content/site";

export const metadata: Metadata = {
  title: pageMeta.education.title,
  description: pageMeta.education.description,
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  const hasPlaceholders = education.some(
    (item) => isPlaceholder(item.institution) || isPlaceholder(item.year)
  );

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
                  <span
                    className={
                      isPlaceholder(item.institution) ? "placeholder" : undefined
                    }
                  >
                    {item.institution}
                  </span>
                  {" · "}
                  <span
                    className={
                      isPlaceholder(item.year) ? "placeholder" : undefined
                    }
                  >
                    {item.year}
                  </span>
                </p>
                <h2 className="mt-4 text-2xl leading-snug">{item.degree}</h2>
              </li>
            ))}
          </ul>

          {hasPlaceholders ? (
            <p className="mt-8 max-w-2xl text-sm">
              Some education details are still placeholders — update them in{" "}
              <code>content/site.ts</code> before publishing.
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
