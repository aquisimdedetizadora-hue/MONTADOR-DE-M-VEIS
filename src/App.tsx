import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyHireSection } from './components/WhyHireSection';
import { GallerySection } from './components/GallerySection';
import { ConversionBanner } from './components/ConversionBanner';
import { ContactFooter } from './components/ContactFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0F1A]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <WhyHireSection />
        <GallerySection />
        <ConversionBanner />
      </main>
      <ContactFooter />
      <FloatingWhatsApp />
    </div>
  );
}
