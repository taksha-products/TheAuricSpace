"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";
import PageHero from "@/components/ui/PageHero";

const SERVICES = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
  "Renovation",
  "Architecture & Planning",
  "Landscaping",
  "Other",
] as const;
type Service = (typeof SERVICES)[number];

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: Service | "";
  city: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  city: "",
  message: "",
};

const fieldBase =
  // min-h-12 keeps every control comfortably tappable (>= 48px) and the 16px
  // base font size from globals.css prevents iOS Safari from auto-zooming
  // when an input is focused.
  "block w-full min-h-12 rounded-xl border border-mist-grey/70 bg-white px-4 py-3 text-base " +
  "text-deep-black placeholder:text-stone-grey/80 transition-colors " +
  "focus:border-auric-gold focus:outline-none focus:ring-2 focus:ring-auric-gold/30";

// TODO: Replace with the exact Google Maps embed URL for your premises.
// This non-API embed format works without a Google Maps API key.
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Canara%20Bank%20Car%20Street%2C%20Mangalore%2C%20Karnataka%20575001&t=&z=16&ie=UTF8&iwloc=&output=embed";

export default function ContactPageContent() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.service ||
      !form.message.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          service: form.service,
          city: form.city.trim(),
          message: form.message.trim(),
        }),
      });

      const data: { ok?: boolean; error?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      toast.success("Thank you! We'll be in touch within 24 hours.");
      setForm(initialForm);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Sorry, we couldn't send your message. Please try again.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* PAGE HERO */}
      <PageHero
        eyebrow="CONTACT"
        heading="Get in Touch"
        subtext="Tell us about your project. We respond to every enquiry within 24 hours."
        imageSrc="/images/contact-bg.png"
        imageAlt="Two business partners shaking hands above an architectural model at sunset"
      />

      {/* CONTACT BODY */}
      <section className="bg-ivory">
        <div className="container-px mx-auto max-w-7xl py-12 md:py-20 lg:py-24 xl:py-28 3xl:max-w-screen-2xl">
          {/* On mobile, form first, info+map below. On md+, info+map left, form right. */}
          <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            {/* LEFT — Info + Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 flex flex-col gap-8 md:order-1 md:gap-10"
            >
              <div>
                <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-auric-gold">
                  <span
                    className="block h-px w-10 bg-auric-gold"
                    aria-hidden
                  />
                  Reach Us
                </p>
                <h2 className="font-heading text-3xl font-bold leading-tight text-deep-black md:text-4xl lg:text-5xl">
                  Let&apos;s Build Something Great
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-deep-black/70">
                  Whether it&apos;s a single home or a multi-site project,
                  we&apos;d love to hear about it. Drop by the office, give us
                  a call, or send a quick message — we&apos;ll be in touch
                  shortly.
                </p>
              </div>

              <ul className="flex flex-col gap-5">
                <InfoBlock
                  icon={<MapPin size={18} />}
                  label="Studio Address"
                  value={
                    <>
                      Canara Bank Car Street,
                      <br />
                      Mangalore, Karnataka 575001
                    </>
                  }
                />
                <InfoBlock
                  icon={<Phone size={18} />}
                  label="Phone"
                  value={
                    <a
                      href="tel:+91XXXXXXXXXX"
                      className="transition-colors hover:text-auric-gold"
                    >
                      +91 XXXXXXXXXX
                    </a>
                  }
                  hint="Mon–Sat, 9 AM – 6 PM IST"
                />
                {/* TODO: Replace +91 XXXXXXXXXX with the real phone number */}
                <InfoBlock
                  icon={<Mail size={18} />}
                  label="Email"
                  value={
                    <a
                      href="mailto:hello@theauricspace.com"
                      className="transition-colors hover:text-auric-gold"
                    >
                      hello@theauricspace.com
                    </a>
                  }
                />
                {/* TODO: Replace hello@theauricspace.com with the real email */}
                <InfoBlock
                  icon={<Clock size={18} />}
                  label="Working Hours"
                  value={
                    <>
                      Mon&ndash;Sat:&nbsp;9:00 AM &ndash; 6:00 PM
                      <br />
                      Sunday: Closed
                    </>
                  }
                />
              </ul>

              {/* Map */}
              <div className="overflow-hidden rounded-2xl border border-mist-grey/60 shadow-sm">
                <iframe
                  src={MAP_EMBED_URL}
                  title="The Auric Space — Canara Bank Car Street, Mangalore"
                  className="h-48 w-full border-0 md:h-64 lg:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </motion.div>

            {/* RIGHT — Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative order-1 md:order-2"
            >
              <div className="rounded-3xl border border-mist-grey/60 bg-white p-5 shadow-sm sm:p-6 md:p-8 lg:p-10">
                <h3 className="font-heading text-2xl font-semibold text-deep-black md:text-3xl">
                  Send Us an Enquiry
                </h3>
                <p className="mt-2 text-sm text-deep-black/65">
                  Fields marked with{" "}
                  <span className="text-auric-gold">*</span> are required.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 flex flex-col gap-5"
                >
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Full Name" htmlFor="name" required>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={submitting}
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Your full name"
                        className={fieldBase}
                      />
                    </Field>

                    <Field label="Phone Number" htmlFor="phone" required>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        disabled={submitting}
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className={fieldBase}
                      />
                    </Field>
                  </div>

                  <Field label="Email Address" htmlFor="email" required>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={submitting}
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@example.com"
                      className={fieldBase}
                    />
                  </Field>

                  <div className="grid gap-5 md:grid-cols-2">
                    <Field
                      label="Service Interested In"
                      htmlFor="service"
                      required
                    >
                      <div className="relative">
                        <select
                          id="service"
                          name="service"
                          required
                          disabled={submitting}
                          value={form.service}
                          onChange={(e) =>
                            update("service", e.target.value as Service | "")
                          }
                          className={`${fieldBase} appearance-none pr-10`}
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {SERVICES.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                        <ChevronGlyph />
                      </div>
                    </Field>

                    <Field label="Your City" htmlFor="city">
                      <input
                        id="city"
                        name="city"
                        type="text"
                        autoComplete="address-level2"
                        disabled={submitting}
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                        placeholder="e.g. Mangalore"
                        className={fieldBase}
                      />
                    </Field>
                  </div>

                  <Field label="Message" htmlFor="message" required>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      disabled={submitting}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="Tell us a little about your project — scope, timeline, location."
                      className={`${fieldBase} resize-y`}
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-auric-gold px-8 text-base font-semibold text-deep-black transition-[transform,box-shadow,background-color] duration-300 hover:shadow-xl hover:shadow-auric-gold/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-auric-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:shadow-none enabled:hover:scale-[1.01] enabled:active:scale-[0.99]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                        <span>Sending&hellip;</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <Send
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-deep-black/50">
                    By submitting, you agree to be contacted regarding your
                    enquiry.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  hint?: string;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="mt-0.5 grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-auric-gold/15 text-auric-gold">
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-deep-black/60">
          {label}
        </span>
        <span className="mt-1 text-base leading-relaxed text-deep-black">
          {value}
        </span>
        {hint ? (
          <span className="mt-1 text-xs text-deep-black/55">{hint}</span>
        ) : null}
      </div>
    </li>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-2">
      <span className="text-sm font-medium text-deep-black">
        {label}
        {required ? (
          <span className="ml-1 text-auric-gold" aria-hidden>
            *
          </span>
        ) : null}
      </span>
      {children}
    </label>
  );
}

function ChevronGlyph() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone-grey"
      width="14"
      height="14"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="5 8 10 13 15 8" />
    </svg>
  );
}
