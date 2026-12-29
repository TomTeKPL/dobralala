import { ArrowRight, CheckCircle2, Globe2, Layers, ShieldCheck, Truck } from 'lucide-react';
import type { MarketMode } from '../types';

interface HeroProps {
  mode: MarketMode;
}

export function Hero({ mode }: HeroProps) {
  const stats = [
    { label: 'Marki z Azji', value: '4', sub: 'Osaka • Seul • Shenzhen • Taichung' },
    { label: 'Poziom dramatu', value: '0,0%', sub: 'Test ciszy na maratonie LOTR' },
    { label: 'Głębokości wkładów', value: '15–21 cm', sub: 'Quick-Wash wyjmowany w 4 s' },
    { label: 'Rozmiary biustu', value: 'A – G', sub: 'Gel-Core lub ultralekki Hollow' },
  ];

  return (
    <section className="relative overflow-hidden bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left editorial copy */}
          <div className="lg:col-span-6 space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E4E1DB] text-xs font-medium text-[#1F3A3D]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>
                {mode === 'b2b'
                  ? 'Aktywny cennik hurtowy B2B (NETTO + progi paletowe)'
                  : 'Oficjalny dystrybutor • Sezon Wiosna / Zima 2026'}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#141416]">
              Idealna partnerka 2.0. Zero fochów, pełna wymiana części.
            </h1>

            <p className="text-base sm:text-lg text-[#5C5A55] leading-relaxed max-w-xl">
              Główny dystrybutor i hurtownia nowoczesnych lalek towarzyszących marek{' '}
              <strong className="font-medium text-[#141416]">Kuroda Atelier</strong>,{' '}
              <strong className="font-medium text-[#141416]">HanaSoft Dynamics</strong>,{' '}
              <strong className="font-medium text-[#141416]">Shenzhen PolyForm</strong> i{' '}
              <strong className="font-medium text-[#141416]">Taipei Lab</strong>.
              Nie pyta „czy widziałeś moją koleżankę?”, nie krytykuje Twojego konta Steam i ma wymienne wkłady 15–21 cm oraz biusty A–G.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="#konfigurator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#141416] text-white text-sm font-medium hover:bg-[#1F3A3D] transition-colors"
              >
                Skonfiguruj ideał
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#CFC9BF] text-[#141416] text-sm font-medium hover:border-[#141416] transition-colors"
              >
                Katalog i części zamienne
              </a>
            </div>

            {/* Trust bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E4E1DB] text-xs text-[#5C5A55]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1F3A3D] shrink-0" />
                <span>0% szans na ghosting</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1F3A3D] shrink-0" />
                <span>Karton jak drukarka 3D</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#1F3A3D] shrink-0" />
                <span>Wkłady 15–21 cm od ręki</span>
              </div>
            </div>
          </div>

          {/* Right visual showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#E4E1DB] bg-[#F2F0EC] aspect-[16/11] shadow-[0_24px_60px_-24px_rgba(20,20,22,0.18)]">
              <img
                src="/images/hero-showroom.jpg"
                alt="Minimalistyczny showroom ekspozycyjny modeli polimerowych ElastoForm"
                className="w-full h-full object-cover"
              />
              {/* Subtle architectural caption card */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-xs bg-[#FAF9F7]/92 backdrop-blur-md border border-[#E4E1DB] rounded-xl p-3.5 shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A867E]">
                    Showroom Kraków • Hala B2
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                </div>
                <p className="text-xs font-medium text-[#141416] leading-snug">
                  Na magazynie: Kuroda „Zero Dramatu”, wymienne biusty Gel-Core C–G i kanały Deep Spec 21 cm.
                </p>
              </div>
            </div>

            {/* Subtle origin indicator floating top-right */}
            <div className="hidden sm:flex items-center gap-2 absolute -top-3 -right-3 bg-white border border-[#E4E1DB] rounded-full px-3.5 py-2 shadow-sm text-[11px] font-mono text-[#141416]">
              <Globe2 className="w-3.5 h-3.5 text-[#C25B38]" />
              <span>JP • KR • CN • TW → PL</span>
            </div>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E4E1DB] border border-[#E4E1DB] rounded-2xl overflow-hidden">
          {stats.map((item) => (
            <div key={item.label} className="p-5 sm:p-6 bg-white">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#141416] tracking-tight">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#141416] mt-1">{item.label}</div>
              <div className="text-[11px] text-[#8A867E] mt-0.5 leading-snug">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
