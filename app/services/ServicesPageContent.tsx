"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import PageHero from "@/components/ui/PageHero";

type Service = {
  title: string;
  description: string;
  points: string[];
  // TODO: Replace with real project photo
  image: string;
  imageAlt: string;
};

const services: Service[] = [
  {
    title: "Residential Construction",
    description:
      "We design and build homes that are a true reflection of you — from compact urban apartments to sprawling luxury villas. Every residential project is handled with the same precision and care, ensuring structural integrity, beautiful finishes, and timely delivery.",
    points: [
      "Custom floor plans",
      "Vastu-compliant designs",
      "Premium materials",
      "Interior-ready handover",
    ],
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern residential villa exterior at dusk",
  },
  {
    title: "Commercial Construction",
    description:
      "From corporate offices to retail showrooms and industrial facilities, we understand that commercial spaces must be functional, impressive, and durable. We work with businesses of all sizes across India.",
    points: [
      "Office buildings",
      "Retail & hospitality",
      "Industrial sheds",
      "Turnkey project management",
    ],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Contemporary commercial office building with glass facade",
  },
  {
    title: "Interior Design",
    description:
      "Our interior design team creates spaces that feel as good as they look. We blend aesthetics with functionality, drawing on the latest design trends while respecting your personal taste and budget.",
    points: [
      "Residential & commercial interiors",
      "Modular kitchens & wardrobes",
      "Lighting design",
      "3D visualisation before execution",
    ],
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Warm, modern living room interior with marble accents",
  },
  {
    title: "Renovation & Remodelling",
    description:
      "Breathe new life into your existing space. Whether it's a single room makeover or a complete property overhaul, our renovation team handles it all — on time and on budget.",
    points: [
      "Structural modifications",
      "False ceilings & flooring",
      "Bathroom & kitchen upgrades",
      "Painting & finishing",
    ],
    image:
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Construction worker on a renovation project",
  },
  {
    title: "Architecture & Planning",
    description:
      "Good construction starts with great planning. Our architects and structural engineers ensure your project is designed for longevity, safety, compliance, and beauty — before a single brick is laid.",
    points: [
      "Architectural drawings",
      "Structural engineering",
      "Government approvals support",
      "3D renders & walkthroughs",
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Architectural plans and a laptop on a desk",
  },
  {
    title: "Landscaping",
    description:
      "We extend the beauty of your space outdoors. From garden design to paving, water features, and lighting — our landscaping team transforms outdoor areas into stunning extensions of your home or office.",
    points: [
      "Garden design & planting",
      "Paving & pathways",
      "Water features",
      "Outdoor lighting",
    ],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern home with landscaped garden and ambient outdoor lighting",
  },
];

export default function ServicesPageContent() {
  return (
    <>
      {/* PAGE HERO */}
      <PageHero
        eyebrow="FULL-SERVICE STUDIO"
        heading="Our Services"
        subtext="Six focused practices under one roof — architecture, construction, interiors and everything in between, delivered end-to-end by a single studio."
        imageSrc="/images/services-bg.png"
        imageAlt="Architect reviewing blueprints on a construction site at sunset"
      />

      {/* SERVICES (image always on top on mobile; alternating left/right at lg+) */}
      <div className="bg-ivory">
        {services.map((service, index) => {
          const reverse = index % 2 === 1;
          const numberLabel = String(index + 1).padStart(2, "0");

          return (
            <section
              key={service.title}
              className={`${
                index % 2 === 0 ? "bg-ivory" : "bg-white"
              } border-b border-mist-grey/30 last:border-b-0`}
            >
              <div className="container-px mx-auto max-w-7xl py-12 md:py-20 lg:py-24 xl:py-28 3xl:max-w-screen-2xl">
                <div className="grid gap-8 md:gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 xl:gap-20">
                  {/* TODO: Replace with real project photo */}
                  <motion.div
                    initial={{ opacity: 0, x: reverse ? 32 : -32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative h-56 w-full overflow-hidden rounded-2xl shadow-xl shadow-deep-black/10 sm:h-64 md:h-72 md:aspect-auto lg:h-auto lg:aspect-[4/3] ${
                      reverse ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-deep-black/10"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: reverse ? -32 : 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.05,
                    }}
                    className={`flex flex-col gap-4 md:gap-5 lg:gap-6 ${
                      reverse ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <span className="font-heading text-4xl font-bold leading-none gold-gradient-text sm:text-5xl md:text-5xl lg:text-6xl">
                        {numberLabel}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-auric-gold sm:text-xs">
                        Service
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl">
                      {service.title}
                    </h2>

                    <p className="max-w-xl text-sm leading-relaxed text-deep-black/75 sm:text-base md:text-base lg:text-lg">
                      {service.description}
                    </p>

                    <ul className="mt-1 grid gap-2.5 md:mt-2 md:grid-cols-2 md:gap-3">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-deep-black/80 md:text-base"
                        >
                          <span className="mt-0.5 grid h-6 w-6 flex-shrink-0 place-items-center rounded-full bg-auric-gold/15 text-auric-gold">
                            <Check size={14} strokeWidth={2.6} />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* BOTTOM CTA */}
      <CTABanner
        title={<>Start Your Project With Us</>}
        subtitle="Tell us about your build and our team will be in touch within two working days."
        buttonLabel="Get a Free Quote"
        buttonHref="/contact"
      />
    </>
  );
}
