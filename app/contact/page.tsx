import type { Metadata } from "next";
import { Suspense } from "react";
import { FileText, Link, Mail, Phone } from "lucide-react";

import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import PageIntro from "@/components/PageIntro";
import { isPlaceholder, pageMeta, site } from "@/content/site";
import { resumeExists } from "@/lib/files";

export const metadata: Metadata = {
  title: pageMeta.contact.title,
  description: pageMeta.contact.description,
  alternates: { canonical: "/contact" },
};

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-0">
      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-brand">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          {label}
        </p>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const hasPhone = site.phone.trim().length > 0;
  const hasLinkedIn = site.linkedin.trim().length > 0;

  return (
    <>
      <PageIntro
        label="Contact"
        title="Let&apos;s work together"
        lead={site.availability}
      />

      <section className="shell pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Suspense
            fallback={
              <div className="card h-64 animate-pulse bg-surface" aria-hidden="true" />
            }
          >
            <ContactForm />
          </Suspense>

          <aside className="lg:pt-2">
            <h2 className="text-2xl">Other ways to reach me</h2>

            <div className="mt-6">
              <DetailRow icon={Mail} label="Email">
                <CopyEmail />
              </DetailRow>

              {hasPhone ? (
                <DetailRow icon={Phone} label="Phone">
                  {isPlaceholder(site.phone) ? (
                    <span className="placeholder text-lg">{site.phone}</span>
                  ) : (
                    <a
                      href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                      className="text-lg text-ink transition-colors hover:text-brand"
                    >
                      {site.phone}
                    </a>
                  )}
                </DetailRow>
              ) : null}

              {hasLinkedIn ? (
                <DetailRow icon={Link} label="LinkedIn">
                  {isPlaceholder(site.linkedin) ? (
                    <span className="placeholder text-lg">{site.linkedin}</span>
                  ) : (
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-lg text-ink transition-colors hover:text-brand"
                    >
                      View my profile
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </DetailRow>
              ) : null}

              <DetailRow icon={FileText} label="Résumé">
                {resumeExists ? (
                  <a
                    href={site.resumePath}
                    download
                    className="text-lg text-ink transition-colors hover:text-brand"
                  >
                    {site.resumeLabel}
                  </a>
                ) : (
                  <span className="placeholder text-lg">
                    {site.resumeLabel} — coming soon
                  </span>
                )}
              </DetailRow>
            </div>

            <div className="mt-8 rounded-3xl border border-line bg-sage p-6">
              <p className="text-ink/85">
                I am based in {site.location} and work across Greater Boston.
                If you are hiring for IT support or business roles, I would be
                glad to talk.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
