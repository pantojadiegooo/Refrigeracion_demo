import { useState, type ReactNode } from 'react';
import { AirVent, Fan, LayoutGrid, List, ShieldCheck, Snowflake, Wind, Wrench } from 'lucide-react';
import { NOVA_AURA_COMPANY, SERVICES_CATALOG, type ServiceItem } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';

export type ServicesViewMode = 'grid' | 'list';

interface ServicePhoto {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

// Only photographs whose source and depicted service have been checked belong here.
const SERVICE_PHOTOS: Record<string, ServicePhoto> = {
  'instalacion-ac': {
    src: '/src/assets/images/nova-real/instalacion-ac.jpg',
    alt: 'Minisplit York instalado sobre un muro de madera y ladrillo, fotografía publicada por Nova Aura.',
    width: 1000,
    height: 562,
  },
  'mantenimiento-preventivo': {
    src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb78StOUCXYkJb_zdUJi1hhnLVJMmpOAmZCb4guQJAm0EnFNVDXMY4Sxv-c8FqnSMCYPlDASzTeQRBXD31kFlr041vSRQp3Hv7tm0rxZn77PWNcKEgVcutqiXOrb-m6DJM5pzLheBeBJ1404=w1000-h1000-k-no',
    alt: 'Unidad exterior Mirage con manómetros y bomba de vacío durante una intervención técnica de Nova Aura.',
    width: 562,
    height: 1000,
  },
  'reparacion-refrigeracion': {
    src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4qxGg7VLw077hODcfoS325maIe8s6UbO8YwVxnuwYHOYWVqyPromure8HrdbtqjZXmkxjXxGXIMi9vsVXqdsL3p-8gQFiINXtWnn_MWUpXpKXqIQsBPC1TDhoHaYHCE6mcnovTZlF2Qihy=w1000-h1000-k-no',
    alt: 'Refrigerador conectado a instrumentos de servicio y bomba de vacío, fotografía publicada por Nova Aura.',
    width: 562,
    height: 1000,
  },
};

function getServiceIcon(serviceId: string, className = 'w-5 h-5'): ReactNode {
  const common = { className, 'aria-hidden': true } as const;
  switch (serviceId) {
    case 'instalacion-ac': return <AirVent {...common} />;
    case 'mantenimiento-preventivo': return <Wrench {...common} />;
    case 'reparacion-refrigeracion': return <Snowflake {...common} />;
    case 'fabricacion-ductos': return <Wind {...common} />;
    case 'sistemas-extraccion': return <Fan {...common} />;
    case 'servicio-emergencia': return <ShieldCheck {...common} />;
    default: return <AirVent {...common} />;
  }
}

function ServiceIcon({ service }: { service: ServiceItem }) {
  return (
    <span className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-2xl bg-[#F0F9FF] border border-[#CBE9FD] text-[#0284C7]">
      {getServiceIcon(service.id)}
    </span>
  );
}

function ServicePhotoView({ service, compact = false }: { service: ServiceItem; compact?: boolean }) {
  const photo = SERVICE_PHOTOS[service.id];
  return (
    <div className={`relative overflow-hidden bg-[#E4F4FF] flex items-center justify-center ${compact ? 'w-[112px] sm:w-36 aspect-[4/3] rounded-xl shrink-0' : 'w-full aspect-[16/10]'}`}>
      {photo ? (
        <SafeImage src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
          fallbackTitle={service.title} className={`w-full h-full object-cover ${service.id === 'mantenimiento-preventivo' ? 'object-[50%_57%]' : 'object-center'}`} />
      ) : (
        <div aria-hidden="true" className="h-full w-full flex items-center justify-center bg-gradient-to-br from-white to-[#D8EEFE] text-[#0284C7]">
          {getServiceIcon(service.id, compact ? 'w-8 h-8' : 'w-12 h-12')}
        </div>
      )}
    </div>
  );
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
                {SERVICE_PHOTOS[service.id] && <ServicePhotoView service={service} />}
                <div className="flex flex-1 flex-col gap-3.5 p-5 sm:p-6">
                  {!SERVICE_PHOTOS[service.id] && <ServiceIcon service={service} />}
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
                {SERVICE_PHOTOS[service.id] ? <ServicePhotoView service={service} compact /> : <ServiceIcon service={service} />}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h3 className="text-base sm:text-xl font-bold tracking-[-0.02em] text-[#0C4A6E] leading-snug">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-[#0369A1]">{service.summary}</p>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs text-[#38566e]">Fotos del propietario en <a href={NOVA_AURA_COMPANY.googleMapsUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-[#0369A1]">Google Maps</a>.</p>
      </div>
    </section>
  );
}
