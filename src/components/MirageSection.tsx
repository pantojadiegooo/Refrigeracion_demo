import { ArrowUpRight } from 'lucide-react';
import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';

export function MirageSection() {
  return (
    <section id="mirage" aria-labelledby="mirage-title" className="scroll-mt-16 border-y border-[#eadedc] bg-[#faf7f5] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-8 md:grid-cols-2 lg:gap-16">
        <div className="max-w-lg">
          <SafeImage src="/src/assets/images/nova-real/mirage.png" alt="Mirage" width={600} height={140}
            className="mb-6 h-auto w-40 mix-blend-multiply sm:w-48" />
          <h2 id="mirage-title" className="text-3xl font-bold leading-tight tracking-tight text-[#241e20] sm:text-4xl">
            Promotores verificados de Mirage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#54494a] sm:text-lg">
            ¿Qué minisplit necesita tu espacio? En Nova Aura te ayudamos a elegir la capacidad de tu equipo Mirage y nos encargamos de la instalación.
          </p>
          <a href={NOVA_AURA_COMPANY.googleMapsUrl} target="_blank" rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#ad1630] underline decoration-current/40 underline-offset-4 hover:decoration-current">
            Ver fotos de Nova Aura en Google Maps <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <figure>
          <div className="grid grid-cols-[1.55fr_1fr] items-center gap-2 sm:gap-3">
            <SafeImage src="/src/assets/images/nova-real/cajas-mirage.webp"
              alt="Varias cajas de minisplits Mirage apiladas en el local de Nova Aura."
              width={1100} height={619} className="h-auto w-full rounded-xl" />
            <SafeImage src="/src/assets/images/nova-real/equipos-mirage.webp"
              alt="Cajas Mirage junto a manómetros y herramientas de instalación."
              width={619} height={1100} className="h-auto w-full rounded-xl" />
          </div>
          <figcaption className="mt-3 text-sm text-[#54494a]">Equipos Mirage y herramientas de instalación en Nova Aura.</figcaption>
        </figure>
      </div>
    </section>
  );
}
