import BackgroundFrames from "@/components/BackgroundFrames";
import NailHero from "@/components/hero/NailHero";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SignatureLooksSection from "@/components/sections/SignatureLooksSection";
import GallerySection from "@/components/sections/GallerySection";
import BookingSection from "@/components/sections/BookingSection";
import FooterSection from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen text-[#2b1d26]">
      <BackgroundFrames />

      <NailHero />
      <AboutSection />
      <ServicesSection />
      <SignatureLooksSection />
      <GallerySection />
      <BookingSection />
      <FooterSection />
    </main>
  );
}