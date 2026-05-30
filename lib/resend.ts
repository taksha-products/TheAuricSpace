import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

if (!apiKey) {
  // eslint-disable-next-line no-console
  console.warn(
    "[resend] RESEND_API_KEY is not set. Emails will fail until it is configured."
  );
}

export const resend = new Resend(apiKey ?? "");

export const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL ?? "hello@theauricspace.com";
