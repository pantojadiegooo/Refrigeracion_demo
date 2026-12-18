
import { SafeImage } from './SafeImage';


export function AboutSection() {
  return (
    <section
      id="quienes-somos"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid items-center gap-8 md:grid-cols-2"><header className="text-center md:text-left">
          <p className="mb-2 text-sm font-semibold text-[#0369A1]">¿Quiénes somos?</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0C4A6E]">Nuestra historia</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0369A1] text-pretty">
            En <strong className="text-[#0C4A6E]">Nova Aura</strong> no solo vendemos aire, resolvemos climas. Desde Iztapalapa atendemos hogares y negocios con soluciones de aire acondicionado y refrigeración.
          </p>
        </header>
        <figure className="mx-auto grid w-full max-w-[410px] grid-cols-2 gap-2">
{['t14','t3'].map((id,i)=><SafeImage key={id} src={'./src/assets/images/nova-real/'+id+'.jpg'} alt={i?'Unidades exteriores durante la instalación':'Técnico de Nova Aura instalando equipos de aire acondicionado'} width={195} height={325} className="w-full rounded-2xl"/>)}
</figure>
      </div>
    </section>
  );
}

