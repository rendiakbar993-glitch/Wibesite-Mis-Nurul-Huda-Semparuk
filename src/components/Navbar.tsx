import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types/school';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'literasi', label: 'Pojok Literasi' },
  { id: 'numerasi', label: 'Arena Numerasi' },
  { id: 'profil', label: 'Profil Sekolah' },
  { id: 'orang-tua', label: 'Portal Orang Tua' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId, sectionId?: string) => {
    onNavigate(page, sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-sm border-b border-[#DCE6DF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('beranda')}
          className="font-display text-lg font-bold tracking-tight text-[#065F46] hover:text-[#057A55] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#057A55] cursor-pointer"
        >
          MIS Nurul Huda
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#057A55] ${
                  isActive
                    ? 'text-[#057A55] font-semibold'
                    : 'text-[#4C6156] hover:text-[#16241D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#057A55]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('orang-tua', 'ppdb-section')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057A55]"
          >
            Info PPDB
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE6DF] bg-white text-[#16241D] hover:bg-[#F1F6F3] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#057A55]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE6DF] bg-white px-4 py-4">
          <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EAF5EF] text-[#065F46] font-semibold'
                      : 'text-[#4C6156] hover:bg-[#F1F6F3] hover:text-[#16241D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('orang-tua', 'ppdb-section')}
              className="mt-2 w-full px-4 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
            >
              Info PPDB
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
