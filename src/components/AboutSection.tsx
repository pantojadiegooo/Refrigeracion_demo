
import { SafeImage } from './SafeImage';


export function AboutSection() {
  return (
    <section
      id="quienes-somos"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid items-center gap-8 md:gap-14 md:grid-cols-[.85fr_1.15fr]"><header className="text-center md:text-left">
          <p className="mb-2 text-sm font-semibold text-[#0369A1]">¿Quiénes somos?</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0C4A6E]">Nuestra historia</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0369A1] text-pretty">
            En <strong className="text-[#0C4A6E]">Nova Aura</strong> no solo vendemos aire, resolvemos climas. Desde Iztapalapa atendemos hogares y negocios con soluciones de aire acondicionado y refrigeración.
          </p>
        </header>
        <figure className="mx-auto w-full max-w-[600px] overflow-hidden rounded-3xl">
          <SafeImage src="./src/assets/images/nova-real/instalacion-nova-aura-hd.jpg"
            alt="Técnico de Nova Aura durante la instalación de aire acondicionado"
            width={1152} height={2048}
            className="block w-full h-auto aspect-[4/5] sm:aspect-[10/11] object-cover object-[50%_44%]" />
        </figure>
      </div>
    </section>
  );
}

