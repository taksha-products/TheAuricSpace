"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  city: string;
  project: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "The Auric Space transformed our home beyond expectations. Truly premium quality.",
    name: "Rahul M.",
    city: "Mangalore",
    project: "Residential",
  },
  {
    quote:
      "Professional team, on-time delivery, transparent pricing. Highly recommend.",
    name: "Priya S.",
    city: "Bengaluru",
    project: "Interior Design",
  },
  {
    quote:
      "Our office space looks world-class now. Great attention to detail.",
    name: "Vikram K.",
    city: "Mumbai",
    project: "Commercial",
  },
  {
    quote: "Renovation was smooth with zero surprises in cost. Very trustworthy.",
    name: "Asha R.",
    city: "Mangalore",
    project: "Renovation",
  },
  {
    quote:
      "From planning to handover, flawless execution. Will build again with them.",
    name: "Deepak N.",
    city: "Udupi",
    project: "Residential",
  },
];

function TestimonialCard({ data }: { data: Testimonial }) {
  return (
    <article className="relative w-72 shrink-0 overflow-hidden rounded-2xl border-t-2 border-auric-gold bg-white p-6 text-deep-black shadow-lg shadow-black/30 md:w-80 md:p-7 min-h-[220px]">
      {/* Decorative quote watermark — top-right corner accent, out of text flow */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-4 top-2 select-none font-heading leading-none text-auric-gold/20"
        style={{ fontSize: "4rem" }}
      >
        &ldquo;
      </span>

      <div className="relative flex h-full flex-col gap-4">
        <div
          className="flex items-center gap-1 text-auric-gold"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
          ))}
        </div>

        <div className="flex-1">
          <blockquote className="line-clamp-3 text-sm leading-relaxed text-deep-black/80 md:text-base">
            &ldquo;{data.quote}&rdquo;
          </blockquote>
        </div>

        <div className="flex flex-col gap-0.5 text-xs md:text-sm">
          <span className="font-semibold">{data.name}</span>
          <span className="text-deep-black/60">
            {data.city} · {data.project}
          </span>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  direction,
  items,
}: {
  direction: "rtl" | "ltr";
  items: Testimonial[];
}) {
  // Duplicate the list once so the keyframes can translate -50% for a seamless loop.
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div
        className={`marquee-track flex w-max gap-6 ${
          direction === "rtl" ? "marquee-rtl" : "marquee-ltr"
        }`}
      >
        {loop.map((data, i) => (
          <TestimonialCard key={`${data.name}-${i}`} data={data} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-deep-black text-ivory">
      <div className="container-px mx-auto max-w-7xl pt-16 md:pt-20 3xl:max-w-screen-2xl">
        {/* Heading: eyebrow → mb-3 → title → mb-4 → description */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            <span className="block h-px w-8 bg-auric-gold" aria-hidden />
            <span>Clients Say</span>
          </p>
          <h2 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight text-ivory md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-ivory/70 md:text-lg">
            A few words from the people we&apos;ve built with.
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative mt-10 flex flex-col gap-6 pb-16 md:pb-20"
      >
        <MarqueeRow direction="rtl" items={testimonials} />
        {/* Second row hidden on small phones to reduce visual noise. */}
        <div className="hidden sm:block">
          <MarqueeRow direction="ltr" items={[...testimonials].reverse()} />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-deep-black to-transparent md:block md:w-40"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-deep-black to-transparent md:block md:w-40"
        />
      </motion.div>
    </section>
  );
}
