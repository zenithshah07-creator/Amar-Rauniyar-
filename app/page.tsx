import type { Metadata } from "next";
import Link from "next/link";

import PhotoPanel from "@/components/PhotoPanel";
import ResumeButton from "@/components/ResumeButton";
import ServiceCard from "@/components/ServiceCard";
import { about, pageMeta, services, site } from "@/content/site";

export const metadata: Metadata = {
  title: pageMeta.home.title,
  description: pageMeta.home.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="shell pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="fade-rise">
            <p className="eyebrow">{site.roleLine}</p>
            <h1 className="mt-5 text-[clamp(2.6rem,7.5vw,4.4rem)] uppercase leading-[1.03]">
              Hi, I&apos;m Amar Rauniyar
            </h1>
            <p className="mt-6 max-w-xl text-lg">{site.intro}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <ResumeButton />
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="eyebrow">Based in</dt>
                <dd className="mt-2 text-ink">{site.location}</dd>
              </div>
              <div>
                <dt className="eyebrow">Experience</dt>
                <dd className="mt-2 text-ink">7 years teaching computers</dd>
              </div>
              <div>
                <dt className="eyebrow">Looking for</dt>
                <dd className="mt-2 text-ink">IT support &amp; business roles</dd>
              </div>
            </dl>
          </div>

          <div className="fade-rise [animation-delay:120ms]">
            <PhotoPanel />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Strengths */}
      <section
        className="shell pb-14 sm:pb-20"
        aria-labelledby="strengths-title"
      >
        <div className="max-w-2xl">
          <p className="eyebrow">What I do</p>
          <h2
            id="strengths-title"
            className="mt-4 text-[clamp(2rem,4.5vw,2.9rem)] uppercase leading-[1.1]"
          >
            Three strengths I bring to every team
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* --------------------------------------------------- About preview */}
      <section className="border-y border-line bg-surface">
        <div className="shell grid gap-10 py-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,2.9rem)] uppercase leading-[1.1]">
              From the classroom to business development
            </h2>
            <p className="mt-5 max-w-xl text-lg">
              Seven years as a Computer Teacher and Head of Department in
              Kathmandu, then business development in Doha, Qatar. Today I live
              in Revere, Massachusetts.
            </p>
            <Link href="/about" className="btn btn-outline mt-8">
              More about me
            </Link>
          </div>

          <ul className="grid gap-3 self-start">
            {about.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 rounded-2xl border border-line bg-canvas px-5 py-4 text-ink/85"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ CTA */}
      <section className="shell py-14 sm:py-20">
        <div className="rounded-3xl bg-brand px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="eyebrow text-white/75">Next step</p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.2rem)] uppercase leading-[1.08] text-white">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            {site.availability}
          </p>
          <Link href="/contact" className="btn btn-light mt-8">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
