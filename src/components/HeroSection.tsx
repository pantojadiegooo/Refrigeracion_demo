import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';
import './HeroSection.css';

interface HeroSectionProps {
  onRequestService: () => void;
}

export function HeroSection({ onRequestService }: HeroSectionProps) {
  return (
    <section id="inicio" className="nova-hero" aria-labelledby="hero-title">
      <div className="nova-hero__ambient" aria-hidden="true">
        <svg className="nova-hero__current" viewBox="0 0 1440 635" fill="none" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="nova-hero-current-color" x1="0" y1="490" x2="1440" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" stopOpacity="0" />
              <stop offset=".28" stopColor="#38BDF8" stopOpacity=".65" />
              <stop offset=".6" stopColor="#7DD3FC" stopOpacity=".8" />
              <stop offset="1" stopColor="#BAE6FD" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="nova-hero__current-trace"
            d="M-110 560C144 413 327 591 605 494C874 400 792 233 664 277C562 312 697 429 840 328C1021 201 1170 72 1510 145"
            pathLength="1"
            stroke="url(#nova-hero-current-color)"
            strokeWidth="1.5"
          />
          <path
            className="nova-hero__current-trace nova-hero__current-trace--secondary"
            d="M-110 578C149 432 342 607 623 514C898 424 821 246 691 288C586 322 725 448 868 345C1038 224 1191 95 1510 165"
            pathLength="1"
            stroke="url(#nova-hero-current-color)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="nova-hero__layout">
        <div className="nova-hero__content">
          <h1 id="hero-title" className="nova-hero__title">
            Climatiza tu espacio.
            <span>Respira confort.</span>
          </h1>
          <p className="nova-hero__description">
            Aire acondicionado, refrigeración y ductería. Venta, instalación,
            mantenimiento y reparación con atención especializada.
          </p>

          <div className="nova-hero__actions">
            <button
              type="button"
              onClick={onRequestService}
              className="nova-hero__primary"
            >
              Solicitar servicio
              <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
            </button>
            <a href="#especialidades" className="nova-hero__secondary">
              Ver especialidades
              <ArrowDownRight size={19} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="nova-hero__visual">
          <div className="nova-hero__photo-frame">
            <SafeImage
              src={NOVA_AURA_COMPANY.heroImage}
              alt="Sala contemporánea y luminosa con un equipo de aire acondicionado instalado en la pared."
              fallbackTitle="Nova Aura"
              className="nova-hero__photo"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              width={1376}
              height={768}
            />
          </div>
          <svg
            className="nova-hero__photo-current"
            viewBox="0 0 720 520"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="nova-hero-photo-air" x1="36" y1="450" x2="710" y2="195" gradientUnits="userSpaceOnUse">
                <stop stopColor="#BAE6FD" stopOpacity="0" />
                <stop offset=".27" stopColor="#E0F7FF" stopOpacity=".9" />
                <stop offset=".58" stopColor="#BCEBFF" stopOpacity=".65" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="nova-hero__photo-trace"
              d="M-60 460C124 378 255 520 434 421C615 321 570 253 780 229"
              pathLength="1"
              stroke="url(#nova-hero-photo-air)"
              strokeWidth="2"
            />
            <path
              className="nova-hero__photo-trace nova-hero__photo-trace--secondary"
              d="M-60 482C121 399 274 537 453 439C633 340 587 272 780 249"
              pathLength="1"
              stroke="url(#nova-hero-photo-air)"
              strokeWidth="1.2"
            />
          </svg>
        </figure>
      </div>
    </section>
  );
}
