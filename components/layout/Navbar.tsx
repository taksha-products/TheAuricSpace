"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";

const LOGO_SRC = "/images/theauricspaceLogo.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const overlayContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const overlayItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 8);
  });

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          isScrolled
            ? "border-b border-mist-grey/40 bg-ivory/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <motion.nav
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between md:h-20 3xl:max-w-screen-2xl"
        >
          <motion.div variants={itemVariants}>
            <Link href="/" className="flex items-center gap-3" aria-label="The Auric Space — Home">
              <Image
                src={LOGO_SRC}
                alt="The Auric Space"
                width={768}
                height={217}
                priority
                className="h-9 w-auto sm:h-10 md:h-11 lg:h-12"
              />
            </Link>
          </motion.div>

          <ul className="hidden items-center gap-4 md:flex lg:gap-8">
            {links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <motion.li
                  key={link.href}
                  variants={itemVariants}
                  className="relative"
                >
                  <Link
                    href={link.href}
                    className={`text-sm tracking-wide transition-colors ${
                      isActive
                        ? "text-deep-black"
                        : "text-deep-black/70 hover:text-deep-black"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-auric-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </motion.li>
              );
            })}
          </ul>

          <motion.div variants={itemVariants} className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center rounded-full border border-auric-gold px-4 text-sm font-medium text-auric-gold transition-colors duration-300 hover:bg-auric-gold hover:text-deep-black lg:px-5"
            >
              Get a Quote
            </Link>
          </motion.div>

          <motion.button
            variants={itemVariants}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation"
            className="grid h-11 w-11 place-items-center rounded-full border border-deep-black/15 text-deep-black md:hidden"
          >
            <Menu size={22} />
          </motion.button>
        </motion.nav>
      </motion.header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-ivory md:hidden"
          >
            <div className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3"
                aria-label="The Auric Space — Home"
              >
                <Image
                  src={LOGO_SRC}
                  alt="The Auric Space"
                  width={768}
                  height={217}
                  className="h-9 w-auto sm:h-10"
                />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation"
                className="grid h-11 w-11 place-items-center rounded-full border border-deep-black/15 text-deep-black"
              >
                <X size={22} />
              </button>
            </div>

            <motion.ul
              variants={overlayContainer}
              initial="hidden"
              animate="show"
              className="container-px mx-auto mt-10 flex max-w-7xl flex-col items-center gap-6 text-center sm:gap-7"
            >
              {links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.li key={link.href} variants={overlayItem}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`block font-heading text-2xl font-semibold transition-colors sm:text-3xl ${
                        isActive
                          ? "text-auric-gold"
                          : "text-deep-black hover:text-auric-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
              <motion.li variants={overlayItem} className="mt-4">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex h-12 items-center rounded-full border border-auric-gold px-7 text-sm font-medium text-auric-gold transition-colors duration-300 hover:bg-auric-gold hover:text-deep-black"
                >
                  Get a Quote
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
