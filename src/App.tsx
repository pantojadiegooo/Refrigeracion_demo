import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceRequestSection } from './components/ServiceRequestSection';
import { ServicesSection } from './components/ServicesSection';
import { SERVICES_CATALOG } from './data/novaAuraData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_CATALOG[0].id);
  const [selectedNote, setSelectedNote] = useState<string>('');

  const scrollToForm = () => {
    const target = document.getElementById('solicitud');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSelectedNote('');
    scrollToForm();
  };

  const handleRequestSimilarProject = (serviceId: string, projectTitle: string) => {
    setSelectedServiceId(serviceId);
    setSelectedNote(projectTitle);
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
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <ProjectsSection onRequestSimilarProject={handleRequestSimilarProject} />
        <ReviewsSection />
        <ServiceRequestSection
          preselectedServiceId={selectedServiceId}
          preselectedNote={selectedNote}
        />
      </main>

      <FooterSection />
    </div>
  );
}
