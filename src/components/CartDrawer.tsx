import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { CartItem, MarketMode } from '../types';
import { PRODUCTS } from '../data/catalog';
import { formatPLN, getUnitPrice } from '../utils/format';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  mode: MarketMode;
  onClose: () => void;
  onUpdateQty: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const PROMO_CODES: Record<string, number> = {
  HURT10: 0.1,
  TPE2026: 0.08,
  KRAKOW5: 0.05,
};

export function CartDrawer({
  open,
  items,
  mode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [shippingId, setShippingId] = useState<'courier' | 'pallet' | 'pickup'>('courier');
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [orderId, setOrderId] = useState('');

  if (!open) return null;

  const shippingOptions = [
    { id: 'courier' as const, label: 'Kurier dyskretny (karton szary)', price: 0, note: 'Gratis od 2 000 zł' },
    { id: 'pallet' as const, label: 'Półpaleta DHL Freight (z windą)', price: mode === 'b2b' ? 240 : 295, note: 'Neutralna czarna folia' },
    { id: 'pickup' as const, label: 'Odbiór osobisty — Rampa 4 Kraków (Rybitwy)', price: 0, note: 'Gotowe w 3h' },
  ];

  const enriched = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      const unitPrice =
        item.customRetailGross !== undefined && item.customWholesaleNet !== undefined
          ? mode === 'b2b'
            ? item.customWholesaleNet
            : item.customRetailGross
          : getUnitPrice(product, mode, item.quantity, variant.priceDelta);
      return {
        ...item,
        product,
        displayTitle: item.customSummary ? `${product.name} (Custom)` : product.name,
        displayVariant: item.customSummary ?? variant.name,
        unitPrice,
        lineTotal: unitPrice * item.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const subtotal = enriched.reduce((sum, item) => sum + item.lineTotal, 0);
  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] ?? 0 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const selectedShipping = shippingOptions.find((s) => s.id === shippingId) ?? shippingOptions[0];
  const totalBeforeTax = Math.max(0, subtotal - discountAmount) + selectedShipping.price;
  const vatAmount = mode === 'b2b' ? Math.round(totalBeforeTax * 0.23) : 0;
  const grandTotal = mode === 'b2b' ? totalBeforeTax + vatAmount : totalBeforeTax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (PROMO_CODES[normalized]) {
      setAppliedPromo(normalized);
      setPromoError(null);
    } else {
      setPromoError('Nieznany kod (spróbuj: HURT10, TPE2026 lub KRAKOW5)');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderId(`EF-2026-${Math.floor(10000 + Math.random() * 90000)}`);
    setStep('done');
    onClearCart();
  };

  const handleCloseReset = () => {
    if (step === 'done') setStep('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141416]/55 backdrop-blur-xs"
      onClick={handleCloseReset}
    >
      <div
        className="w-full max-w-md h-full bg-[#FAF9F7] border-l border-[#E4E1DB] shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E4E1DB] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#141416]" />
            <div>
              <h2 className="font-display text-lg font-semibold leading-none">
                {step === 'cart'
                  ? 'Twój koszyk'
                  : step === 'checkout'
                  ? 'Podsumowanie zamówienia'
                  : 'Zamówienie przyjęte'}
              </h2>
              <p className="text-[11px] font-mono text-[#8A867E] mt-1">
                Tryb: {mode === 'b2b' ? 'Hurtowy B2B (NETTO + VAT)' : 'Detaliczny (BRUTTO)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseReset}
            aria-label="Zamknij koszyk"
            className="w-8 h-8 rounded-full hover:bg-[#F2F0EC] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {step === 'done' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#141416]">
              Dziękujemy za symulację!
            </h3>
            <p className="text-xs font-mono px-3 py-1.5 rounded-full bg-white border border-[#E4E1DB]">
              Nr zamówienia: <strong>{orderId}</strong>
            </p>
            <p className="text-sm text-[#5C5A55] leading-relaxed">
              Paczka z neutralnego szarego kartonu wirtualnie opuściła już Halę B2 w Krakowie. To projekt demonstracyjny — żadna płatność nie została pobrana.
            </p>
            <button
              type="button"
              onClick={handleCloseReset}
              className="px-6 py-3 rounded-full bg-[#141416] text-white text-sm font-medium hover:bg-[#1F3A3D] cursor-pointer"
            >
              Wróć do sklepu
            </button>
          </div>
        ) : enriched.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#F2F0EC] text-[#8A867E] flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="font-display text-lg font-medium text-[#141416]">Koszyk jest pusty</p>
            <p className="text-xs text-[#5C5A55] max-w-xs">
              Wybierz modele z katalogu, aby sprawdzić ceny detaliczne lub hurtowe progi paletowe.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-5 py-2.5 rounded-full bg-[#141416] text-white text-xs font-medium cursor-pointer"
            >
              Przeglądaj katalog
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {enriched.map((item) => (
                <div
                  key={item.key}
                  className="p-3.5 rounded-2xl bg-white border border-[#E4E1DB] flex gap-3.5"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover bg-[#F2F0EC] border border-[#E4E1DB] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-semibold text-[#141416] truncate">
                          {item.displayTitle}
                        </h4>
                        <p className="text-[11px] text-[#8A867E] leading-snug">{item.displayVariant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label="Usuń pozycję"
                        className="text-[#8A867E] hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full bg-[#FAF9F7] border border-[#E4E1DB]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="font-display text-sm font-semibold text-[#141416]">
                          {formatPLN(item.lineTotal)}
                        </div>
                        <div className="text-[10px] font-mono text-[#8A867E]">
                          {formatPLN(item.unitPrice)} / szt.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo code */}
              <form onSubmit={handleApplyPromo} className="pt-2 space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#8A867E] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Kod rabatowy (np. HURT10)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#E4E1DB] text-xs font-mono uppercase focus:outline-none focus:border-[#1F3A3D]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#F2F0EC] hover:bg-[#E4E1DB] text-xs font-medium text-[#141416] cursor-pointer"
                  >
                    Zastosuj
                  </button>
                </div>
                {promoError && <p className="text-[11px] text-[#C25B38]">{promoError}</p>}
                {appliedPromo && (
                  <p className="text-[11px] text-emerald-700 font-medium">
                    Aktywny kod {appliedPromo} (−{Math.round(discountRate * 100)}%)
                  </p>
                )}
              </form>

              {/* Shipping method */}
              <div className="space-y-2 pt-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A867E] flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  Sposób dostawy
                </div>
                {shippingOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      shippingId === opt.id
                        ? 'bg-white border-[#1F3A3D] ring-1 ring-[#1F3A3D]'
                        : 'bg-white/60 border-[#E4E1DB] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingId === opt.id}
                        onChange={() => setShippingId(opt.id)}
                        className="accent-[#1F3A3D]"
                      />
                      <div>
                        <div className="text-xs font-medium text-[#141416]">{opt.label}</div>
                        <div className="text-[10px] text-[#8A867E]">{opt.note}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-medium text-[#141416]">
                      {opt.price === 0 ? '0 zł' : formatPLN(opt.price)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Footer totals */}
            <div className="p-5 bg-white border-t border-[#E4E1DB] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#5C5A55]">
                  <span>Wartość produktów</span>
                  <span className="font-mono">{formatPLN(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Rabat ({appliedPromo})</span>
                    <span className="font-mono">−{formatPLN(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C5A55]">
                  <span>Dostawa</span>
                  <span className="font-mono">
                    {selectedShipping.price === 0 ? 'Gratis' : formatPLN(selectedShipping.price)}
                  </span>
                </div>
                {mode === 'b2b' && (
                  <div className="flex justify-between text-[#8A867E]">
                    <span>VAT 23%</span>
                    <span className="font-mono">{formatPLN(vatAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-display font-semibold text-[#141416] pt-2 border-t border-[#E4E1DB]">
                  <span>Razem (brutto)</span>
                  <span>{formatPLN(grandTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 rounded-full bg-[#141416] text-white text-sm font-medium hover:bg-[#1F3A3D] transition-colors cursor-pointer"
              >
                Przejdź do zamówienia (demo)
              </button>
            </div>
          </>
        ) : (
          /* Mock checkout form */
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm">
              <div className="p-3 rounded-xl bg-[#F6EBE6] border border-[#E8C9BD] text-xs text-[#5C3427]">
                To formularz demonstracyjny (żart/prototyp). Nie wpisuj prawdziwych danych karty ani wrażliwych informacji.
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  {mode === 'b2b' ? 'Nazwa firmy *' : 'Imię i nazwisko *'}
                </label>
                <input
                  required
                  type="text"
                  placeholder={mode === 'b2b' ? 'np. Forma Demo Sp. z o.o.' : 'np. Jan Kowalski'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E1DB] text-sm focus:outline-none focus:border-[#1F3A3D]"
                />
              </div>
              {mode === 'b2b' && (
                <div>
                  <label className="block text-xs font-medium mb-1">NIP do faktury VAT</label>
                  <input
                    type="text"
                    placeholder="000-000-00-00"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E1DB] text-sm font-mono focus:outline-none focus:border-[#1F3A3D]"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-medium mb-1">Adres dostawy / ulica *</label>
                <input
                  required
                  type="text"
                  placeholder="ul. Przykładowa 12, 00-001 Warszawa"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E1DB] text-sm focus:outline-none focus:border-[#1F3A3D]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">E-mail do potwierdzenia *</label>
                <input
                  required
                  type="email"
                  placeholder="zamowienie@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E1DB] text-sm focus:outline-none focus:border-[#1F3A3D]"
                />
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#E4E1DB] text-xs space-y-1">
                <div className="font-medium text-[#141416]">Wybrana dostawa</div>
                <div className="text-[#5C5A55]">{selectedShipping.label}</div>
                <div className="text-[#8A867E]">Opis na fakturze: Elementy z tworzyw sztucznych HS 3926</div>
              </div>
            </div>

            <div className="p-5 bg-white border-t border-[#E4E1DB] space-y-2.5">
              <div className="flex justify-between font-display text-lg font-semibold">
                <span>Do zapłaty (symulacja)</span>
                <span>{formatPLN(grandTotal)}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 rounded-full border border-[#E4E1DB] text-xs font-medium text-[#5C5A55] hover:text-[#141416] cursor-pointer"
                >
                  Wróć
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-[#1F3A3D] text-white text-sm font-medium hover:bg-[#162A2C] cursor-pointer"
                >
                  Potwierdź zamówienie demo
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
