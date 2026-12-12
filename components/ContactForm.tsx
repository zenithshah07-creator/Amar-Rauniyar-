"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, Send } from "lucide-react";

import { serviceOptions } from "@/content/site";

type Status = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "email" | "service" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

type FormState = {
  name: string;
  email: string;
  service: string;
  message: string;
  /** Spam trap — humans never see or fill this in. */
  company: string;
};

const EMPTY: FormState = {
  name: "",
  email: "",
  service: "",
  message: "",
  company: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const inputClass =
  "w-full rounded-xl border border-line bg-canvas px-4 py-3 text-ink transition-colors placeholder:text-muted/60 focus:border-brand focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-brand";

const errorInputClass = "border-alert focus-visible:outline-alert";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-ink"
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";

  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [lastRequestedService, setLastRequestedService] = useState<string | null>(
    null,
  );
  const formRef = useRef<HTMLFormElement>(null);

  // A service chosen on the Services page arrives in the query string. The
  // state is adjusted during render when it changes, so no effect is needed.
  if (requestedService !== lastRequestedService) {
    setLastRequestedService(requestedService);
    if (
      requestedService &&
      serviceOptions.some((option) => option.value === requestedService)
    ) {
      setForm((current) => ({ ...current, service: requestedService }));
    }
  }

  const update = (field: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) =>
      current[field as FieldName] ? { ...current, [field]: undefined } : current,
    );
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (form.name.trim().length < 2) {
      next.name = "Please tell me your name.";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.service) {
      next.service = "Please choose what this is about.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please add a little more detail (10 characters or more).";
    }

    return next;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "sending") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      setStatus("error");
      setStatusMessage("Please check the highlighted fields and try again.");
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setStatusMessage(
          data?.error ??
            "Something went wrong and the message was not sent. Please email me directly.",
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        "Thanks — your message is on its way. I'll reply as soon as I can.",
      );
      setForm(EMPTY);
      formRef.current?.reset();
    } catch {
      setStatus("error");
      setStatusMessage(
        "The message could not be sent because the connection dropped. Please email me directly.",
      );
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${inputClass} ${errors.name ? errorInputClass : ""}`}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputClass} ${errors.email ? errorInputClass : ""}`}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="service" label="What is this about?" error={errors.service}>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={update("service")}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={`${inputClass} ${errors.service ? errorInputClass : ""}`}
          >
            <option value="">Choose one…</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={form.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputClass} resize-y ${errors.message ? errorInputClass : ""}`}
          />
        </Field>
      </div>

      {/* Spam trap — hidden from people, tempting to bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={update("company")}
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send message
            </>
          )}
        </button>

        <p role="status" aria-live="polite" className="text-sm text-muted">
          {status === "success" ? statusMessage : null}
        </p>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-alert/40 bg-alert/5 px-4 py-3 text-sm text-alert"
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
