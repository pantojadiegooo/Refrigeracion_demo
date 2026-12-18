import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { MirageSection } from './components/MirageSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceRequestSection } from './components/ServiceRequestSection';
import { ServicesSection } from './components/ServicesSection';
import { SERVICES_CATALOG } from './data/novaAuraData';

export default function App() {
  const [selection, setSelection] = useState({ serviceId: SERVICES_CATALOG[0].id, version: 0 });

  // React renders anchor targets after the browser's initial hash navigation.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    target?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);

  const scrollToForm = () => {
    const target = document.getElementById('solicitud');
    if (target) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setSelection((previous) => ({ serviceId, version: previous.version + 1 }));
    scrollToForm();
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white text-[#0C4A6E]">
      <a href="#contenido-principal" className="skip-link">
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection onRequestService={scrollToForm} />
        <AboutSection />
        <ServicesSection />
        <SpecialtiesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <MirageSection />
        <ReviewsSection />
        <ServiceRequestSection
          preselectedServiceId={selection.serviceId}
          preselectionVersion={selection.version}
        />
      </main>

      <FooterSection />
    </div>
  );
}
