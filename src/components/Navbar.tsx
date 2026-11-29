import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SocialLinks } from './SocialLinks';

interface NavbarProps {
  onNavigateBooking: () => void;
}

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#metodo', label: 'O Método' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#planos', label: 'Planos' },
];

export function Navbar({ onNavigateBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5D7BC] bg-[#FBF7EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8 md:py-4 lg:gap-8">
        {/* Zona 1: Wordmark em linha única */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#inicio');
          }}
          className="font-display shrink-0 whitespace-nowrap text-[17px] font-semibold tracking-tight text-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9963B] sm:text-xl lg:text-2xl"
        >
          <span className="sm:hidden">Fernanda Freitas</span>
          <span className="hidden sm:inline">Nutricionista Fernanda Freitas</span>
        </a>

        {/* Zona 2: Links de navegação em linha única */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#543D30] underline-offset-4 transition-colors duration-150 hover:text-[#3B281E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9963B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Redes sociais compactas e ação principal */}
        <div className="flex shrink-0 items-center gap-2">
          <SocialLinks compact />

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateBooking();
            }}
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg bg-[#4A3224] px-3 py-1.5 text-xs font-medium text-[#FBF7EC] transition-colors duration-150 hover:bg-[#3B281E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm"
          >
            <span className="md:hidden">Agendar</span>
            <span className="hidden md:inline">Agendar consulta</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5D7BC] text-[#3B281E] transition-colors duration-150 hover:bg-[#F5ECD7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9963B] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5D7BC] bg-[#FBF7EC] px-5 py-4 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex min-h-[44px] items-center text-base font-medium text-[#3B281E] hover:text-[#6B5041]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
