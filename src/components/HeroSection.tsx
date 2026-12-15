import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Minus, Plus, Wind } from 'lucide-react';
import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { computeComfortRecommendation } from '../utils/catalog';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onRequestService: () => void;
}

const TEMP_PRESETS = [
  { name: 'Intenso', temp: '19°C', value: 19 },
  { name: 'Confort', temp: '22°C', value: 22 },
  { name: 'Eco', temp: '25°C', value: 25 },
];

export function HeroSection({ onRequestService }: HeroSectionProps) {
  const [targetTemp, setTargetTemp] = useState<number>(22);
  const comfort = computeComfortRecommendation(targetTemp);

  const auraSpeedStyle = {
    '--aura-speed': `${comfort.airflowSpeedSeconds}s`,
  } as CSSProperties;

  return (
    <section
      id="inicio"
      style={auraSpeedStyle}
      className="relative overflow-hidden scroll-mt-16 bg-gradient-to-b from-[#F2F9FF] via-white to-white pt-7 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24"
    >
      {/* Subtle architectural sky-blue airflow currents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aura-drift absolute -top-28 -right-24 w-[38rem] h-[38rem] rounded-full bg-gradient-to-br from-[#BAE6FD]/55 via-[#E0F2FE]/45 to-transparent blur-3xl" />
        <div className="aura-drift absolute top-40 -left-32 w-[30rem] h-[30rem] rounded-full bg-gradient-to-tr from-[#E0F2FE]/60 via-[#F0F9FF]/40 to-transparent blur-3xl" />
        <svg
          className="aura-breeze absolute top-14 left-0 w-full h-64 opacity-45"
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 185C180 115 410 235 720 150C1030 65 1230 165 1520 95"
            stroke="#7DD3FC"
            strokeWidth="1.25"
          />
          <path
            d="M-80 218C220 148 470 250 780 176C1080 102 1270 190 1520 128"
            stroke="#BAE6FD"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative & Primary Action Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 sm:gap-8">
            <div className="space-y-4 sm:space-y-6">
              <p className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-2 text-xs sm:text-sm font-medium text-[#0369A1]">
                <span>{NOVA_AURA_COMPANY.tagline}</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#7DD3FC]">
                  ·
                </span>
                <span className="text-[#0284C7] sm:text-[#0369A1]">
                  {NOVA_AURA_COMPANY.shortLocation}
                </span>
              </p>

              <h1 className="text-[clamp(2rem,7.2vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0C4A6E] max-w-xl">
                Climatización precisa para espacios que respiran confort.
              </h1>

              <p className="text-[15px] sm:text-lg leading-relaxed text-[#0369A1] max-w-xl">
                En Nova Aura diseñamos, instalamos y cuidamos sistemas de aire acondicionado,
                refrigeración y ductería con diagnóstico técnico honesto y acabados limpios en cada
                hogar y negocio de la Ciudad de México.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <button
                  type="button"
                  onClick={onRequestService}
                  className="btn-aura-primary btn-aura-icon-mobile w-full sm:w-auto min-h-12 px-2 sm:pl-6 sm:pr-2 py-2 text-sm sm:text-base whitespace-nowrap shrink-0 group"
                >
                  <span>Solicitar servicio</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>

                <a
                  href="#proyectos"
                  className="btn-aura-outline w-full sm:w-auto min-h-12 px-6 py-2.5 text-sm sm:text-base whitespace-nowrap shrink-0"
                >
                  Explorar proyectos
                </a>
              </div>
            </div>

            {/* Interactive Comfort Simulator Studio — Domain-Native Creative Element */}
            <div className="rounded-3xl sm:rounded-[1.75rem] bg-white/94 backdrop-blur-sm border border-[#CBE9FD] p-4 sm:p-6 shadow-[0_18px_40px_-24px_rgba(14,165,233,0.38)]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#E4F4FF]">
                <div className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] border border-[#CBE9FD] flex items-center justify-center text-[#0284C7] shrink-0">
                    <Wind className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="text-xs sm:text-sm font-semibold text-[#0C4A6E] leading-tight">
                      Confort térmico
                    </p>
                    <p className="text-xs text-[#0369A1] leading-tight mt-0.5">
                      {comfort.modeLabel}
                    </p>
                  </div>
                </div>

                {/* Row 1 on mobile: Centered symmetrical -  22°C  + stepper */}
                <div className="flex items-center justify-center gap-4 sm:gap-2.5 shrink-0">
                  <button
                    type="button"
                    aria-label="Disminuir temperatura objetivo"
                    onClick={() => setTargetTemp((t) => Math.max(18, t - 1))}
                    disabled={targetTemp <= 18}
                    className="w-11 h-11 rounded-full border border-[#CBE9FD] bg-[#F3FAFF] hover:bg-[#E0F2FE] hover:border-[#38BDF8] disabled:opacity-40 flex items-center justify-center text-[#0C4A6E] transition-colors cursor-pointer shrink-0"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="hero-temp-readout"
                    className="tabular-nums text-2xl font-bold tracking-[-0.03em] text-[#0C4A6E] min-w-[4.5rem] text-center"
                  >
                    {comfort.temperatureC}°C
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar temperatura objetivo"
                    onClick={() => setTargetTemp((t) => Math.min(26, t + 1))}
                    disabled={targetTemp >= 26}
                    className="w-11 h-11 rounded-full border border-[#CBE9FD] bg-[#F3FAFF] hover:bg-[#E0F2FE] hover:border-[#38BDF8] disabled:opacity-40 flex items-center justify-center text-[#0C4A6E] transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Row 2 on mobile: 3 identical 44px preset pills */}
              <div className="pt-4 space-y-3">
                <div
                  role="group"
                  aria-label="Modos rápidos de temperatura"
                  className="grid grid-cols-3 gap-2"
                >
                  {TEMP_PRESETS.map((preset) => {
                    const isActive = targetTemp === preset.value;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setTargetTemp(preset.value)}
                        aria-pressed={isActive}
                        className={`min-h-11 w-full px-1.5 sm:px-3 py-1.5 rounded-full flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 leading-tight font-semibold transition-all text-center cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white shadow-[0_6px_16px_-8px_rgba(2,132,199,0.6)]'
                            : 'bg-[#F3FAFF] text-[#0369A1] border border-[#D8EEFE] hover:bg-[#E4F4FF] hover:border-[#7DD3FC]'
                        }`}
                      >
                        <span className="text-xs whitespace-nowrap">{preset.name}</span>
                        <span aria-hidden="true" className="hidden sm:inline opacity-65">
                          ·
                        </span>
                        <span className="text-[11px] sm:text-xs tabular-nums opacity-95 whitespace-nowrap">
                          {preset.temp}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-center sm:text-left text-xs text-[#0369A1]">
                  <span>{comfort.efficiencyNote}</span>
                  <span className="font-semibold text-[#0C4A6E] sm:text-right">
                    {comfort.suggestedSystem}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dominant Architectural Photography Frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-3xl sm:rounded-[2rem] overflow-hidden border border-[#CBE9FD] bg-[#F3FAFF] shadow-[0_26px_64px_-32px_rgba(2,132,199,0.45)] aspect-[16/11] sm:aspect-auto sm:min-h-[420px] lg:min-h-full">
              <SafeImage
                src={NOVA_AURA_COMPANY.heroImage}
                alt="Sala residencial contemporánea luminosa en tonos blanco y azul cielo climatizada con aire acondicionado inverter de pared"
                fallbackTitle="Nova Aura · Climatización Arquitectónica"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width={1376}
                height={768}
                className="w-full h-full object-cover object-[10%_center]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-[#0C4A6E]/80 via-[#0C4A6E]/30 to-transparent" />
              <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-5 flex items-end justify-between gap-3 text-white">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-medium text-[#E0F2FE]">
                    Clima silencioso · Acabado limpio
                  </p>
                  <p className="text-sm sm:text-lg font-semibold leading-snug tracking-[-0.02em]">
                    Aire puro y temperatura estable todo el año
                  </p>
                </div>
                <span className="tabular-nums text-[11px] sm:text-xs font-semibold text-[#E0F2FE] whitespace-nowrap shrink-0">
                  {comfort.temperatureC}°C ideal
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
