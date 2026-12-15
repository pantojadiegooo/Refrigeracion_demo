import { useState, type ReactNode } from 'react';
import {
  AirVent,
  ArrowUpRight,
  Fan,
  LayoutGrid,
  List,
  ShieldCheck,
  Snowflake,
  Wind,
  Wrench,
} from 'lucide-react';
import { SERVICES_CATALOG, type ServiceItem } from '../data/novaAuraData';

export type ServicesViewMode = 'grid' | 'list';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

function getServiceIcon(serviceId: string): ReactNode {
  const iconClass = 'w-5 h-5';
  switch (serviceId) {
    case 'instalacion-ac':
      return <AirVent className={iconClass} aria-hidden="true" />;
    case 'mantenimiento-preventivo':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'reparacion-refrigeracion':
      return <Snowflake className={iconClass} aria-hidden="true" />;
    case 'fabricacion-ductos':
      return <Wind className={iconClass} aria-hidden="true" />;
    case 'sistemas-extraccion':
      return <Fan className={iconClass} aria-hidden="true" />;
    case 'servicio-emergencia':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    default:
      return <AirVent className={iconClass} aria-hidden="true" />;
  }
}

/* Asymmetric architectural bento column rhythm on desktop (6+6, 7+5, 5+7) */
function getBentoSpanClass(index: number): string {
  switch (index) {
    case 0:
    case 1:
      return 'lg:col-span-6';
    case 2:
    case 5:
      return 'lg:col-span-7';
    case 3:
    case 4:
      return 'lg:col-span-5';
    default:
      return 'lg:col-span-6';
  }
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [viewMode, setViewMode] = useState<ServicesViewMode>('grid');

  const handleQuote = (service: ServiceItem) => {
    onSelectServiceForQuote(service.id);
  };

  return (
    <section
      id="servicios"
      className="scroll-mt-14 sm:scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-[#F3FAFF] border-t border-[#D8EEFE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header Row with Title and Icon-Only Grid / List Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 pb-7 sm:pb-10 border-b border-[#CBE9FD]">
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-[#0EA5E9]">
                Soluciones y productos técnicos
              </p>

              {/* Mobile-inline Icon-Only Switcher */}
              <div
                role="group"
                aria-label="Cambiar vista de servicios"
                className="inline-flex sm:hidden items-center p-1 gap-1 rounded-full bg-white border border-[#CBE9FD] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Vista en cuadrícula"
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white'
                      : 'text-[#0369A1]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="Vista en lista"
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white'
                      : 'text-[#0369A1]'
                  }`}
                >
                  <List className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
              Conoce nuestros servicios
            </h2>
            <p className="text-[15px] sm:text-base text-[#0369A1]">
              Atención especializada en climatización, refrigeración, ductería y extracción basada
              en la oferta real de Nova Aura en Ciudad de México.
            </p>
          </div>

          {/* Desktop/Tablet Icon-Only Segmented Switcher */}
          <div
            role="group"
            aria-label="Cambiar vista de servicios"
            className="hidden sm:inline-flex items-center p-1.5 gap-1 rounded-full bg-white border border-[#CBE9FD] shadow-[0_8px_20px_-14px_rgba(2,132,199,0.45)] shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Vista en cuadrícula"
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white shadow-[0_6px_16px_-6px_rgba(2,132,199,0.65)]'
                  : 'text-[#0369A1] hover:text-[#0C4A6E] hover:bg-[#F3FAFF]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Vista en lista"
              aria-pressed={viewMode === 'list'}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white shadow-[0_6px_16px_-6px_rgba(2,132,199,0.65)]'
                  : 'text-[#0369A1] hover:text-[#0C4A6E] hover:bg-[#F3FAFF]'
              }`}
            >
              <List className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Architectural Asymmetric Bento Grid View */}
        {viewMode === 'grid' ? (
          <div
            data-testid="services-grid"
            className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5"
          >
            {SERVICES_CATALOG.map((service, index) => {
              const isFlagship = index < 2;
              return (
                <article
                  key={service.id}
                  className={`${getBentoSpanClass(
                    index
                  )} group relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-[2rem] border border-[#CBE9FD] p-5 sm:p-8 transition-all duration-300 hover:border-[#38BDF8] hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(2,132,199,0.45)] ${
                    isFlagship
                      ? 'bg-gradient-to-br from-white via-white to-[#EAF6FF]'
                      : 'bg-white'
                  }`}
                >
                  {/* Subtle luminous sky corner aura on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-[#BAE6FD]/35 to-transparent blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#F0F9FF] border border-[#CBE9FD] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                        {getServiceIcon(service.id)}
                      </span>
                      <span className="tabular-nums text-sm font-semibold text-[#7DD3FC] group-hover:text-[#0EA5E9] transition-colors">
                        {service.number}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3
                        className={`font-bold tracking-[-0.025em] text-[#0C4A6E] leading-snug ${
                          isFlagship ? 'text-2xl' : 'text-xl'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#0369A1]">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-8 pt-5 border-t border-[#E4F4FF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <p className="text-xs leading-relaxed text-[#0369A1] max-w-sm">
                      <span className="font-semibold text-[#0C4A6E]">Incluye: </span>
                      {service.includes}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleQuote(service)}
                      aria-label={`Cotizar ${service.title}`}
                      className="btn-aura-outline pl-4 pr-2 py-1.5 text-xs sm:text-sm whitespace-nowrap shrink-0 self-start sm:self-auto group/btn"
                    >
                      <span>Cotizar</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E4F4FF] text-[#0284C7] group-hover/btn:bg-[#0284C7] group-hover/btn:text-white transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Refined Editorial List View */
          <div
            data-testid="services-list"
            className="mt-7 sm:mt-10 rounded-3xl sm:rounded-[2rem] bg-white border border-[#CBE9FD] divide-y divide-[#E4F4FF] overflow-hidden shadow-[0_18px_40px_-28px_rgba(2,132,199,0.28)]"
          >
            {SERVICES_CATALOG.map((service) => (
              <article
                key={service.id}
                className="group p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-center hover:bg-[#F7FBFF] transition-colors duration-200"
              >
                <div className="lg:col-span-4 flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#F0F9FF] border border-[#CBE9FD] text-[#0284C7] group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9] group-hover:to-[#0284C7] group-hover:text-white group-hover:border-transparent transition-all duration-200 shrink-0">
                    {getServiceIcon(service.id)}
                  </span>
                  <div className="min-w-0">
                    <span className="block tabular-nums text-xs font-semibold text-[#38BDF8]">
                      {service.number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#0C4A6E] leading-snug">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <p className="text-sm leading-relaxed text-[#0369A1]">{service.summary}</p>
                  <p className="text-xs text-[#0369A1]">
                    <span className="font-semibold text-[#0C4A6E]">Incluye: </span>
                    {service.includes}
                  </p>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => handleQuote(service)}
                    aria-label={`Cotizar ${service.title}`}
                    className="btn-aura-outline pl-4 pr-2 py-2 text-sm whitespace-nowrap shrink-0 group/btn"
                  >
                    <span>Cotizar servicio</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#E4F4FF] text-[#0284C7] group-hover/btn:bg-[#0284C7] group-hover/btn:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
