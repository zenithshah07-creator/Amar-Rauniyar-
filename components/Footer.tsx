import { cacheLife } from "next/cache";

import { site } from "@/content/site";

/**
 * The copyright year is stable for the life of a deployment, so it is cached
 * rather than re-read on every request (required by Cache Components).
 */
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="bg-ink text-canvas/70">
      <div className="shell flex flex-col gap-3 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-sm uppercase tracking-[0.18em] text-canvas">
          © {year} {site.name}
        </p>
        <p className="text-sm">{site.location}</p>
      </div>
    </footer>
  );
}
