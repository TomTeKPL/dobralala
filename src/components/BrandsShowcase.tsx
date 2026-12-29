import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, X } from 'lucide-react';
import type { BrandId, BrandInfo } from '../types';
import { BRANDS } from '../data/catalog';

interface BrandsShowcaseProps {
  selectedBrand: BrandId | 'all';
  onSelectBrand: (brandId: BrandId | 'all') => void;
}

const COUNTRY_BADGE: Record<BrandInfo['countryCode'], string> = {
  JP: 'JP • Osaka',
  KR: 'KR • Seul',
  CN: 'CN • Shenzhen',
  TW: 'TW • Taichung',
};

export function BrandsShowcase({ selectedBrand, onSelectBrand }: BrandsShowcaseProps) {
  const [dossierBrand, setDossierBrand] = useState<BrandInfo | null>(null);

  const handleFilterClick = (brandId: BrandId) => {
    onSelectBrand(selectedBrand === brandId ? 'all' : brandId);
    const el = document.getElementById('katalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="marki" className="py-14 sm:py-20 bg-[#F2F0EC]/60 border-y border-[#E4E1DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C25B38] font-medium mb-2">
              Portfel marek • Wyłączna dystrybucja
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416]">
              Cztery azjatyckie manufaktury, jeden magazyn w Polsce
            </h2>
          </div>
          <p className="text-sm text-[#5C5A55] max-w-md">
            Bez pośredników, długich odpraw celnych i ryzyka transportowego. Wszystkie linie są na bieżąco zatowarowane w centrum logistycznym na krakowskich Rybitwach.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRANDS.map((brand) => {
            const isSelected = selectedBrand === brand.id;
            return (
              <div
                key={brand.id}
                className={`group rounded-2xl bg-white border transition-all duration-200 overflow-hidden flex flex-col ${
                  isSelected
                    ? 'border-[#1F3A3D] ring-1 ring-[#1F3A3D] shadow-md'
                    : 'border-[#E4E1DB] hover:border-[#CFC9BF] hover:shadow-sm'
                }`}
              >
                <div className="relative h-44 overflow-hidden bg-[#F2F0EC]">
                  <img
                    src={brand.heroImage}
                    alt={brand.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm border border-[#E4E1DB] text-[10px] font-mono font-medium text-[#141416]">
                    {COUNTRY_BADGE[brand.countryCode]}
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#141416]/80 text-white text-[10px] font-mono">
                    est. {brand.founded}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-semibold text-[#141416]">
                    {brand.name}
                  </h3>
                  <p className="text-xs font-medium text-[#1F3A3D] mt-0.5">{brand.specialty}</p>
                  <p className="text-xs text-[#5C5A55] leading-relaxed mt-3 flex-1">
                    {brand.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E4E1DB] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleFilterClick(brand.id)}
                      className="text-xs font-semibold text-[#141416] hover:text-[#1F3A3D] flex items-center gap-1 cursor-pointer"
                    >
                      {isSelected ? 'Pokaż wszystkie' : 'Filtruj modele'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDossierBrand(brand)}
                      className="text-[11px] font-mono text-[#8A867E] hover:text-[#141416] underline underline-offset-4 cursor-pointer"
                    >
                      Karta marki
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Brand Dossier Modal */}
      {dossierBrand && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141416]/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setDossierBrand(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl border border-[#E4E1DB] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 bg-[#F2F0EC]">
              <img
                src={dossierBrand.heroImage}
                alt={dossierBrand.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setDossierBrand(null)}
                aria-label="Zamknij kartę marki"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#E4E1DB] flex items-center justify-center text-[#141416] hover:bg-[#141416] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-[#141416]/85 text-white text-[11px] font-mono">
                {dossierBrand.city}, {dossierBrand.country} • zał. {dossierBrand.founded}
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#141416]">
                  {dossierBrand.name}
                </h3>
                <p className="text-sm font-medium text-[#1F3A3D] mt-0.5">{dossierBrand.specialty}</p>
              </div>

              <p className="text-sm text-[#5C5A55] leading-relaxed">{dossierBrand.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C25B38] shrink-0" />
                  <div>
                    <div className="text-[#8A867E]">Pochodzenie</div>
                    <div className="font-medium text-[#141416]">
                      {dossierBrand.city}, {dossierBrand.country}
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#1F3A3D] shrink-0" />
                  <div>
                    <div className="text-[#8A867E]">Czas realizacji</div>
                    <div className="font-medium text-[#141416]">{dossierBrand.leadTime}</div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A867E] mb-2">
                  Certyfikacja i standardy jakości
                </div>
                <div className="flex flex-wrap gap-2">
                  {dossierBrand.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F0EC] text-[#141416] text-xs font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F3A3D]" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E4E1DB]">
                <button
                  type="button"
                  onClick={() => setDossierBrand(null)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#5C5A55] hover:text-[#141416] cursor-pointer"
                >
                  Zamknij
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectBrand(dossierBrand.id);
                    setDossierBrand(null);
                    const el = document.getElementById('katalog');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#141416] text-white text-xs font-medium hover:bg-[#1F3A3D] transition-colors cursor-pointer"
                >
                  Zobacz modele tej marki
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
