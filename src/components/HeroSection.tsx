import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { NOVA_AURA_COMPANY } from '../data/novaAuraData';
import { SafeImage } from './SafeImage';
import './HeroSection.css';

interface HeroSectionProps {
  onRequestService: () => void;
}

// The scene uses the dimensions of the actual photo; the stream starts at
// the outlet of the minisplit and follows the room rather than floating randomly.
const AIR_PATHS = Array.from({length:9},(_,i)=>{
  const x=182+i*19, y=185+i*7
  return 'M '+x+' '+y+' c '+(65+i*5)+' 34 '+(150+i*13)+' '+(151-i*9)+' '+(372+i*33)+' '+(217-i*15)
})

export function HeroSection({ onRequestService }: HeroSectionProps) {
  const section = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = section.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={section}
      id="inicio"
      className="nova-hero"
      data-motion={paused || !visible ? 'paused' : 'running'}
      aria-labelledby="hero-title"
    >
      <div className="nova-hero__layout">
        <div className="nova-hero__content">
          <div className="nova-hero__intro">
            <h1 id="hero-title" className="nova-hero__title">
              <span className="nova-hero__title-line">Respira un</span>
              <span className="nova-hero__title-line nova-hero__title-line--accent">aire nuevo.</span>
            </h1>

          </div>
          <p className="nova-hero__description">
            No solo vendemos aire, resolvemos climas.
          </p>
          <div className="nova-hero__actions">
            <button type="button" onClick={onRequestService} className="nova-hero__primary">
              Solicitar servicio
              <ArrowUpRight size={21} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <a href="#especialidades" className="nova-hero__secondary">
              Ver especialidades
              <ArrowDownRight size={19} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="nova-hero__visual">
          <div className="nova-hero__scene">
            <SafeImage
              src={NOVA_AURA_COMPANY.heroImage}
              alt="Sala luminosa y contemporánea con un aire acondicionado instalado, amplios ventanales y cortinas blancas."
              fallbackTitle="Nova Aura"
              className="nova-hero__photo"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              width={1376}
              height={768}
            />
            <svg className="nova-hero__air" viewBox="0 0 1376 768" preserveAspectRatio="xMinYMid slice" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="mist" x1="0%" x2="100%">
                  <stop stopColor="white" stopOpacity="0"/>
                  <stop offset=".12" stopColor="#effcff" stopOpacity=".65"/>
                  <stop offset=".48" stopColor="#c2efff" stopOpacity=".32"/>
                  <stop offset="1" stopColor="white" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {AIR_PATHS.map((d,i)=><g key={i} stroke="url(#mist)" strokeLinecap="round">
                <path d={d} strokeWidth="16" style={{filter:'blur(8px)',opacity:.38}}/>
                <path d={d} pathLength="1" className="nova-air__pulse" style={{animationDuration:(4.8+i%4*.55)+'s',animationDelay:(-i*1.73)+'s'}}/>
              </g>)}
            </svg>
          </div>
          <div className="nova-hero__photo-tint" aria-hidden="true" />
          <button
            type="button"
            className="nova-hero__motion-toggle"
            aria-label={paused ? 'Reproducir animación del aire' : 'Pausar animación del aire'}
            title={paused ? 'Reproducir animación' : 'Pausar animación'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={17} fill="currentColor" aria-hidden="true" /> : <Pause size={17} fill="currentColor" aria-hidden="true" />}
          </button>
        </figure>
      </div>
    </section>
  );
}

