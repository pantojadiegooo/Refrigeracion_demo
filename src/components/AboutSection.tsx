import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';


export function AboutSection() {
  return (
    <section
      id="quienes-somos"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold text-[#0369A1]">¿Quiénes somos?</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0C4A6E]">Nuestra historia</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0369A1] text-pretty">
            En <strong className="text-[#0C4A6E]">Nova Aura</strong> no solo vendemos aire, resolvemos climas. Desde Iztapalapa atendemos hogares y negocios con soluciones de aire acondicionado y refrigeración.
          </p>
        </header>
        <figure className="mt-8 sm:mt-10">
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
      </div>
    </section>
  );
}

