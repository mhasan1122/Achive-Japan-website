import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Programs from "@/components/Programs";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import Teachers from "@/components/Teachers";
import GalleryPreview from "@/components/GalleryPreview";
import Testimonials from "@/components/Testimonials";
import SeoContent from "@/components/SeoContent";
import JsonLd from "@/components/JsonLd";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getHomePageSchemas } from "@/lib/schema/homePageSchemas";

export default function Home() {
  return (
    <>
      <JsonLd schemas={getHomePageSchemas()} />
      <main className="flex-1">
      <Navbar />
      <Hero />
      <Stats />
      <Programs />
      <HowItWorks />
      <WhyChooseUs />
      <Teachers />
      <GalleryPreview />
      <Testimonials />
      <SeoContent />
      <CTABanner />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
    </>
  );
}
