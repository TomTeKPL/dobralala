import { useState } from 'react';
import {
  Building2,
  GitCompareArrows,
  Menu,
  Package,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import type { MarketMode } from '../types';

interface NavbarProps {
  mode: MarketMode;
  onModeChange: (mode: MarketMode) => void;
  cartCount: number;
  compareCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onOpenCompare: () => void;
}

export function Navbar({
  mode,
  onModeChange,
  cartCount,
  compareCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenCompare,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: '#katalog', label: 'Katalog' },
    { href: '#konfigurator', label: 'Konfigurator' },
    { href: '#marki', label: 'Marki' },
    { href: '#hurt', label: 'Hurt B2B' },
    { href: '#faq', label: 'FAQ' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('katalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E4E1DB]">
      {/* Announcement bar */}
      <div className="bg-[#1F3A3D] text-[#F2F0EC] text-[11px] sm:text-xs tracking-wide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <Package className="w-3.5 h-3.5 shrink-0 text-[#E0B7A4]" />
            <span className="truncate">
              Wysyłka z Krakowa w 24h • Karton wygląda jak pralka Boscha • Zero pytań o byłe • HS 3926
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#C7D2D3]">
            <span>B2B Desk: +48 12 800 41 20</span>
            <span>PN–PT 08:00–17:00</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-lg bg-[#141416] text-white flex items-center justify-center transition-colors group-hover:bg-[#1F3A3D]">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="4" y="4" width="7" height="7" rx="1.5" />
                <circle cx="16.5" cy="7.5" r="3.5" />
                <path d="M4 17.5C4 15.567 5.567 14 7.5 14H16.5C18.433 14 20 15.567 20 17.5C20 19.433 18.433 21 16.5 21H7.5C5.567 21 4 19.433 4 17.5Z" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg tracking-tight text-[#141416]">
                ElastoForm<span className="text-[#C25B38]">.</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8A867E] mt-0.5 hidden sm:block">
                Asia Direct Europe
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5C5A55]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#141416] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* B2C / B2B Switch */}
            <div
              className="hidden sm:flex items-center p-1 rounded-full bg-[#F2F0EC] border border-[#E4E1DB]"
              role="group"
              aria-label="Tryb cenowy"
            >
              <button
                type="button"
                onClick={() => onModeChange('b2c')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  mode === 'b2c'
                    ? 'bg-white text-[#141416] shadow-sm'
                    : 'text-[#5C5A55] hover:text-[#141416]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Detal
              </button>
              <button
                type="button"
                onClick={() => onModeChange('b2b')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  mode === 'b2b'
                    ? 'bg-[#1F3A3D] text-white shadow-sm'
                    : 'text-[#5C5A55] hover:text-[#141416]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Hurt B2B
              </button>
            </div>

            {/* Search button */}
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Szukaj w katalogu"
              className="p-2 rounded-full text-[#5C5A55] hover:text-[#141416] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            {/* Compare button */}
            <button
              type="button"
              onClick={onOpenCompare}
              aria-label="Porównaj modele"
              className="relative p-2 rounded-full text-[#5C5A55] hover:text-[#141416] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
            >
              <GitCompareArrows className="w-5 h-5" />
              {compareCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#C25B38] text-white text-[10px] font-mono font-semibold flex items-center justify-center">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Cart button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Otwórz koszyk"
              className="relative flex items-center gap-2 pl-2.5 pr-3 sm:pr-4 py-2 rounded-full bg-[#141416] text-white hover:bg-[#1F3A3D] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-medium hidden sm:inline">Koszyk</span>
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-white/15 text-[11px] font-mono font-semibold">
                {cartCount}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden p-2 rounded-full text-[#141416] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable search bar */}
        {searchOpen && (
          <form onSubmit={handleSearchSubmit} className="pb-4 animate-fade-in">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#8A867E] absolute left-4 pointer-events-none" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Szukaj po modelu, marce, SKU (np. Kuroda, EvoGel, KUR-HT4)..."
                className="w-full pl-11 pr-24 py-3 rounded-xl bg-white border border-[#E4E1DB] text-sm text-[#141416] placeholder:text-[#8A867E] focus:outline-none focus:border-[#1F3A3D] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-20 text-xs text-[#8A867E] hover:text-[#141416] px-2 py-1 cursor-pointer"
                >
                  Wyczyść
                </button>
              )}
              <button
                type="submit"
                className="absolute right-2 px-3.5 py-1.5 rounded-lg bg-[#1F3A3D] text-white text-xs font-medium hover:bg-[#162A2C] transition-colors cursor-pointer"
              >
                Pokaż
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Mobile drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4E1DB] bg-[#FAF9F7] animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
            {/* Mobile B2C / B2B toggle */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F2F0EC] border border-[#E4E1DB]">
              <button
                type="button"
                onClick={() => onModeChange('b2c')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'b2c' ? 'bg-white text-[#141416] shadow-sm' : 'text-[#5C5A55]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Ceny detaliczne (brutto)
              </button>
              <button
                type="button"
                onClick={() => onModeChange('b2b')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'b2b' ? 'bg-[#1F3A3D] text-white shadow-sm' : 'text-[#5C5A55]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Hurt B2B (netto)
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-[#E4E1DB]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#141416] flex items-center justify-between"
                >
                  {link.label}
                  <span className="text-[#8A867E] text-sm">→</span>
                </a>
              ))}
            </nav>

            <div className="pt-2 text-xs font-mono text-[#8A867E] flex flex-col gap-1">
              <span>Magazyn Centralny: ul. Rybitwy 114, 31-580 Kraków</span>
              <span>B2B Desk: +48 12 800 41 20 • hurt@elastoform.example</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
