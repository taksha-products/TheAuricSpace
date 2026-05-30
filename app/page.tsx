import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import { SITE_CONFIG } from "@/lib/constants";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Auric Space",
  description: "Premium construction, architecture and interior design company",
  url: SITE_CONFIG.siteUrl,
  telephone: SITE_CONFIG.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.addressStreet,
    addressLocality: SITE_CONFIG.addressLocality,
    addressRegion: SITE_CONFIG.addressRegion,
    postalCode: SITE_CONFIG.postalCode,
    addressCountry: "IN",
  },
  areaServed: ["Mangalore", "Bengaluru", "Mumbai", "Karnataka", "India"],
  serviceType: [
    "Residential Construction",
    "Commercial Construction",
    "Interior Design",
    "Renovation",
    "Architecture",
    "Landscaping",
  ],
  priceRange: "₹₹₹",
  image: `${SITE_CONFIG.siteUrl}/images/og-image.jpg`,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Inlined JSON-LD is the pattern recommended by Next.js for structured data.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <WhyUs />
      <Testimonials />
      <CTABanner />
    </>
  );
}
