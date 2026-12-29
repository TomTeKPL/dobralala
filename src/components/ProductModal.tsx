import { useState } from 'react';
import {
  CheckCircle2,
  GitCompareArrows,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import type { MarketMode, Product } from '../types';
import { BRANDS } from '../data/catalog';
import { calculateEstimatedMarginPct, formatPLN, getUnitPrice } from '../utils/format';

interface ProductModalProps {
  product: Product;
  mode: MarketMode;
  isCompared: boolean;
  onClose: () => void;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
}

export function ProductModal({
  product,
  mode,
  isCompared,
  onClose,
  onToggleCompare,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(product.moq);

  const brand = BRANDS.find((b) => b.id === product.brandId);
  const variant = product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = getUnitPrice(product, mode, quantity, variant.priceDelta);
  const totalPrice = unitPrice * quantity;
  const marginPct = calculateEstimatedMarginPct(product, unitPrice);

  const specRows = [
    { label: 'Materiał', value: product.specs.material },
    { label: 'Twardość powierzchni', value: product.specs.shoreHardness },
    ...(product.specs.bustOptions
      ? [{ label: 'Warianty biustu', value: product.specs.bustOptions }]
      : []),
    ...(product.specs.insertSpec
      ? [{ label: 'System wkładu / kanału', value: product.specs.insertSpec }]
      : []),
    ...(product.specs.depthOptions
      ? [{ label: 'Głębokość robocza', value: product.specs.depthOptions }]
      : []),
    ...(product.specs.dramaLevel
      ? [{ label: 'Współczynnik dramatu', value: product.specs.dramaLevel }]
      : []),
    { label: 'Masa całkowita', value: `${product.specs.weightKg} kg` },
    { label: 'Wysokość / wymiar', value: `${product.specs.heightCm} cm` },
    { label: 'Szkielet / złącze', value: product.specs.skeleton },
    { label: 'Kod celny (faktura)', value: `HS ${product.specs.hsCode}` },
    { label: 'Opakowanie dyskretne', value: product.specs.packaging },
    { label: 'Gwarancja serwisowa', value: `${product.specs.warrantyMonths} mies. (Kraków)` },
    ...(product.specs.powerSupply
      ? [{ label: 'Zasilanie', value: product.specs.powerSupply }]
      : []),
    ...(product.specs.thermalControl
      ? [{ label: 'Regulacja termiczna', value: product.specs.thermalControl }]
      : []),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#141416]/65 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-[#FAF9F7] rounded-2xl border border-[#E4E1DB] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal top bar */}
        <div className="px-5 py-3.5 bg-white border-b border-[#E4E1DB] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-[#8A867E] truncate">
            <span className="text-[#141416] font-medium">{brand?.name}</span>
            <span>/</span>
            <span>{product.sku}</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline">{product.warehouseZone}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij szczegóły produktu"
            className="w-8 h-8 rounded-full hover:bg-[#F2F0EC] flex items-center justify-center text-[#141416] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[4/4.2] rounded-2xl overflow-hidden bg-[#F2F0EC] border border-[#E4E1DB]">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-2.5">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-square rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      activeImage === imgUrl
                        ? 'border-[#1F3A3D] ring-1 ring-[#1F3A3D]'
                        : 'border-[#E4E1DB] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Logistics card */}
            <div className="p-4 rounded-xl bg-white border border-[#E4E1DB] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-[#1F3A3D] shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-[#141416]">Wysyłka 24h</div>
                  <div className="text-[#8A867E]">Dyskretny karton</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1F3A3D] shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-[#141416]">Serwis PL</div>
                  <div className="text-[#8A867E]">{product.specs.warrantyMonths} mies. gwar.</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Package className="w-4 h-4 text-[#1F3A3D] shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-[#141416]">Stan: {product.stockCount} szt.</div>
                  <div className="text-[#8A867E]">{product.warehouseZone}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Info & purchase */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              {product.badge && (
                <span className="inline-block mb-2 px-2.5 py-1 rounded-full bg-[#1F3A3D]/10 text-[#1F3A3D] text-[10px] font-mono font-semibold uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141416] leading-tight">
                {product.name}
              </h2>
              <p className="text-sm text-[#5C5A55] mt-1.5">{product.subtitle}</p>
            </div>

            {/* Price box */}
            <div className="p-4 rounded-2xl bg-white border border-[#E4E1DB] flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A867E]">
                  {mode === 'b2b' ? 'Cena jednostkowa NETTO' : 'Cena jednostkowa BRUTTO (VAT 23%)'}
                </div>
                <div className="font-display text-3xl font-semibold text-[#141416] mt-0.5">
                  {formatPLN(unitPrice)}
                </div>
              </div>
              {mode === 'b2b' && (
                <div className="text-right">
                  <div className="inline-block px-2.5 py-1 rounded-full bg-emerald-900/10 text-emerald-900 text-xs font-mono font-semibold">
                    Marża detal ~{marginPct}%
                  </div>
                  <div className="text-[11px] text-[#8A867E] mt-1">
                    Sug. detal: {formatPLN(product.suggestedRetailGross)} brutto
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-[#5C5A55] leading-relaxed">{product.description}</p>

            {/* Variant selector */}
            <div>
              <div className="text-xs font-medium text-[#141416] mb-2.5">
                Wykończenie / wariant: <span className="text-[#5C5A55]">{variant.name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const selected = v.id === selectedVariantId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                        selected
                          ? 'bg-white border-[#141416] ring-1 ring-[#141416] text-[#141416]'
                          : 'bg-white/70 border-[#E4E1DB] text-[#5C5A55] hover:border-[#CFC9BF]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-[#CFC9BF]"
                        style={{ backgroundColor: v.swatchHex }}
                      />
                      <span>{v.name}</span>
                      {v.priceDelta > 0 && (
                        <span className="font-mono text-[10px] text-[#8A867E]">
                          +{formatPLN(mode === 'b2b' ? Math.round(v.priceDelta / 1.23) : v.priceDelta)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B2B Pricing Tiers */}
            <div className="rounded-xl bg-white border border-[#E4E1DB] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#F2F0EC] border-b border-[#E4E1DB] flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#5C5A55] font-medium">
                  Progi rabatowe hurtowe (NETTO / szt.)
                </span>
                <span className="text-[10px] font-mono text-[#8A867E]">Kliknij, aby ustawić ilość</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#E4E1DB]">
                {product.tiers.map((tier) => {
                  const isActiveTier =
                    mode === 'b2b' &&
                    quantity >= tier.minQty &&
                    !product.tiers.some((t) => t.minQty > tier.minQty && quantity >= t.minQty);
                  return (
                    <button
                      key={tier.label}
                      type="button"
                      onClick={() => setQuantity(tier.minQty)}
                      className={`p-3 text-left transition-colors cursor-pointer ${
                        isActiveTier ? 'bg-[#1F3A3D] text-white' : 'bg-white hover:bg-[#FAF9F7]'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-mono ${
                          isActiveTier ? 'text-[#C7D2D3]' : 'text-[#8A867E]'
                        }`}
                      >
                        {tier.label}
                      </div>
                      <div className="font-display text-sm font-semibold mt-0.5">
                        {formatPLN(tier.unitNetPrice)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="inline-flex items-center justify-between sm:justify-start rounded-full bg-white border border-[#E4E1DB] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(product.moq, q - 1))}
                  aria-label="Zmniejsz ilość"
                  className="w-9 h-9 rounded-full hover:bg-[#F2F0EC] flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-mono text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                  aria-label="Zwiększ ilość"
                  className="w-9 h-9 rounded-full hover:bg-[#F2F0EC] flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, variant.id, quantity);
                  onClose();
                }}
                className="flex-1 px-6 py-3 rounded-full bg-[#141416] text-white text-sm font-medium hover:bg-[#1F3A3D] transition-colors cursor-pointer"
              >
                Dodaj do koszyka • {formatPLN(totalPrice)}
              </button>

              <button
                type="button"
                onClick={() => onToggleCompare(product.id)}
                title={isCompared ? 'Usuń z porównania' : 'Porównaj model'}
                className={`px-4 py-3 rounded-full border text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isCompared
                    ? 'bg-[#1F3A3D] text-white border-[#1F3A3D]'
                    : 'bg-white text-[#141416] border-[#E4E1DB] hover:border-[#141416]'
                }`}
              >
                <GitCompareArrows className="w-4 h-4" />
              </button>
            </div>

            {/* Highlights */}
            <div className="space-y-2 pt-2 border-t border-[#E4E1DB]">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#8A867E]">
                Kluczowe cechy modelu
              </h3>
              <ul className="space-y-1.5">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#141416]">
                    <CheckCircle2 className="w-4 h-4 text-[#1F3A3D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specs table */}
            <div className="pt-2 border-t border-[#E4E1DB]">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#8A867E] mb-3">
                Specyfikacja techniczna
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col pb-2 border-b border-[#E4E1DB]/80"
                  >
                    <dt className="text-[#8A867E]">{row.label}</dt>
                    <dd className="font-medium text-[#141416] mt-0.5">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
