import { Plus, Trash2, X } from 'lucide-react';
import type { MarketMode, Product } from '../types';
import { BRANDS } from '../data/catalog';
import { formatPLN, getUnitPrice } from '../utils/format';

interface CompareModalProps {
  products: Product[];
  mode: MarketMode;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
}

export function CompareModal({
  products,
  mode,
  onClose,
  onRemove,
  onAddToCart,
}: CompareModalProps) {
  const rows: { label: string; render: (p: Product) => string }[] = [
    {
      label: 'Marka / Kraj',
      render: (p) => {
        const b = BRANDS.find((item) => item.id === p.brandId);
        return b ? `${b.name} (${b.countryCode})` : '—';
      },
    },
    { label: 'SKU', render: (p) => p.sku },
    { label: 'Materiał', render: (p) => p.specs.material },
    { label: 'Biust (opcje)', render: (p) => p.specs.bustOptions ?? '—' },
    { label: 'Kanał / wkład', render: (p) => p.specs.insertSpec ?? '—' },
    { label: 'Głębokość robocza', render: (p) => p.specs.depthOptions ?? '—' },
    { label: 'Poziom dramatu', render: (p) => p.specs.dramaLevel ?? '0,0%' },
    { label: 'Twardość Shore', render: (p) => p.specs.shoreHardness },
    { label: 'Waga całkowita', render: (p) => `${p.specs.weightKg} kg` },
    { label: 'Wysokość', render: (p) => `${p.specs.heightCm} cm` },
    { label: 'Szkielet', render: (p) => p.specs.skeleton },
    { label: 'Gwarancja PL', render: (p) => `${p.specs.warrantyMonths} mies.` },
    { label: 'Kod celny', render: (p) => `HS ${p.specs.hsCode}` },
    { label: 'Stan w Krakowie', render: (p) => `${p.stockCount} szt.` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#141416]/65 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl border border-[#E4E1DB] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E4E1DB] flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#141416]">
              Porównanie parametrów ({products.length}/3)
            </h2>
            <p className="text-xs text-[#8A867E]">
              Zestawienie techniczne dla trybu {mode === 'b2b' ? 'hurtowego (netto)' : 'detalicznego (brutto)'}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij porównywarkę"
            className="w-8 h-8 rounded-full hover:bg-[#F2F0EC] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-auto p-5">
          {products.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#5C5A55]">
              Nie wybrano jeszcze żadnych modeli do porównania. Kliknij ikonę porównania na karcie produktu w katalogu.
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr>
                  <th className="w-44 py-3 pr-4 align-bottom text-xs font-mono uppercase tracking-wider text-[#8A867E]">
                    Parametr
                  </th>
                  {products.map((p) => (
                    <th key={p.id} className="p-3 align-top min-w-[200px]">
                      <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#F2F0EC] border border-[#E4E1DB] mb-3">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => onRemove(p.id)}
                          aria-label="Usuń z porównania"
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 border border-[#E4E1DB] flex items-center justify-center text-[#5C5A55] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="font-display text-base font-semibold text-[#141416]">
                        {p.name}
                      </div>
                      <div className="font-display text-lg font-semibold text-[#1F3A3D] mt-1">
                        {formatPLN(getUnitPrice(p, mode, p.moq))}{' '}
                        <span className="text-[11px] font-mono font-normal text-[#8A867E]">
                          {mode === 'b2b' ? 'netto' : 'brutto'}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E1DB] text-xs">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-3 pr-4 font-medium text-[#8A867E]">{row.label}</td>
                    {products.map((p) => (
                      <td key={p.id} className="py-3 px-3 text-[#141416]">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="py-4 pr-4" />
                  {products.map((p) => (
                    <td key={p.id} className="py-4 px-3">
                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart(p, p.variants[0].id, p.moq);
                          onClose();
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#141416] text-white text-xs font-medium hover:bg-[#1F3A3D] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Do koszyka
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
