import { Resend } from "resend";
import { SITE_CONFIG } from "@/lib/constants";

let cached: Resend | null = null;

/**
 * Lazily construct the Resend client at request time. Constructing it at
 * module load (e.g. `new Resend(process.env.RESEND_API_KEY ?? "")`) crashes
 * the Next.js build during the "Collecting page data" phase if the key is
 * not available — which is the case on Vercel until env vars are set.
 */
export function getResendClient(): Resend {
  if (cached) return cached;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY is not configured. Set it in Vercel Project Settings → Environment Variables."
    );
  }

  cached = new Resend(apiKey);
  return cached;
}

export const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL ?? SITE_CONFIG.email;
