import Link from "next/link";
import { GraduationCap, Handshake, Laptop } from "lucide-react";

import type { Service } from "@/content/site";

const icons = {
  "it-support": Laptop,
  training: GraduationCap,
  "business-development": Handshake,
} as const;

const tones = {
  sage: "bg-sage",
  mist: "bg-mist",
  sand: "bg-sand",
} as const;

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.id as keyof typeof icons] ?? Laptop;

  return (
    <article
      className={`flex flex-col rounded-3xl border border-line p-7 ${tones[service.tone]}`}
    >
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/75 text-brand">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-2xl">{service.name}</h3>
      <p className="mt-3 flex-1 text-[0.97rem] text-ink/80">{service.description}</p>
      <Link
        href={`/services#${service.id}`}
        className="text-link mt-6 inline-flex items-center gap-1.5"
      >
        See what I offer
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
