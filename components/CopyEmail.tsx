"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { isPlaceholder, site } from "@/content/site";

/** Email address with a copy-to-clipboard button. */
export default function CopyEmail({ value = site.email }: { value?: string }) {
  const [copied, setCopied] = useState(false);
  const isPending = isPlaceholder(value);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked by the browser — the address is still selectable.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {isPending ? (
        <span className="placeholder text-lg">{value}</span>
      ) : (
        <>
          <a
            href={`mailto:${value}`}
            className="text-lg text-ink transition-colors hover:text-brand"
          >
            {value}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy"}
            <span className="sr-only"> email address</span>
          </button>
        </>
      )}
    </div>
  );
}
