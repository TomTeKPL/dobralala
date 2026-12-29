import { Mail, MapPin, Phone } from 'lucide-react';
import { BRANDS } from '../data/catalog';

export function Footer() {
  return (
    <footer className="bg-[#141416] text-[#C9C5BC] pt-14 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-[#141416] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="4" y="4" width="7" height="7" rx="1.5" />
                  <circle cx="16.5" cy="7.5" r="3.5" />
                  <path d="M4 17.5C4 15.567 5.567 14 7.5 14H16.5C18.433 14 20 15.567 20 17.5C20 19.433 18.433 21 16.5 21H7.5C5.567 21 4 19.433 4 17.5Z" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-white">
                ElastoForm<span className="text-[#C25B38]">.</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#9C988F] max-w-sm">
              Autoryzowany importer, hurtownia i centrum serwisowe nowoczesnych modeli z TPE, silikonu Platinum oraz EvoGel dla Polski i Europy Środkowej.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-[#9C988F]">
              <span className="px-2.5 py-1 rounded border border-white/15">REACH EU</span>
              <span className="px-2.5 py-1 rounded border border-white/15">CE / EMC</span>
              <span className="px-2.5 py-1 rounded border border-white/15">ISO 9001</span>
              <span className="px-2.5 py-1 rounded border border-white/15">ISTA-3A</span>
            </div>
          </div>

          {/* Partner Brands */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-white">
              Marki dystrybuowane
            </h4>
            <ul className="space-y-2 text-xs text-[#9C988F]">
              {BRANDS.map((b) => (
                <li key={b.id}>
                  <a href="#marki" className="hover:text-white transition-colors">
                    {b.name} ({b.city}, {b.countryCode})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-white">
              Nawigacja
            </h4>
            <ul className="space-y-2 text-xs text-[#9C988F]">
              <li>
                <a href="#katalog" className="hover:text-white transition-colors">
                  Katalog produktów
                </a>
              </li>
              <li>
                <a href="#hurt" className="hover:text-white transition-colors">
                  Kalkulator hurtowy
                </a>
              </li>
              <li>
                <a href="#logistyka" className="hover:text-white transition-colors">
                  Standard pakowania
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Pytania i odpowiedzi
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-white">
              Hub logistyczny PL
            </h4>
            <ul className="space-y-2.5 text-xs text-[#9C988F]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E0B7A4] shrink-0 mt-0.5" />
                <span>
                  ElastoForm &quot;Dobra Lala&quot; Sp. z o.o.<br />
                  ul. Rybitwy 114, Hala B2<br />
                  31-580 Kraków, Polska
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E0B7A4] shrink-0" />
                <span className="font-mono">+48 12 800 41 20</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E0B7A4] shrink-0" />
                <span className="font-mono">hurt@elastoform.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7D7970]">
          <span>© 2026 ElastoForm Distribution. Wszelkie prawa zastrzeżone.</span>
          <span className="font-mono text-center sm:text-right">
            Parodia / żart demonstracyjny — fikcyjna hurtownia i produkty. Nie dzwoń na Rybitwy (kody: HURT10, TPE2026, KRAKOW5).
          </span>
        </div>
      </div>
    </footer>
  );
}
