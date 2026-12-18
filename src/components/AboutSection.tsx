import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';

const maintenanceBrochure = `${import.meta.env.BASE_URL}src/assets/images/client/mantenimiento-preventivo.jpg`;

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
            <p className="text-xs sm:text-sm font-semibold text-[#0EA5E9]">Quiénes somos</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
              Nuestra historia
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[15px] sm:text-lg leading-relaxed text-[#0369A1]">
              En <strong className="font-semibold text-[#0C4A6E]">Nova Aura</strong> no solo vendemos
              aires, resolvemos climas. Desde Iztapalapa, atendemos hogares y negocios con
              soluciones de aire acondicionado y refrigeración.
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
        </figure>

        <div className="grid items-center gap-6 rounded-3xl bg-[#F3FAFF] p-5 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,18rem)] sm:gap-10 sm:p-8 lg:p-12">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold tracking-tight text-[#0C4A6E] sm:text-3xl">
              Mantenimiento técnico
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#33556b] sm:text-lg">
              El polvo, la pelusa y el sarro afectan el rendimiento de tu equipo. Realizamos
              limpieza, revisión y mantenimiento para prevenir fallas y prolongar su vida útil.
            </p>
            <a href={maintenanceBrochure} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#075985] underline underline-offset-4">
              Ver folleto de mantenimiento
            </a>
          </div>
          <img src={maintenanceBrochure} alt="Folleto de mantenimiento de Nova Aura con su pingüino técnico de uniforme azul y manómetros."
            width={1080} height={1080} loading="lazy" decoding="async"
            className="mx-auto h-auto w-full max-w-72" />
        </div>
      </div>
    </section>
  );
}
