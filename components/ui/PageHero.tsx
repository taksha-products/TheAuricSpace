"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

export type PageHeroProps = {
  eyebrow: string;
  heading: string;
  subtext?: string;
  imageSrc: string;
  imageAlt: string;
};

const headlineContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.25 },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Shared page hero used by About, Services, Projects, and Contact.
 *
 * Layout: background image (priority, object-cover) → dark overlay → centered
 * content with gold eyebrow + animated word-by-word heading + optional
 * subtext. Heading scales fluidly with `clamp()` so all four pages stay
 * visually in sync across every breakpoint.
 */
export default function PageHero({
  eyebrow,
  heading,
  subtext,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  const words = heading.split(" ");

  return (
    <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden bg-deep-black text-ivory md:h-[60vh] md:min-h-[460px]">
      {/* Background image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark overlay sits above the image and below the content */}
      <div className="absolute inset-0 bg-black/60" aria-hidden />

      {/* Subtle bottom fade so the hero blends into the next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep-black to-transparent md:h-32"
        aria-hidden
      />

      {/* Centered content */}
      <div className="container-px relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center text-center 3xl:max-w-screen-2xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-auric-gold sm:text-xs sm:tracking-[0.42em] md:mb-6 md:text-sm"
        >
          <span className="block h-px w-8 bg-auric-gold sm:w-10" aria-hidden />
          {eyebrow}
        </motion.p>

        <motion.h1
          variants={headlineContainer}
          initial="hidden"
          animate="show"
          style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          className="max-w-[20ch] font-heading font-bold leading-[1.05] tracking-tight text-ivory"
        >
          {words.map((word, i) => (
            <span
              key={`hero-word-${i}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <motion.span
                variants={wordVariant}
                className="inline-block pr-[0.22em]"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {subtext ? (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease: "easeOut" }}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/70 md:mt-6 md:text-base lg:text-lg"
          >
            {subtext}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
