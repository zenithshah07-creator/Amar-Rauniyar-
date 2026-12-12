import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-[clamp(2.4rem,7vw,4rem)] uppercase leading-[1.05]">
        Page not found
      </h1>
      <p className="mt-5 max-w-md text-lg">
        That page isn&apos;t here. The links below will get you back on track.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/contact" className="btn btn-outline">
          Contact me
        </Link>
      </div>
    </section>
  );
}
