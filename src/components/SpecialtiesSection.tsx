import { AirVent, ArrowUpRight, BadgeCheck, Check, Snowflake } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface SpecialtiesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

const SPECIALTIES = [
  {
    title: 'Aire acondicionado',
    description: 'Venta, instalación, mantenimiento y reparación de minisplits.',
    brandPartner: 'Promotores verificados de Mirage',
    details: [
      'Equipos Mirage, York y Carrier para distintos presupuestos.',
      'Cálculo de carga térmica para elegir el equipo adecuado.',
      'Enfriamiento, deshumidificación y filtración según el modelo.',
      'Soluciones minisplit, inverter y multi-split para hogares y negocios.',
    ],
    offer: 'Instalación sin costo en la compra de tu minisplit.',
    offerNote: 'Consulta condiciones al cotizar.',
    image: '/src/assets/images/proyecto_residencial_terraza_1797362639723.jpg',
    imageAlt: 'Espacio residencial climatizado con difusores de aire en el techo',
    serviceId: 'instalacion-ac',
    icon: AirVent,
  },
  {
    title: 'Refrigeración',
    description: 'Mantenimiento y reparación de equipos residenciales y comerciales.',
    brandPartner: null,
    details: [
      'Refrigeradores, vitrinas y cámaras de conservación.',
      'Diagnóstico técnico y detección de fugas.',
      'Mantenimiento preventivo, correctivo y refacciones.',
      'Verificación del funcionamiento y la temperatura del equipo.',
    ],
    offer: null,
    offerNote: null,
    image: '/src/assets/images/proyecto_refrigeracion_comercial_1797362641800.jpg',
    imageAlt: 'Vitrinas de refrigeración comercial con puertas de vidrio',
    serviceId: 'reparacion-refrigeracion',
    icon: Snowflake,
  },
] as const;

export function SpecialtiesSection({ onSelectServiceForQuote }: SpecialtiesSectionProps) {
  return (
    <section
      id="especialidades"
      aria-labelledby="especialidades-title"
      className="relative scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      {/* Preserve existing shared links to the former projects section. */}
      <span id="proyectos" aria-hidden="true" className="absolute top-0 scroll-mt-16" />
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <h2 id="especialidades-title" className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
          Nuestras especialidades
        </h2>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {SPECIALTIES.map(({ title, description, brandPartner, details, offer, offerNote, image, imageAlt, serviceId, icon: Icon }) => (
            <article
              key={serviceId}
              className="group flex flex-col overflow-hidden rounded-3xl sm:rounded-[2rem] bg-white border border-[#CBE9FD] shadow-[0_20px_44px_-32px_rgba(2,132,199,0.4)] transition-colors hover:border-[#38BDF8]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E4F4FF]">
                <SafeImage
                  src={image}
                  alt={imageAlt}
                  fallbackTitle={title}
                  width={1376}
                  height={768}
                  className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-5 p-5 sm:p-7 lg:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-2xl bg-[#F0F9FF] border border-[#CBE9FD] text-[#0284C7]">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#0C4A6E]">
                      {title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#0369A1]">{description}</p>
                  </div>
                </div>
                {brandPartner && (
                  <div className="flex items-center gap-2.5 border-l-2 border-[#0284C7] pl-3 text-sm font-semibold text-[#0C4A6E]">
                    <BadgeCheck className="w-5 h-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                    <span>{brandPartner}</span>
                  </div>
                )}
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#0369A1]">
                  {details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                {offer && (
                  <div className="rounded-xl bg-[#F0F9FF] border border-[#CBE9FD] px-4 py-3">
                    <p className="text-sm font-semibold text-[#0C4A6E]">{offer}</p>
                    <p className="mt-1 text-xs text-[#0369A1]">{offerNote}</p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(serviceId)}
                  aria-label={`Cotizar ${title.toLowerCase()}`}
                  className="mt-auto btn-aura-outline btn-aura-icon-sym w-full min-h-12 px-2 py-2 text-sm group/btn"
                >
                  <span>Cotizar servicio</span>
                  <span aria-hidden="true" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E4F4FF] text-[#0284C7] group-hover/btn:bg-[#0284C7] group-hover/btn:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
