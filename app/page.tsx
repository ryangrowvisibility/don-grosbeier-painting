import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Don Grosbeier Painting",
            "description": "Professional painting contractor serving Stockton, CA since 1991. Interior, exterior, sandblasting, drywall, faux finishes, lead paint removal.",
            "telephone": "(209) 969-8974",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "7712 Richland Way",
              "addressLocality": "Stockton",
              "addressRegion": "CA",
              "postalCode": "95207",
              "addressCountry": "US"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                "opens": "07:00",
                "closes": "19:00"
              }
            ],
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.0",
              "reviewCount": "1"
            },
            "founder": {
              "@type": "Person",
              "name": "Don Grosbeier"
            },
            "hasCredential": {
              "@type": "EducationalOccupationalCredential",
              "name": "CSLB Contractor License #640271 — Painting and Decorating"
            },
            "areaServed": {
              "@type": "City",
              "name": "Stockton"
            },
            "foundingDate": "1991"
          }),
        }}
      />
      <NavBar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
