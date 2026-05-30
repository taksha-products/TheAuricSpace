import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Residential",
  "Commercial",
  "Interior Design",
  "Renovation",
  "Architecture",
  "Landscaping",
];

// lucide-react v1 dropped brand icons (Instagram, LinkedIn, WhatsApp).
// Inline Lucide-style SVGs keep the look without a version downgrade.
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const socialLinks = [
  {
    href: SITE_CONFIG.instagram,
    label: "Instagram",
    Icon: InstagramIcon,
  },
  {
    href: SITE_CONFIG.linkedin,
    label: "LinkedIn",
    Icon: LinkedinIcon,
  },
  {
    href: `https://wa.me/${SITE_CONFIG.whatsapp}`,
    label: "WhatsApp",
    Icon: WhatsAppIcon,
  },
];

export default function Footer() {
  return (
    <footer className="bg-deep-black text-ivory">
      <div className="container-px mx-auto grid max-w-7xl gap-10 py-10 md:grid-cols-2 md:gap-12 md:py-16 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:py-20 3xl:max-w-screen-2xl">
        <div className="space-y-5 md:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center" aria-label="The Auric Space — Home">
            <Image
              src="/images/theauricspaceLogolight.png"
              alt="The Auric Space"
              width={769}
              height={147}
              className="h-11 w-auto sm:h-12 md:h-14"
            />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/70">
            Building Spaces That Define Generations.
          </p>

          <div className="flex items-center gap-3 pt-2">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition-all duration-300 hover:border-auric-gold hover:text-auric-gold"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm text-ivory/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-auric-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            Services
          </h3>
          <ul className="space-y-3 text-sm text-ivory/70">
            {services.map((service) => (
              <li key={service}>
                <Link
                  href="/services"
                  className="transition-colors hover:text-auric-gold"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            Contact
          </h3>
          <ul className="space-y-4 text-sm text-ivory/70">
            <li className="flex items-start gap-3">
              <MapPin
                size={16}
                className="mt-0.5 flex-shrink-0 text-auric-gold"
                aria-hidden
              />
              <span>{SITE_CONFIG.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone
                size={16}
                className="mt-0.5 flex-shrink-0 text-auric-gold"
                aria-hidden
              />
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-auric-gold"
              >
                WhatsApp: {SITE_CONFIG.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail
                size={16}
                className="mt-0.5 flex-shrink-0 text-auric-gold"
                aria-hidden
              />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="transition-colors hover:text-auric-gold"
              >
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 py-5 text-xs text-ivory/50 md:flex-row md:items-center md:py-6 3xl:max-w-screen-2xl">
          <p>
            © 2025 The Auric Space. All Rights Reserved. | Mangalore, Karnataka
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://www.taaksha.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-auric-gold transition-colors hover:underline"
            >
              Taaksha
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
