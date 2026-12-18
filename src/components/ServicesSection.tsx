import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { NOVA_AURA_COMPANY, SERVICES_CATALOG, type ServiceItem } from '../data/novaAuraData';
import { Gallery, sets } from './Gallery';

export type ServicesViewMode = 'grid' | 'list';

function ServicePhotoView({service, compact}: {service: ServiceItem; compact?: boolean}) {
  return <Gallery label={service.title} photos={sets[service.id]} className={compact ? 'w-28 shrink-0 rounded-xl aspect-[4/3] sm:w-36' : 'w-full aspect-[16/10]'} />
}

export function ServicesSection() {
  const [viewMode, setViewMode] = useState<ServicesViewMode>('grid');
  return (
    <section id="servicios" className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-[#F3FAFF] border-t border-[#D8EEFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-[#CBE9FD]">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
              Conoce nuestros servicios
            </h2>
            <p className="text-[15px] sm:text-base text-[#0369A1]">Instalación, mantenimiento y reparación.</p>
          </div>
          <div role="group" aria-label="Cambiar vista de servicios" className="inline-flex items-center p-1 gap-1 rounded-full bg-white border border-[#CBE9FD] shrink-0">
            {([
              { mode: 'grid', label: 'Vista en cuadrícula', Icon: LayoutGrid },
              { mode: 'list', label: 'Vista en lista', Icon: List },
            ] as const).map(({ mode, label, Icon }) => (
              <button key={mode} type="button" onClick={() => setViewMode(mode)}
                aria-label={label} aria-pressed={viewMode === mode}
                className={`inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors duration-200 cursor-pointer ${
                  viewMode === mode ? 'bg-[#0284C7] text-white' : 'text-[#0369A1] hover:text-[#0C4A6E] hover:bg-[#F3FAFF]'
                }`}>
                <Icon className="w-4 h-4" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div data-testid="services-grid" className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {SERVICES_CATALOG.map((service) => (
              <article key={service.id} className="group flex flex-col overflow-hidden rounded-3xl sm:rounded-[2rem] border border-[#CBE9FD] bg-white transition-colors duration-300 hover:border-[#38BDF8]">
                <ServicePhotoView service={service} />
                <div className="flex flex-1 flex-col gap-3.5 p-5 sm:p-6">
                  
                  <h3 className="text-xl font-bold tracking-[-0.025em] text-[#0C4A6E] leading-snug">{service.title}</h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#0369A1]">{service.summary}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div data-testid="services-list" className="mt-7 sm:mt-10 rounded-3xl sm:rounded-[2rem] bg-white border border-[#CBE9FD] divide-y divide-[#E4F4FF] overflow-hidden">
            {SERVICES_CATALOG.map((service) => (
              <article key={service.id} className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 hover:bg-[#F7FBFF] transition-colors duration-200">
                <ServicePhotoView service={service} compact />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h3 className="text-base sm:text-xl font-bold tracking-[-0.02em] text-[#0C4A6E] leading-snug">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-[#0369A1]">{service.summary}</p>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs text-[#38566e]">Fotos de referencia. Más imágenes de Nova Aura en <a href={NOVA_AURA_COMPANY.googleMapsUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-[#0369A1]">Google Maps</a>.</p>
      </div>
    </section>
  );
}

