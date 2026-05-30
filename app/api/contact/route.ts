import { NextResponse } from "next/server";
import { CONTACT_EMAIL, getResendClient } from "@/lib/resend";
import { rateLimit } from "@/lib/rateLimit";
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

function sanitize(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}

function clientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return (
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}

export async function POST(request: Request) {
  if (!rateLimit(clientIp(request), 5, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute." },
      { status: 429 }
    );
  }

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

  const safeData = {
    name: sanitize(name),
    email: sanitize(email),
    phone: sanitize(phone),
    service,
    city: isNonEmptyString(city) ? sanitize(city) : "",
    message: sanitize(message),
  };

  if (
    !safeData.name ||
    !safeData.email ||
    !safeData.phone ||
    !safeData.message
  ) {
    return NextResponse.json(
      { error: "Name, phone, email and message are required." },
      { status: 400 }
    );
  }

  if (safeData.name.length > 100) {
    return NextResponse.json({ error: "Name is too long." }, { status: 400 });
  }

  if (safeData.email.length > 254 || !isValidEmail(safeData.email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (safeData.phone.length > 20) {
    return NextResponse.json(
      { error: "Please provide a valid phone number." },
      { status: 400 }
    );
  }

  if (safeData.city.length > 100) {
    return NextResponse.json({ error: "City is too long." }, { status: 400 });
  }

  if (safeData.message.length > 2000) {
    return NextResponse.json(
      { error: "Message is too long." },
      { status: 400 }
    );
  }

  if (!isValidService(safeData.service)) {
    return NextResponse.json(
      { error: "Please select a valid service." },
      { status: 400 }
    );
  }

  try {
    const resend = getResendClient();

    const { error } = await resend.emails.send({
      from: "The Auric Space <noreply@theauricspace.com>",
      to: [CONTACT_EMAIL],
      replyTo: safeData.email,
      subject: `New enquiry from ${safeData.name} — ${safeData.service}`,
      react: ContactEmail({
        name: safeData.name,
        email: safeData.email,
        phone: safeData.phone,
        service: safeData.service,
        city: safeData.city,
        message: safeData.message,
      }),
    });

    if (error) {
      console.error("Contact form email error:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
