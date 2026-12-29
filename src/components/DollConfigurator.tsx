import { useState } from 'react';
import { Check, CheckCircle2, Cpu, ShieldCheck, ShoppingBag, Sparkles, Weight } from 'lucide-react';
import type { MarketMode, Product } from '../types';
import { PRODUCTS } from '../data/catalog';
import { formatPLN } from '../utils/format';

interface DollConfiguratorProps {
  mode: MarketMode;
  onAddCustomToCart: (
    baseProduct: Product,
    variantId: string,
    summary: string,
    retailGross: number,
    wholesaleNet: number
  ) => void;
}

const MATERIAL_OPTIONS = [
  { id: 'tpe', label: 'TPE Classic', note: 'Budżet & sprężystość', weightKg: 29.5, gross: 2890, net: 1490 },
  { id: 'evogel', label: 'EvoGel Air', note: 'Ultralekki karbon', weightKg: 11.4, gross: 5290, net: 3190 },
  { id: 'platinum', label: 'Silikon Platinum', note: 'Bezzapachowy VIP', weightKg: 34.2, gross: 8990, net: 5490 },
];

const BUST_OPTIONS = [
  { id: 'a-sport', label: 'A / B Sport', desc: 'Kompaktowy, aerodynamiczny', deltaKg: -1.4, deltaGross: 0 },
  { id: 'c-classic', label: 'C Classic', desc: 'Złoty środek inżynierii', deltaKg: 0, deltaGross: 0 },
  { id: 'e-gel', label: 'E Gel-Core', desc: 'Pełny żel antygrawitacyjny', deltaKg: 2.3, deltaGross: 450 },
  { id: 'g-hollow', label: 'G Hollow VIP', desc: 'Max rozmiar, pusty rdzeń', deltaKg: 0.9, deltaGross: 790 },
];

const INSERT_OPTIONS = [
  { id: 'smooth-15', label: 'Classic Smooth', depth: '15 cm', desc: 'Łagodny profil, łatwe mycie', deltaGross: 0 },
  { id: 'spiral-17', label: 'Spiral Active', depth: '17 cm', desc: 'Spiralne rowkowanie 360°', deltaGross: 190 },
  { id: 'ribs-19', label: 'Micro-Ribs Pro', depth: '19 cm', desc: 'Gęste prążki + kompresja', deltaGross: 290 },
  { id: 'turbo-21', label: 'Deep Spec Warm', depth: '21 cm', desc: 'Max głębokość + USB-C 37,5°C', deltaGross: 490 },
];

const AI_OPTIONS = [
  { id: 'silence', label: 'Cisza Premium (0 dB)', desc: 'Nie przerywa podczas finału LM', deltaGross: 0 },
  { id: 'gamer', label: 'Wsparcie Gamera', desc: '„Lag był ewidentnie po stronie serwera”', deltaGross: 190 },
  { id: 'crypto', label: 'Ekspertka Krypto', desc: '„Dokup w dołku, tym razem odbije”', deltaGross: 250 },
  { id: 'full-deluxe', label: 'Pakiet Zero Dramatu', desc: 'Wszystkie kwestie + brak fochów', deltaGross: 390 },
];

