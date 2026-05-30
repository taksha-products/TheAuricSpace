"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Landmark,
  Sparkles,
  Wrench,
  Ruler,
  Trees,
  type LucideIcon,
} from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Building,
    title: "Residential Construction",
    description: "Custom homes built to your vision",
  },
  {
    icon: Landmark,
    title: "Commercial Construction",
    description: "Offices, retail & industrial spaces",
  },
  {
    icon: Sparkles,
    title: "Interior Design",
    description: "Spaces that reflect your personality",
  },
  {
    icon: Wrench,
    title: "Renovation & Remodelling",
    description: "Transform your existing space",
  },
  {
    icon: Ruler,
    title: "Architecture & Planning",
    description: "From blueprint to reality",
  },
  {
    icon: Trees,
    title: "Landscaping",
    description: "Outdoor spaces done beautifully",
  },
];

const gridVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  return (
    <section className="relative bg-ivory">
      <div className="container-px mx-auto max-w-7xl py-16 md:py-24 lg:py-28 xl:py-32 3xl:max-w-screen-xl 3xl:py-32">
        {/* Heading: eyebrow → gap-3 → title → gap-4 → description */}
        <div className="flex flex-col items-center text-center">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            <span className="block h-px w-8 bg-auric-gold" aria-hidden />
            <span>What We Do</span>
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold leading-tight tracking-tight text-deep-black md:text-5xl">
            Our Services
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-deep-black/70 md:text-lg">
            A focused practice covering every stage of building a space — from
            the first sketch to the final styled corner.
          </p>
        </div>

        {/* Cards: gap-12 from description */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <Link
                href="/services"
                aria-label={`${service.title} — learn more`}
                className="group relative flex h-full flex-row items-start gap-4 rounded-2xl border border-mist-grey/60 bg-white/60 p-4 backdrop-blur-md transition-[border-color,box-shadow] duration-500 hover:border-auric-gold/70 hover:shadow-[0_18px_40px_-18px_rgba(200,155,43,0.45)] md:flex-col md:gap-5 md:p-5 lg:p-6 xl:p-7"
              >
                <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-auric-gold/10 text-auric-gold transition-transform duration-500 group-hover:scale-110 group-hover:bg-auric-gold/15 md:h-14 md:w-14">
                  <service.icon
                    className="h-8 w-8 md:h-[26px] md:w-[26px]"
                    strokeWidth={1.6}
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5 pr-8 md:gap-3 md:pr-10">
                  <h3 className="font-heading text-base font-semibold leading-tight sm:text-lg md:text-xl lg:text-2xl">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-deep-black/70">
                    {service.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={2}
                  className="absolute bottom-4 right-4 text-auric-gold opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100 md:bottom-5 md:right-5"
                  aria-hidden
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Outlined CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 flex justify-center md:mt-16"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-auric-gold bg-transparent px-8 py-3 text-base font-semibold text-auric-gold transition-colors duration-300 hover:bg-auric-gold hover:text-deep-black"
          >
            Explore All Services
            <ArrowRight
              size={18}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
