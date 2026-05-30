"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Badge from "@/components/ui/Badge";

type Project = {
  name: string;
  location: string;
  category: string;
  image: string;
};

const projects: Project[] = [
  {
    name: "Coastal Residence",
    location: "Mangalore",
    category: "Residential",
    image: "/images/project-1.png",
  },
  {
    name: "Aurum Corporate Tower",
    location: "Bengaluru",
    category: "Commercial",
    image: "/images/project-2.png",
  },
  {
    name: "Maison Lumière",
    location: "Mumbai",
    category: "Interior Design",
    image: "/images/project-3.png",
  },
  {
    name: "House of Quiet",
    location: "Mangalore",
    category: "Renovation",
    image: "/images/project-4.png",
  },
];

export default function Projects() {
  return (
    <section className="relative bg-deep-black text-ivory">
      <div className="container-px mx-auto max-w-7xl py-16 md:py-20 3xl:max-w-screen-2xl">
        {/* Heading: eyebrow → mb-3 → title → mb-4 → description */}
        <div className="flex max-w-3xl flex-col">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            <span className="block h-px w-8 bg-auric-gold" aria-hidden />
            <span>Our Work</span>
          </p>
          <h2 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight text-ivory md:text-5xl">
            Featured Projects
          </h2>
          <p className="text-base leading-relaxed text-ivory/70 md:text-lg">
            A glimpse of recent residences, commercial spaces and interiors
            shaped by the studio.
          </p>
        </div>

        {/* Cards rail (relative wrapper for the scroll hint overlay) */}
        <div className="relative mt-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="scrollbar-hide -mx-4 touch-pan-x overflow-x-auto pb-6 [-webkit-overflow-scrolling:touch] md:-mx-6 lg:-mx-8 xl:-mx-12"
          >
            <ul className="flex snap-x snap-mandatory gap-4 px-4 md:gap-6 md:px-6 lg:px-8 xl:px-12">
              {projects.map((project) => (
                <li
                  key={project.name}
                  className="group w-72 shrink-0 snap-start overflow-hidden rounded-2xl bg-white text-deep-black shadow-lg shadow-black/30 md:w-80 lg:w-96"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 768px) 20rem, 18rem"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-4 p-5 md:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg font-semibold leading-tight md:text-xl lg:text-2xl">
                        {project.name}
                      </h3>
                      <ArrowUpRight
                        size={20}
                        className="mt-1 flex-shrink-0 text-deep-black/40 transition-colors group-hover:text-auric-gold"
                        aria-hidden
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge label={project.location} color="grey" />
                      <Badge label={project.category} color="gold" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right-edge scroll hint, mobile only */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 bottom-12 w-12 bg-gradient-to-l from-deep-black to-transparent md:hidden"
          />

          <p className="mt-2 text-center text-xs uppercase tracking-[0.22em] text-ivory/55 md:hidden">
            ← Swipe →
          </p>
        </div>

        {/* Outlined gold CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex justify-center md:mt-12"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-auric-gold bg-transparent px-8 py-3 text-base font-semibold text-auric-gold transition-colors duration-300 hover:bg-auric-gold hover:text-deep-black"
          >
            See All Projects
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
