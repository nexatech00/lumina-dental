import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Testimonials } from "@/components/site/Testimonials";
import { Booking } from "@/components/site/Booking";
import { Pricing } from "@/components/site/Pricing";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lumina Dental — Premium Cosmetic & Family Dentistry",
  description: "Advanced cosmetic & family dentistry with comfortable, modern care. 5000+ happy patients. Book your perfect smile today.",
  openGraph: {
    title: "Lumina Dental — Your Perfect Smile Starts Here",
    description: "Luxury cosmetic and family dental care in NYC.",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <BeforeAfter />
      <Testimonials />
      <Booking />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dentist",
            name: "Lumina Dental",
            description: "Premium cosmetic and family dentistry clinic.",
            telephone: "+1-555-010-2024",
            address: {
              "@type": "PostalAddress",
              streetAddress: "200 Smile Avenue, Suite 400",
              addressLocality: "New York",
              addressRegion: "NY",
              postalCode: "10001",
            },
            openingHours: "Mo-Sa 08:00-20:00, Su 09:00-16:00",
            priceRange: "$",
          }),
        }}
      />
    </main>
  );
}
