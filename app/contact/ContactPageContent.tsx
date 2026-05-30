"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";
import PageHero from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/lib/constants";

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
  `https://www.google.com/maps?q=${encodeURIComponent(
    SITE_CONFIG.address
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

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
          {/* On mobile, info + map first, then the form. On md+, info+map left, form right. */}
          <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            {/* LEFT — Info + Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8 md:gap-10"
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
                      {SITE_CONFIG.addressStreet},
                      <br />
                      {SITE_CONFIG.addressLocality}, {SITE_CONFIG.addressRegion}{" "}
                      {SITE_CONFIG.postalCode}
                    </>
                  }
                />
                <InfoBlock
                  icon={<Phone size={18} />}
                  label="Phone"
                  value={
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="transition-colors hover:text-auric-gold"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  }
                  hint="Mon–Sat, 9 AM – 6 PM IST"
                />
                <InfoBlock
                  icon={<Mail size={18} />}
                  label="Email"
                  value={
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="transition-colors hover:text-auric-gold"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  }
                />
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
                  title={`The Auric Space — ${SITE_CONFIG.addressStreet}, ${SITE_CONFIG.addressLocality}`}
                  className="h-64 w-full border-0 md:h-80"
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
              className="relative"
            >
              <div className="rounded-3xl border border-mist-grey/60 bg-white p-5 pb-8 shadow-sm sm:p-6 sm:pb-8 md:p-8 md:pb-8 lg:p-10 lg:pb-8">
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
                      <ServiceSelect
                        id="service"
                        value={form.service}
                        disabled={submitting}
                        onChange={(next) => update("service", next)}
                      />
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

type ServiceSelectProps = {
  id: string;
  value: Service | "";
  onChange: (next: Service | "") => void;
  disabled?: boolean;
};

function ServiceSelect({ id, value, onChange, disabled }: ServiceSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  function selectOption(next: Service) {
    onChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <button
        ref={triggerRef}
        id={id}
        name="service"
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-open={open || undefined}
        className="flex min-h-12 w-full items-center justify-between gap-2 rounded-xl border-[1.5px] border-mist-grey bg-white px-4 py-3 text-base text-deep-black transition-all duration-200 focus:border-auric-gold focus:outline-none focus:[box-shadow:0_0_0_3px_rgba(200,155,43,0.15)] disabled:cursor-not-allowed disabled:opacity-60 data-[open]:border-auric-gold data-[open]:[box-shadow:0_0_0_3px_rgba(200,155,43,0.15)]"
      >
        <span
          className={`truncate ${
            value ? "text-deep-black" : "text-stone-grey/80"
          }`}
        >
          {value || "Select a service"}
        </span>
        <motion.span
          aria-hidden
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex shrink-0 items-center text-auric-gold"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            key="service-options"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="listbox"
            aria-labelledby={id}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-auric-gold bg-deep-black shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
          >
            {SERVICES.map((service, index) => {
              const isSelected = value === service;
              const isLast = index === SERVICES.length - 1;
              return (
                <li
                  key={service}
                  role="option"
                  aria-selected={isSelected}
                  className={isLast ? "" : "border-b border-white/[0.06]"}
                >
                  <button
                    type="button"
                    onClick={() => selectOption(service)}
                    className={`flex w-full items-center gap-2 px-4 py-3 text-left text-sm transition-colors duration-150 hover:bg-auric-gold/15 hover:text-auric-gold focus:bg-auric-gold/15 focus:text-auric-gold focus:outline-none ${
                      isSelected
                        ? "bg-auric-gold/10 text-auric-gold"
                        : "text-ivory"
                    }`}
                  >
                    {isSelected ? (
                      <span aria-hidden className="text-auric-gold">
                        ●
                      </span>
                    ) : null}
                    <span>{service}</span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
