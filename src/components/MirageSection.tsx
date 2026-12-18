import { BadgeCheck } from 'lucide-react';
import { Gallery } from './Gallery';
import { SafeImage } from './SafeImage';

export function MirageSection() {
  return (
    <section id="mirage" aria-labelledby="mirage-title" className="scroll-mt-16 border-y border-[#eadedc] bg-[#faf7f5] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-8 md:grid-cols-2 lg:gap-16">
        <div className="max-w-lg">
          <SafeImage src="/src/assets/images/nova-real/mirage.png" alt="Mirage" width={600} height={140}
            className="mb-6 h-auto w-40 mix-blend-multiply sm:w-48" />
          <h2 id="mirage-title" className="text-3xl font-bold leading-tight tracking-tight text-[#241e20] sm:text-4xl">
            Promotores verificados de <span className="whitespace-nowrap">Mirage <BadgeCheck aria-hidden="true" className="inline-block size-8 fill-[#137dcc] stroke-white align-middle" /></span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#54494a] sm:text-lg">
            ¿Qué minisplit necesita tu espacio? En Nova Aura te ayudamos a elegir la capacidad de tu equipo Mirage y nos encargamos de la instalación.
          </p>
          
        </div>
        <Gallery label="Mirage" photos={['cajas','equipos','maps4','maps7','exterior','instalacion']} className="w-full aspect-[4/3] rounded-2xl" />
      </div>
    </section>
  );
}

