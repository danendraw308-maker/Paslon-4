import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SiteTranslation } from '../data/translations';

interface NavbarProps {
  t: SiteTranslation;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ t, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'visi-misi', label: t.nav.visiMisi },
    { id: 'proker', label: t.nav.proker },
    { id: 'quiz', label: t.nav.quiz },
    { id: 'games', label: t.nav.games },
    { id: 'poster', label: t.nav.poster },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F8F7]/95 backdrop-blur-md border-b border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="font-display text-base sm:text-xl font-extrabold tracking-tight text-[#102D3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D3A]"
        >
          PASLON 4 · Chances4 life
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigasi Utama">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="text-sm font-medium text-[#2F4852] hover:text-[#102D3A] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D3A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('aspirasi')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[#102D3A] text-[#CBEB5B] hover:bg-[#164447] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D3A]"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#10232A]/15 text-[#102D3A] hover:bg-[#10232A]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#10232A]/10 bg-[#F6F8F7] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#102D3A] hover:bg-[#10232A]/5 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('aspirasi')}
            className="w-full mt-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#102D3A] text-[#CBEB5B] hover:bg-[#164447] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.nav.cta}
          </button>
        </div>
      )}
    </header>
  );
}
