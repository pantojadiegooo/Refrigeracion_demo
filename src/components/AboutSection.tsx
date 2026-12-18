import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="quienes-somos"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Part 1: Mirrored 4 + 8 Company History Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start">
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#0EA5E9]">Nuestra historia</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
              Quiénes somos
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[15px] sm:text-lg leading-relaxed text-[#0369A1]">
              En <strong className="font-semibold text-[#0C4A6E]">Nova Aura</strong> somos especialistas
              en aire acondicionado y refrigeración. Desde Iztapalapa, atendemos hogares y negocios
              con diagnóstico preciso, puntualidad y trato cercano.
            </p>
          </div>
        </div>

        {/* Part 2: Editorial Photography Aligned to max-w-7xl */}
        <figure className="my-8 sm:my-12">
          <div className="w-full rounded-3xl overflow-hidden border border-[#C5E6FC] bg-[#F3FAFF] aspect-[16/10] sm:aspect-[16/9] max-h-[560px] shadow-[0_20px_50px_-32px_rgba(2,132,199,0.4)]">
            <SafeImage
              src={NOVA_AURA_COMPANY.aboutImage}
              alt="Especialista técnico de Nova Aura realizando calibración digital de presión y mantenimiento preventivo en unidad condensadora blanca"
              fallbackTitle="Nova Aura · Mantenimiento Técnico Certificado"
              width={1376}
              height={768}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm text-[#0369A1]">
            <span>Calibración digital de presión y revisión integral en campo</span>
            <span className="text-[#0284C7] sm:text-[#0369A1]">
              Nova Aura · Refrigeración y Aire Acondicionado
            </span>
          </figcaption>
        </figure>

        {/* Part 3: Exact Mirrored 4 + 8 Preventive & Corrective Maintenance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start pt-1">
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#0EA5E9]">
              Mantenimiento técnico
            </p>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-[-0.025em] text-[#0C4A6E]">
              Cuidamos tu equipo
            </h3>
          </div>
          <div className="md:col-span-8 space-y-3.5 sm:space-y-4 text-[15px] sm:text-lg leading-relaxed text-[#0369A1]">
            <p>
              Limpiamos, revisamos y verificamos el funcionamiento de tu equipo para evitar fallas,
              mejorar su eficiencia y prolongar su vida útil.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
