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
const AIR_PATHS = [
  'M 239 226 C 335 252 350 338 450 360 C 555 385 576 239 700 269 C 846 304 829 481 702 480 C 592 480 554 389 647 351 C 787 295 938 528 1430 418',
  'M 257 229 C 355 251 376 320 472 344 C 583 367 594 219 716 251 C 870 289 845 501 694 499 C 571 497 534 369 638 333 C 795 278 954 508 1434 384',
  'M 277 234 C 377 253 404 304 495 327 C 607 352 615 204 734 237 C 897 278 865 523 681 518 C 549 512 513 350 626 316 C 809 261 974 483 1434 355',
  'M 300 236 C 395 250 426 287 516 309 C 636 331 637 189 753 221 C 928 269 890 541 668 534 C 524 529 491 333 611 301 C 826 246 995 459 1436 329',
  'M 228 224 C 303 260 340 395 480 420 C 650 449 772 339 915 407 C 1027 461 1045 584 1179 591 C 1300 598 1348 554 1436 523',
];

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
      <div className="nova-hero__ambient" aria-hidden="true">
        <svg className="nova-hero__ambient-air" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="nova-ambient-colour" x1="0" y1="610" x2="1390" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1BA9E7" stopOpacity=".12" />
              <stop offset=".38" stopColor="#29B7EC" stopOpacity=".82" />
              <stop offset=".68" stopColor="#7DDBFF" stopOpacity=".7" />
              <stop offset="1" stopColor="#D5F7FF" stopOpacity=".05" />
            </linearGradient>
          </defs>
          <path className="nova-hero__ambient-bed" d="M-120 676 C 90 549 274 738 483 621 C 651 527 532 475 484 531 C 435 589 610 662 773 533 C 994 359 1227 321 1510 152" />
          <path className="nova-hero__ambient-streak" pathLength="1" d="M-120 676 C 90 549 274 738 483 621 C 651 527 532 475 484 531 C 435 589 610 662 773 533 C 994 359 1227 321 1510 152" />
          <path className="nova-hero__ambient-streak nova-hero__ambient-streak--second" pathLength="1" d="M-120 696 C 93 565 283 751 502 640 C 678 552 551 488 502 543 C 443 608 631 689 795 553 C 1002 382 1238 342 1510 176" />
          <path className="nova-hero__ambient-streak nova-hero__ambient-streak--third" pathLength="1" d="M-116 715 C 96 584 299 770 520 661 C 701 572 568 512 522 564 C 466 631 655 711 821 576 C 1022 401 1246 365 1512 200" />
        </svg>
      </div>

      <div className="nova-hero__layout">
        <div className="nova-hero__content">
          <div className="nova-hero__intro">
            <h1 id="hero-title" className="nova-hero__title">
              <span className="nova-hero__title-line">Respira un</span>
              <span className="nova-hero__title-line nova-hero__title-line--accent">aire nuevo.</span>
            </h1>
            <SafeImage src="/src/assets/images/nova-real/pinguino-nova-aura.jpg"
              alt="Pingüino técnico de Nova Aura con uniforme rojo y manómetros"
              width={1066} height={1599} loading="eager" className="nova-hero__mascot" />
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
                <linearGradient id="nova-air-bed" x1="240" y1="225" x2="1376" y2="566" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E7FBFF" stopOpacity=".1" />
                  <stop offset=".19" stopColor="#A7ECFF" stopOpacity=".68" />
                  <stop offset=".48" stopColor="#38C8FF" stopOpacity=".55" />
                  <stop offset=".78" stopColor="#BDF5FF" stopOpacity=".58" />
                  <stop offset="1" stopColor="#E8FDFF" stopOpacity=".08" />
                </linearGradient>
                <linearGradient id="nova-air-light" x1="240" y1="225" x2="1376" y2="566" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" stopOpacity=".55" />
                  <stop offset=".25" stopColor="#B8F6FF" />
                  <stop offset=".52" stopColor="#F8FFFF" />
                  <stop offset=".78" stopColor="#73DFFF" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity=".2" />
                </linearGradient>
                <linearGradient id="nova-air-blue" x1="240" y1="226" x2="1370" y2="564" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6CDDFF" stopOpacity=".5" />
                  <stop offset=".42" stopColor="#1CAEEB" />
                  <stop offset=".73" stopColor="#72E4FF" />
                  <stop offset="1" stopColor="#BDF5FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              {AIR_PATHS.map((d, index) => (
                <g key={index}>
                  <path d={d} className="nova-air__halo" strokeWidth={index === 0 ? 25 : 12} />
                  <path d={d} className="nova-air__thread" strokeWidth={index === 0 ? 3.5 : 1.7} />
                  <path d={d} pathLength="1" className={`nova-air__pulse nova-air__pulse--${index}`} strokeWidth={index === 0 ? 5 : 3.2} />
                  <path d={d} pathLength="1" className={`nova-air__blue-pulse nova-air__pulse--${index}`} strokeWidth={index === 0 ? 3 : 2} />
                </g>
              ))}
              <path className="nova-air__particles" pathLength="1" d={AIR_PATHS[1]} strokeWidth="4" />
              <path className="nova-air__particles nova-air__particles--second" pathLength="1" d={AIR_PATHS[4]} strokeWidth="3" />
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
