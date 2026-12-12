type PageIntroProps = {
  /** Small uppercase label above the title, e.g. "ABOUT". */
  label: string;
  /** The page title. */
  title: string;
  /** One or two sentences under the title. */
  lead?: string;
};

/** The heading block shared by every inner page. */
export default function PageIntro({
  label,
  title,
  lead,
}: PageIntroProps) {
  return (
    <section className="shell pt-14 pb-10 sm:pt-20 sm:pb-14">
      <p className="eyebrow fade-rise">{label}</p>
      <h1 className="fade-rise mt-4 text-[clamp(2.4rem,6vw,3.75rem)] uppercase leading-[1.06] [animation-delay:60ms]">
        {title}
      </h1>
      {lead ? (
        <p className="fade-rise mt-6 max-w-2xl text-lg [animation-delay:120ms]">
          {lead}
        </p>
      ) : null}
    </section>
  );
}
