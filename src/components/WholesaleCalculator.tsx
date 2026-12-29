import { useState } from 'react';
import { Calculator, CheckCircle2, FileText, Send, TrendingUp, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { calculateEstimatedMarginPct, formatPLN, getUnitPrice } from '../utils/format';

export function WholesaleCalculator() {
  const b2bModels = PRODUCTS.filter((p) => p.category !== 'care');
  const [selectedProductId, setSelectedProductId] = useState(b2bModels[0].id);
  const [qty, setQty] = useState(10);
  const [companyName, setCompanyName] = useState('');
  const [nip, setNip] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const product = b2bModels.find((p) => p.id === selectedProductId) ?? b2bModels[0];
  const unitNet = getUnitPrice(product, 'b2b', qty);
  const goodsNet = unitNet * qty;
  const totalWeight = Math.round(product.specs.weightKg * qty * 10) / 10;

  // Shipping estimate (mock authentic B2B logistics logic)
  const shippingMethod =
    totalWeight <= 35
      ? { label: 'Kurier dyskretny (paczki)', costNet: 0 }
      : totalWeight <= 280
      ? { label: 'Półpaleta DHL Freight (neutralna)', costNet: 290 }
      : { label: 'Paleta EURO Freight (z windą)', costNet: 490 };

  const totalNet = goodsNet + shippingMethod.costNet;
  const vat = Math.round(totalNet * 0.23);
  const totalGross = totalNet + vat;

  const estRetailRevenueGross = product.suggestedRetailGross * qty;
  const estRetailRevenueNet = Math.round(estRetailRevenueGross / 1.23);
  const estProfitNet = estRetailRevenueNet - totalNet;
  const estMarginPct = calculateEstimatedMarginPct(product, unitNet);

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !email.trim()) return;
    const refId = `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  return (
    <section id="hurt" className="py-14 sm:py-20 bg-[#141416] text-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E0B7A4] font-medium mb-2">
              Program Partnerski B2B • Kalkulator Marży
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Policz zamówienie hurtowe i wyceń paletę
            </h2>
          </div>
          <p className="text-sm text-[#A9A59D] max-w-md">
            Automatyczne progi rabatowe, estymacja frachtu paletowego z Krakowa oraz prognozowany zysk na sprzedaży detalicznej.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Calculator left */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#1C1D1F] border border-white/10 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E0B7A4]">
              <Calculator className="w-4 h-4" />
              <span>Symulator kosztów zakupu netto</span>
            </div>

            {/* Product selector */}
            <div className="space-y-2">
              <label
                htmlFor="b2b-model-select"
                className="block text-xs font-medium text-[#D4D1CA]"
              >
                Wybierz model z oferty dystrybucyjnej
              </label>
              <select
                id="b2b-model-select"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#141416] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E0B7A4] cursor-pointer"
              >
                {b2bModels.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.sku}) — od {formatPLN(p.tiers[p.tiers.length - 1].unitNetPrice)} netto
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="b2b-qty-slider" className="text-xs font-medium text-[#D4D1CA]">
                  Planowany wolumen zamówienia
                </label>
                <span className="font-mono text-lg font-semibold text-white bg-white/10 px-3 py-1 rounded-lg">
                  {qty} {qty === 1 ? 'szt.' : 'szt.'}
                </span>
              </div>
              <input
                id="b2b-qty-slider"
                type="range"
                min={1}
                max={48}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full accent-[#C25B38] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#8A867E]">
                <span>1 szt. (sample)</span>
                <span>3 szt.</span>
                <span>10 szt.</span>
                <span>24 szt. (paleta)</span>
                <span>48 szt.</span>
              </div>
            </div>

            {/* Results grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-[#141416] border border-white/10">
                <div className="text-[10px] font-mono uppercase text-[#8A867E]">Cena jedn. netto</div>
                <div className="font-display text-xl font-semibold text-white mt-1">
                  {formatPLN(unitNet)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#141416] border border-white/10">
                <div className="text-[10px] font-mono uppercase text-[#8A867E]">Waga łączna</div>
                <div className="font-display text-xl font-semibold text-white mt-1">
                  {totalWeight} kg
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#141416] border border-white/10">
                <div className="text-[10px] font-mono uppercase text-[#8A867E]">Marża katalog.</div>
                <div className="font-display text-xl font-semibold text-emerald-400 mt-1">
                  ~{estMarginPct}%
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#1F3A3D] border border-[#2D5256]">
                <div className="text-[10px] font-mono uppercase text-[#C7D2D3]">Zysk szac. netto</div>
                <div className="font-display text-xl font-semibold text-white mt-1">
                  {formatPLN(Math.max(0, estProfitNet))}
                </div>
              </div>
            </div>

            {/* Summary rows */}
            <div className="rounded-xl bg-[#141416] border border-white/10 p-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-[#D4D1CA]">
                <span>Wartość towaru ({qty} × {formatPLN(unitNet)})</span>
                <span className="font-mono">{formatPLN(goodsNet)} netto</span>
              </div>
              <div className="flex items-center justify-between text-[#D4D1CA]">
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#E0B7A4]" />
                  {shippingMethod.label}
                </span>
                <span className="font-mono">
                  {shippingMethod.costNet === 0 ? '0 zł (Gratis)' : `${formatPLN(shippingMethod.costNet)} netto`}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#8A867E] text-xs">
                <span>Podatek VAT (23%)</span>
                <span className="font-mono">{formatPLN(vat)}</span>
              </div>
              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono uppercase text-[#8A867E]">Razem do zapłaty (brutto)</div>
                  <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Potencjalny obrót detaliczny: {formatPLN(estRetailRevenueGross)} brutto
                  </div>
                </div>
                <div className="font-display text-2xl font-semibold text-white">
                  {formatPLN(totalGross)}
                </div>
              </div>
            </div>
          </div>

          {/* RFQ Form right */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white text-[#141416]">
            {submittedRef ? (
              <div className="py-8 text-center space-y-4 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold">Zapytanie zapisane</h3>
                <p className="text-xs font-mono text-[#8A867E]">
                  Numer referencyjny: <strong className="text-[#141416]">{submittedRef}</strong>
                </p>
                <p className="text-sm text-[#5C5A55] leading-relaxed">
                  To demonstracyjny formularz B2B — żadne dane nie zostały wysłane na serwer. W rzeczywistej hurtowni opiekun handlowy wróciłby z fakturą proforma dla{' '}
                  <strong>{qty} szt. {product.name}</strong> w ciągu 2 godzin.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setCompanyName('');
                    setNip('');
                    setEmail('');
                    setNote('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#141416] text-white text-xs font-medium hover:bg-[#1F3A3D] cursor-pointer"
                >
                  Nowa symulacja RFQ
                </button>
              </div>
            ) : (
              <form onSubmit={handleRfqSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1F3A3D]">
                  <FileText className="w-4 h-4" />
                  <span>Zapytanie ofertowe (RFQ / Proforma)</span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug">
                  Otrzymaj wiążącą wycenę dla swojej firmy
                </h3>
                <p className="text-xs text-[#5C5A55]">
                  W kalkulacji uwzględniliśmy: <strong>{qty} × {product.name}</strong> ({formatPLN(totalNet)} netto).
                </p>

                <div>
                  <label className="block text-xs font-medium text-[#141416] mb-1">
                    Nazwa firmy / sklepu *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="np. Atelier Polimer Sp. z o.o."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-sm focus:outline-none focus:border-[#1F3A3D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#141416] mb-1">NIP (opcjonalnie)</label>
                    <input
                      type="text"
                      value={nip}
                      onChange={(e) => setNip(e.target.value)}
                      placeholder="000-000-00-00"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-sm font-mono focus:outline-none focus:border-[#1F3A3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#141416] mb-1">E-mail B2B *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="zakupy@firma.pl"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-sm focus:outline-none focus:border-[#1F3A3D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#141416] mb-1">
                    Uwagi (np. mix kolorów, rampa rozładunkowa)
                  </label>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Preferowany termin dostawy, zapotrzebowanie na wzorniki..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-sm focus:outline-none focus:border-[#1F3A3D] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1F3A3D] text-white text-sm font-medium hover:bg-[#162A2C] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Generuj zapytanie ofertowe
                </button>

                <p className="text-[11px] text-[#8A867E] text-center">
                  Symulacja frontendowa — bez przesyłania danych na zewnętrzny serwer.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
