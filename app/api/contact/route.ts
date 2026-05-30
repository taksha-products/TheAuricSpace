import { NextResponse } from "next/server";
import { resend, CONTACT_EMAIL } from "@/lib/resend";
import ContactEmail from "@/emails/ContactEmail";

const SERVICES = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
  "Renovation",
  "Architecture & Planning",
  "Landscaping",
  "Other",
] as const;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  city?: unknown;
  message?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value: string): boolean {
  // Pragmatic email check — RFC-strict regexes are overkill for a contact form.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidService(value: unknown): value is (typeof SERVICES)[number] {
  return (
    typeof value === "string" &&
    (SERVICES as readonly string[]).includes(value)
  );
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body." },
      { status: 400 }
    );
  }

  const { name, email, phone, service, city, message } = payload;

  if (
    !isNonEmptyString(name) ||
    !isNonEmptyString(email) ||
    !isNonEmptyString(phone) ||
    !isNonEmptyString(message)
  ) {
    return NextResponse.json(
      { error: "Name, phone, email and message are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!isValidService(service)) {
    return NextResponse.json(
      { error: "Please select a valid service." },
      { status: 400 }
    );
  }

  const trimmedCity = isNonEmptyString(city) ? city.trim() : "";

  try {
    const { error } = await resend.emails.send({
      from: "The Auric Space <noreply@theauricspace.com>",
      to: [CONTACT_EMAIL],
      replyTo: email.trim(),
      subject: `New enquiry from ${name.trim()} — ${service}`,
      react: ContactEmail({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service,
        city: trimmedCity,
        message: message.trim(),
      }),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Unknown error sending email.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
