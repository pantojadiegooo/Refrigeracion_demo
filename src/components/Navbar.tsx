import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NOVA_AURA_COMPANY } from '../data/novaAuraData';

const NAV_LINKS = [
  { href: '#quienes-somos', label: 'Quiénes somos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#solicitud', label: 'Contacto' },
];

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.88-9.92 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = (restoreFocus = false) => {
    setMobileOpen(false);
    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu(true);
      }
    };

    const desktopMedia = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopMedia.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopMedia.removeEventListener('change', handleViewportChange);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D8EEFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-3 sm:gap-6">
          <a
            href="#inicio"
            onClick={() => closeMobileMenu()}
            className="inline-flex items-center min-h-11 justify-self-start text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#0C4A6E] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0"
          >
            Nova Aura
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center justify-center justify-self-center gap-7 text-sm font-medium text-[#0369A1]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative inline-flex items-center min-h-11 px-1 hover:text-[#0C4A6E] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-1 after:right-1 after:bottom-2 after:h-[1.5px] after:scale-x-0 after:origin-left after:bg-[#0EA5E9] hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end justify-self-end gap-2 sm:gap-2.5 shrink-0">
            <a
              href={NOVA_AURA_COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir directamente por WhatsApp a Nova Aura"
              className="btn-aura-primary min-h-11 px-4 sm:px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C5E6FC] text-[#0C4A6E] hover:bg-[#F3FAFF] transition-colors cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            data-testid="mobile-menu-panel"
            className="lg:hidden border-t border-[#D8EEFE] bg-white px-4 sm:px-8 py-4 space-y-3 shadow-[0_24px_48px_-24px_rgba(12,74,110,0.3)]"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => closeMobileMenu()}
                  className="min-h-11 px-4 py-2.5 rounded-xl flex items-center text-base font-medium text-[#0C4A6E] hover:bg-[#F3FAFF] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 border-t border-[#E4F4FF]">
              <a
                href={NOVA_AURA_COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeMobileMenu()}
                className="w-full btn-aura-primary min-h-12 py-3 px-5 text-sm whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp directo</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          data-testid="mobile-menu-backdrop"
          aria-hidden="true"
          onClick={() => closeMobileMenu()}
          className="lg:hidden fixed inset-0 z-30 bg-[#0C4A6E]/25 backdrop-blur-[2px]"
        />
      )}
    </>
  );
}
