import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Auric Space",
  description: "Premium construction, architecture and interior design company",
  url: "https://www.theauricspace.com",
  telephone: "+91XXXXXXXXXX",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Canara Bank Car Street",
    addressLocality: "Mangalore",
    addressRegion: "Karnataka",
    postalCode: "575001",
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
  image: "https://www.theauricspace.com/images/og-image.jpg",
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