export function DollConfigurator({ mode, onAddCustomToCart }: DollConfiguratorProps) {
  const [materialId, setMaterialId] = useState('platinum');
  const [bustId, setBustId] = useState('e-gel');
  const [insertId, setInsertId] = useState('ribs-19');
  const [aiId, setAiId] = useState('gamer');
  const [heatingUsb, setHeatingUsb] = useState(true);
  const [spareSet, setSpareSet] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const material = MATERIAL_OPTIONS.find((m) => m.id === materialId) ?? MATERIAL_OPTIONS[0];
  const bust = BUST_OPTIONS.find((b) => b.id === bustId) ?? BUST_OPTIONS[1];
  const insert = INSERT_OPTIONS.find((i) => i.id === insertId) ?? INSERT_OPTIONS[0];
  const ai = AI_OPTIONS.find((a) => a.id === aiId) ?? AI_OPTIONS[0];

  const extrasGross = (heatingUsb ? 490 : 0) + (spareSet ? 590 : 0);
  const totalGross =
    material.gross + bust.deltaGross + insert.deltaGross + ai.deltaGross + extrasGross;
  const totalNet = Math.round(
    material.net + (bust.deltaGross + insert.deltaGross + ai.deltaGross + extrasGross) / 1.45
  );
  const displayPrice = mode === 'b2b' ? totalNet : totalGross;

  const totalWeight = Math.max(
    9.5,
    Math.round((material.weightKg + bust.deltaKg + (heatingUsb ? 0.6 : 0)) * 10) / 10
  );

  const weightVerdict =
    totalWeight <= 14
      ? 'Wnosisz jedną ręką na 4. piętro. Zero pytań na klatce.'
      : totalWeight <= 28
      ? 'Standard siłowni domowej — zalecany uchwyt oburęczny.'
      : 'Uwaga: przy tej masie sugerujemy kolegę, któremu bezgranicznie ufasz.';

  const baseProduct =
    PRODUCTS.find((p) =>
      materialId === 'evogel'
        ? p.id === 'taipei-evogel-lite'
        : materialId === 'tpe'
        ? p.id === 'polyform-classic-tpe'
        : p.id === 'kuroda-hatsu-4'
    ) ?? PRODUCTS[0];

  const handleAdd = () => {
    const summary = `${material.label} • Biust ${bust.label} • Kanał ${insert.label} (${insert.depth}) • ${ai.label}${
      heatingUsb ? ' + USB-C Heat' : ''
    }${spareSet ? ' + 2× zapasowe wkłady' : ''}`;
    const variantId = `custom-${materialId}-${bustId}-${insertId}-${aiId}-${heatingUsb ? 'h' : 'n'}-${
      spareSet ? 's' : '0'
    }`;
    onAddCustomToCart(baseProduct, variantId, summary, totalGross, totalNet);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="konfigurator"
      className="py-14 sm:py-20 bg-[#F2F0EC] border-y border-[#E4E1DB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C25B38] font-medium mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Konfigurator Partnerki 2.0™
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416]">
              Zbuduj ideał pod własny metraż i kręgosłup
            </h2>
          </div>
          <p className="text-sm text-[#5C5A55] max-w-md">
            Wybierz twardość materiału, rozmiar biustu, profil i głębokość wymiennego kanału (15–21 cm) oraz poziom bezwarunkowej akceptacji Twojego hobby.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Selectors */}
          <div className="lg:col-span-8 space-y-5">
            {/* Step 1: Material */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4E1DB] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8A867E]">
                  01 • Materiał i rdzeń konstrukcji
                </span>
                <span className="text-[11px] text-[#1F3A3D] font-medium">{material.label}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {MATERIAL_OPTIONS.map((opt) => {
                  const active = opt.id === materialId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMaterialId(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#141416] text-white border-[#141416]'
                          : 'bg-[#FAF9F7] text-[#141416] border-[#E4E1DB] hover:border-[#141416]'
                      }`}
                    >
                      <div className="font-display text-sm font-semibold">{opt.label}</div>
                      <div className={`text-[11px] mt-0.5 ${active ? 'text-[#C9C5BC]' : 'text-[#8A867E]'}`}>
                        {opt.note} • {opt.weightKg} kg
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Bust profile */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4E1DB] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8A867E]">
                  02 • Profil biustu (wymienna nakładka Quick-Lock)
                </span>
                <span className="text-[11px] text-[#1F3A3D] font-medium">{bust.label}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {BUST_OPTIONS.map((opt) => {
                  const active = opt.id === bustId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBustId(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1F3A3D] text-white border-[#1F3A3D]'
                          : 'bg-[#FAF9F7] text-[#141416] border-[#E4E1DB] hover:border-[#1F3A3D]'
                      }`}
                    >
                      <div className="font-display text-sm font-semibold">{opt.label}</div>
                      <div className={`text-[11px] mt-0.5 leading-snug ${active ? 'text-[#C7D2D3]' : 'text-[#8A867E]'}`}>
                        {opt.desc}
                      </div>
                      <div className={`text-[10px] font-mono mt-2 ${active ? 'text-white' : 'text-[#5C5A55]'}`}>
                        {opt.deltaGross === 0 ? 'W cenie' : `+${formatPLN(opt.deltaGross)}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Insert / Channel & Depth */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4E1DB] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8A867E]">
                  03 • Wymienny kanał / wkład i głębokość robocza
                </span>
                <span className="text-[11px] text-[#C25B38] font-mono font-semibold">
                  {insert.depth}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {INSERT_OPTIONS.map((opt) => {
                  const active = opt.id === insertId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInsertId(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#141416] text-white border-[#141416]'
                          : 'bg-[#FAF9F7] text-[#141416] border-[#E4E1DB] hover:border-[#141416]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-sm font-semibold">{opt.label}</span>
                      </div>
                      <div className={`text-[11px] font-mono font-semibold mt-0.5 ${active ? 'text-[#E0B7A4]' : 'text-[#C25B38]'}`}>
                        Głębokość: {opt.depth}
                      </div>
                      <div className={`text-[11px] mt-1 leading-snug ${active ? 'text-[#C9C5BC]' : 'text-[#8A867E]'}`}>
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Personality / AI Offline + Addons */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4E1DB] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8A867E] flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  04 • Pakiet charakteru (Głowa AI Offline)
                </span>
                <span className="text-[11px] text-[#1F3A3D] font-medium">{ai.label}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AI_OPTIONS.map((opt) => {
                  const active = opt.id === aiId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAiId(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        active
                          ? 'bg-[#FAF9F7] border-[#141416] ring-1 ring-[#141416]'
                          : 'bg-white border-[#E4E1DB] hover:border-[#CFC9BF]'
                      }`}
                    >
                      <div>
                        <div className="font-display text-sm font-semibold text-[#141416]">
                          {opt.label}
                        </div>
                        <div className="text-[11px] text-[#5C5A55] mt-0.5">{opt.desc}</div>
                      </div>
                      <span className="font-mono text-[11px] text-[#8A867E] shrink-0">
                        {opt.deltaGross === 0 ? '0 zł' : `+${formatPLN(opt.deltaGross)}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Extra checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#E4E1DB]">
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={heatingUsb}
                    onChange={(e) => setHeatingUsb(e.target.checked)}
                    className="accent-[#1F3A3D] mt-0.5"
                  />
                  <div>
                    <div className="font-medium text-[#141416]">Podgrzewanie kanału USB-C (+490 zł)</div>
                    <div className="text-[#8A867E]">Stałe 37,5°C bez marudzenia o zimnych stopach</div>
                  </div>
                </label>
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={spareSet}
                    onChange={(e) => setSpareSet(e.target.checked)}
                    className="accent-[#1F3A3D] mt-0.5"
                  />
                  <div>
                    <div className="font-medium text-[#141416]">+2 zapasowe wkłady Quick-Wash (+590 zł)</div>
                    <div className="text-[#8A867E]">Kiedy jeden się suszy, drugi jest w gotowości</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Live Build Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-[#141416] text-white p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E0B7A4]">
                Twoja konfiguracja
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-mono">
                <ShieldCheck className="w-3 h-3" />
                Drama: 0%
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <img
                src={baseProduct.image}
                alt={baseProduct.name}
                className="w-16 h-16 rounded-xl object-cover border border-white/15 shrink-0"
              />
              <div>
                <div className="font-display text-base font-semibold leading-snug">
                  Model Custom {material.label}
                </div>
                <div className="text-xs text-[#9C988F] mt-0.5">
                  Biust {bust.label} • Kanał {insert.depth}
                </div>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-[#D4D1CA] pt-2 border-t border-white/10">
              <li className="flex justify-between gap-2">
                <span className="text-[#8A867E]">Materiał</span>
                <span className="font-medium text-right">{material.label}</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-[#8A867E]">Biust</span>
                <span className="font-medium text-right">{bust.label}</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-[#8A867E]">Wkład / głębokość</span>
                <span className="font-medium text-right">
                  {insert.label} ({insert.depth})
                </span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-[#8A867E]">Pakiet AI</span>
                <span className="font-medium text-right">{ai.label}</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-[#8A867E]">Dodatki</span>
                <span className="font-medium text-right">
                  {heatingUsb && spareSet
                    ? 'Heat USB-C + 2 wkłady'
                    : heatingUsb
                    ? 'Heat USB-C'
                    : spareSet
                    ? '+2 wkłady'
                    : 'Brak'}
                </span>
              </li>
            </ul>

            {/* Weight readout with joke */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-[#C9C5BC]">
                  <Weight className="w-3.5 h-3.5 text-[#E0B7A4]" />
                  Szacowana masa
                </span>
                <span className="font-mono font-semibold text-white">{totalWeight} kg</span>
              </div>
              <p className="text-[11px] text-[#9C988F] leading-snug">{weightVerdict}</p>
            </div>

            <div className="pt-2 border-t border-white/10">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A867E]">
                {mode === 'b2b' ? 'Cena hurtowa NETTO (1 szt.)' : 'Cena kompletu BRUTTO (VAT 23%)'}
              </div>
              <div className="font-display text-3xl font-semibold text-white mt-0.5">
                {formatPLN(displayPrice)}
              </div>
              <div className="text-[11px] text-emerald-300 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Wysyłka w kartonie „Pralka/Drukarka 3D” gratis
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`w-full py-3.5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C25B38] text-white hover:bg-[#AE4E2E]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Dodano konfigurację do koszyka!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Dodaj mój zestaw do koszyka
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
