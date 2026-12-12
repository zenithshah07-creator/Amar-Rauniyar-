import { NextResponse } from "next/server";
import { Resend } from "resend";

import { isPlaceholder, serviceLabel, site } from "@/content/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const asString = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "That request could not be read. Please try again." },
      { status: 400 },
    );
  }

  const name = asString(body.name);
  const email = asString(body.email);
  const service = asString(body.service);
  const message = asString(body.message);
  const honeypot = asString(body.company);

  // Spam trap: a bot filled in the hidden field. Pretend it worked and send
  // nothing at all.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please tell me your name." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!service) {
    return NextResponse.json(
      { ok: false, error: "Please choose what your message is about." },
      { status: 400 },
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please add a little more detail." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to =
    process.env.CONTACT_TO_EMAIL ||
    (isPlaceholder(site.email) ? "" : site.email);

  if (!apiKey || !to) {
    // Not configured yet — say so plainly instead of pretending it worked.
    return NextResponse.json(
      {
        ok: false,
        error:
          "The contact form is not set up yet. Please email me directly at the address on this page.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>";

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio enquiry — ${serviceLabel(service)} — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${serviceLabel(service)}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend send failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "The message could not be sent just now. Please email me directly.",
        },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Resend request failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "The message could not be sent just now. Please email me directly.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
