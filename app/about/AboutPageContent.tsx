"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  Eye,
  Heart,
  Lightbulb,
  Shield,
  Star,
  Target,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

type Value = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const values: Value[] = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We do what we say. Every promise, every project.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Considered design, modern methods, lasting results.",
  },
  {
    icon: Star,
    title: "Quality",
    description: "Premium craftsmanship in every joint and finish.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear pricing and updates from day one.",
  },
  {
    icon: Heart,
    title: "Client-First",
    description: "Your vision leads — we make it real.",
  },
];

type TeamMember = {
  name: string;
  role: string;
  initial: string;
};

// TODO: Replace with real team photos and names
const team: TeamMember[] = [
  {
    name: "Team Member Name",
    role: "Founder & Lead Architect",
    initial: "A",
  },
  {
    name: "Team Member Name",
    role: "Project Manager",
    initial: "B",
  },
  {
    name: "Team Member Name",
    role: "Interior Design Head",
    initial: "C",
  },
];

const cardGrid: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutPageContent() {
  return (
    <>
      {/* 1. PAGE HERO */}
      <PageHero
        eyebrow="ABOUT US"
        heading="Crafting Premium Spaces Since 2014"
        imageSrc="/images/about-story.png"
        imageAlt="The Auric Space construction site at golden hour"
      />

      {/* 2. OUR STORY */}
      <section className="bg-ivory">
        <div className="container-px mx-auto max-w-7xl py-12 md:py-20 lg:py-28 xl:py-32 3xl:max-w-screen-2xl">
          <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12 lg:gap-20">
            {/* Image — first on mobile, right side on md+ */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-64 w-full overflow-hidden rounded-2xl shadow-xl shadow-deep-black/10 md:order-2 md:aspect-[4/3] md:h-auto lg:order-2"
            >
              <Image
                src="/images/about-story.png"
                alt="The Auric Space project under construction at sunset"
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-deep-black/10"
              />
            </motion.div>

            {/* Text column */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col md:order-1 lg:order-1"
            >
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
                <span className="block h-px w-8 bg-auric-gold" aria-hidden />
                <span>Our Story</span>
              </p>
              <h2 className="mb-6 font-heading text-4xl font-bold leading-tight tracking-tight text-deep-black md:text-5xl">
                Our Story
              </h2>

              <div className="flex items-start gap-5">
                <span
                  aria-hidden
                  className="hidden h-16 w-1 flex-shrink-0 rounded-full bg-auric-gold md:block"
                />
                <p className="max-w-xl text-base leading-relaxed text-deep-black/75 md:text-lg">
                  The Auric Space was founded in Mangalore, Karnataka with a
                  single mission — to bring world-class construction quality to
                  every project. What began as a local firm has grown into a
                  Pan India presence, serving residential and commercial
                  clients across Karnataka, Mumbai, Bengaluru and beyond. We
                  combine architectural precision with a deep understanding of
                  our clients&apos; vision.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="bg-deep-black text-ivory">
        <div className="container-px mx-auto max-w-7xl py-12 md:py-20 lg:py-28 xl:py-32 3xl:max-w-screen-2xl">
          {/* Heading: eyebrow → mb-3 → title → mb-4 → description → mb-10 → cards */}
          <div className="flex flex-col items-center text-center">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
              <span className="block h-px w-8 bg-auric-gold" aria-hidden />
              <span>Our Compass</span>
            </p>
            <h2 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight text-ivory md:text-5xl">
              Mission &amp; Vision
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-ivory/70 md:text-lg">
              The two pole-stars that guide every decision in the studio.
            </p>
          </div>

          <motion.div
            variants={cardGrid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid gap-4 md:grid-cols-2 md:gap-8"
          >
            <motion.article
              variants={cardItem}
              className="relative overflow-hidden rounded-2xl border-2 border-auric-gold/40 bg-deep-black p-6 shadow-[0_24px_60px_-30px_rgba(200,155,43,0.4)] sm:p-7 md:p-8 lg:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-auric-gold/15 blur-3xl md:h-56 md:w-56"
              />
              <div className="relative flex flex-col gap-4 md:gap-5">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-auric-gold/15 text-auric-gold">
                  <Target size={22} strokeWidth={1.6} />
                </div>
                <h3 className="font-heading text-xl font-semibold sm:text-2xl md:text-2xl lg:text-3xl">
                  Mission
                </h3>
                <p className="text-sm leading-relaxed text-ivory/80 sm:text-base md:text-base lg:text-lg">
                  To deliver exceptional construction and design experiences
                  with transparency, craftsmanship, and care.
                </p>
              </div>
            </motion.article>

            <motion.article
              variants={cardItem}
              className="relative overflow-hidden rounded-2xl border-2 border-auric-gold/40 bg-deep-black p-6 shadow-[0_24px_60px_-30px_rgba(200,155,43,0.4)] sm:p-7 md:p-8 lg:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-champagne-gold/15 blur-3xl md:h-56 md:w-56"
              />
              <div className="relative flex flex-col gap-4 md:gap-5">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-auric-gold/15 text-auric-gold">
                  <Eye size={22} strokeWidth={1.6} />
                </div>
                <h3 className="font-heading text-xl font-semibold sm:text-2xl md:text-2xl lg:text-3xl">
                  Vision
                </h3>
                <p className="text-sm leading-relaxed text-ivory/80 sm:text-base md:text-base lg:text-lg">
                  To be India&apos;s most trusted premium construction brand —
                  from Mangalore to every major city.
                </p>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="bg-ivory">
        <div className="container-px mx-auto max-w-7xl py-12 md:py-20 lg:py-28 xl:py-32 3xl:max-w-screen-2xl">
          {/* Heading: eyebrow → mb-3 → title → mb-4 → description → mb-12 → cards */}
          <div className="flex flex-col items-center text-center">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
              <span className="block h-px w-8 bg-auric-gold" aria-hidden />
              <span>What We Stand For</span>
            </p>
            <h2 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight text-deep-black md:text-5xl">
              Our Core Values
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-deep-black/70 md:text-lg">
              Five principles that shape how we work, build, and relate to
              every client.
            </p>
          </div>

          <motion.ul
            variants={cardGrid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-5 lg:gap-6"
          >
            {values.map((value) => (
              <motion.li
                key={value.title}
                variants={cardItem}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-mist-grey/60 bg-white p-4 text-center transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-auric-gold/60 hover:shadow-[0_18px_40px_-20px_rgba(200,155,43,0.4)] sm:p-5 md:gap-4 md:p-6"
              >
                <div className="grid h-12 w-12 place-items-center rounded-full bg-auric-gold/10 text-auric-gold transition-transform duration-500 group-hover:scale-110 md:h-14 md:w-14">
                  <value.icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="font-heading text-base font-semibold sm:text-lg">
                  {value.title}
                </h3>
                <p className="text-xs leading-relaxed text-deep-black/70 sm:text-sm">
                  {value.description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* 5. TEAM */}
      <section className="bg-ivory">
        <div className="container-px mx-auto max-w-7xl pb-12 md:pb-20 lg:pb-28 xl:pb-32 3xl:max-w-screen-2xl">
          {/* Heading: eyebrow → mb-3 → title → mb-4 → description → mb-10 → photo */}
          <div className="flex flex-col items-center text-center">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
              <span className="block h-px w-8 bg-auric-gold" aria-hidden />
              <span>Our People</span>
            </p>
            <h2 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight text-deep-black md:text-5xl">
              Meet the Team
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-deep-black/70 md:text-lg">
              A small, focused team of architects, engineers and designers
              behind every Auric project.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-xl shadow-deep-black/15 md:aspect-[16/7]"
          >
            <Image
              src="/images/about-team.png"
              alt="The Auric Space team in studio"
              fill
              sizes="(min-width: 1024px) 80rem, 100vw"
              className="object-cover"
            />
          </motion.div>

          {/* TODO: Replace with real team photos and names */}
          <motion.ul
            variants={cardGrid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
          >
            {team.map((member, i) => (
              <motion.li
                key={`${member.role}-${i}`}
                variants={cardItem}
                className="flex flex-col items-center gap-4 rounded-2xl border border-mist-grey/60 bg-white p-6 text-center md:gap-5 md:p-8"
              >
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-auric-gold via-champagne-gold to-sand-gold p-[3px]">
                    <div className="grid h-full w-full place-items-center rounded-full bg-deep-black">
                      <span className="font-heading text-3xl font-semibold text-auric-gold sm:text-4xl">
                        {member.initial}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-lg font-semibold sm:text-xl">
                    {member.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-auric-gold sm:text-sm">
                    {member.role}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </>
  );
}
