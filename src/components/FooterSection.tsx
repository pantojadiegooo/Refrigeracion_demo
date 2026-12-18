import { Mail, MapPin, Phone } from 'lucide-react';
import { NOVA_AURA_COMPANY } from '../data/novaAuraData';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.88-9.92 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13A22.7 22.7 0 0 0 14.31 4c-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

const ICON_CIRCLE_CLASS =
  'inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0369A1] text-white border border-[#7DD3FC]/35 hover:bg-[#0EA5E9] hover:border-white/50 hover:-translate-y-0.5 transition-all duration-200 shrink-0';

export function FooterSection() {
  return (
    <footer className="bg-[#0C4A6E] text-white pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-6 sm:py-7">
        {/* Row 1: Symmetrical 3-zone desktop grid / centered clean mobile stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-4 lg:gap-6">
          <div className="flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-x-2.5 gap-y-0.5 text-center lg:text-left">
            <a
              href="#inicio"
              className="inline-flex items-center min-h-11 text-xl font-bold tracking-[-0.03em] text-white hover:text-[#BAE6FD] transition-colors whitespace-nowrap"
            >
              {NOVA_AURA_COMPANY.brand}
            </a>
            <span className="text-xs text-[#BAE6FD] whitespace-nowrap">
              {NOVA_AURA_COMPANY.tagline}
            </span>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="hidden lg:flex items-center justify-center gap-5 text-xs font-medium text-[#E0F2FE]"
          >
            <a
              href="#quienes-somos"
              className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors whitespace-nowrap"
            >
              Quiénes somos
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors whitespace-nowrap"
            >
              Servicios
            </a>
            <a
              href="#especialidades"
              className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors whitespace-nowrap"
            >
              Especialidades
            </a>
            <a
              href="#resenas"
              className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors whitespace-nowrap"
            >
              Reseñas
            </a>
            <a
              href="#solicitud"
              className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors whitespace-nowrap"
            >
              Contacto
            </a>
          </nav>

          {/* 5 Circular 44x44 Icon-Only Buttons: WhatsApp, Facebook, Google Maps, Email, Phone */}
          <div
            data-testid="footer-icon-buttons"
            className="flex items-center justify-center lg:justify-end gap-3"
          >
            <a
              href={NOVA_AURA_COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp de Nova Aura"
              title="WhatsApp"
              className={ICON_CIRCLE_CLASS}
            >
              <WhatsAppIcon />
            </a>
            <a
              href={NOVA_AURA_COMPANY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Nova Aura"
              title="Facebook"
              className={ICON_CIRCLE_CLASS}
            >
              <FacebookIcon />
            </a>
            <a
              href={NOVA_AURA_COMPANY.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps de Nova Aura"
              title="Google Maps"
              className={ICON_CIRCLE_CLASS}
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={NOVA_AURA_COMPANY.emailHref}
              aria-label={`Enviar correo a ${NOVA_AURA_COMPANY.email}`}
              title={NOVA_AURA_COMPANY.email}
              className={ICON_CIRCLE_CLASS}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={NOVA_AURA_COMPANY.phoneHref}
              aria-label={`Llamar al ${NOVA_AURA_COMPANY.phoneDisplay}`}
              title={NOVA_AURA_COMPANY.phoneDisplay}
              className={ICON_CIRCLE_CLASS}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clean Slim Full-Width Divider Rule */}
        <hr className="my-4 border-0 h-px bg-[#38BDF8]/30" />

        {/* Row 2: Clean Address (No Leading Dash) + Direct Phone & Email */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-2 text-center lg:text-left text-xs text-[#E0F2FE]">
          <p className="leading-snug">{NOVA_AURA_COMPANY.address}</p>
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-2 gap-y-0 text-xs text-[#BAE6FD] shrink-0">
            <a
              href={NOVA_AURA_COMPANY.phoneHref}
              className="inline-flex items-center min-h-11 px-1 tabular-nums font-medium hover:text-white transition-colors whitespace-nowrap"
            >
              {NOVA_AURA_COMPANY.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#38BDF8]/60">
              ·
            </span>
            <a
              href={NOVA_AURA_COMPANY.emailHref}
              className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors whitespace-nowrap"
            >
              {NOVA_AURA_COMPANY.email}
            </a>
          </div>
        </div>

        {/* Row 3: Required Proposal & Photo Credits */}
        <div className="mt-2 pt-3 border-t border-[#38BDF8]/20 flex flex-col lg:flex-row items-center justify-between gap-1.5 text-center lg:text-left text-[11px] text-[#BAE6FD] leading-snug">
          <p className="font-semibold text-white">{NOVA_AURA_COMPANY.proposalCredit}</p>
          <p>{NOVA_AURA_COMPANY.photoCredit}.</p>
        </div>
      </div>
    </footer>
  );
}
