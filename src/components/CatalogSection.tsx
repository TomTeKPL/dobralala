import { useMemo, useState } from 'react';
import {
  Check,
  GitCompareArrows,
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import type { BrandId, CategoryId, MarketMode, Product } from '../types';
import { BRANDS, CATEGORIES, PRODUCTS } from '../data/catalog';
import { calculateEstimatedMarginPct, formatPLN, getUnitPrice } from '../utils/format';

interface CatalogSectionProps {
  mode: MarketMode;
  selectedBrand: BrandId | 'all';
  onSelectBrand: (brand: BrandId | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: Product, variantId: string, quantity?: number) => void;
  onOpenProduct: (product: Product) => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'weight-asc' | 'rating';

export function CatalogSection({
  mode,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onSearchChange,
  compareIds,
  onToggleCompare,
  onAddToCart,
  onOpenProduct,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const brandMap = useMemo(
    () => Object.fromEntries(BRANDS.map((b) => [b.id, b])),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedBrand !== 'all' && p.brandId !== selectedBrand) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.subtitle} ${p.specs.material} ${brandMap[p.brandId]?.name ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const priceA = getUnitPrice(a, mode, a.moq);
      const priceB = getUnitPrice(b, mode, b.moq);
      switch (sortBy) {
        case 'price-asc':
          return priceA - priceB;
        case 'price-desc':
          return priceB - priceA;
        case 'weight-asc':
          return a.specs.weightKg - b.specs.weightKg;
        case 'rating':
          return b.rating - a.rating;
        default:
          return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      }
    });
  }, [selectedBrand, selectedCategory, searchQuery, sortBy, mode, brandMap]);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultVariant = product.variants[0];
    onAddToCart(product, defaultVariant.id, product.moq);
    setAddedKey(product.id);
    window.setTimeout(() => setAddedKey((curr) => (curr === product.id ? null : curr)), 1200);
  };

  return (
    <section id="katalog" className="py-14 sm:py-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1F3A3D] font-medium mb-2">
              {mode === 'b2b' ? 'Katalog hurtowy • Stawki NETTO' : 'Katalog produktów • Stawki BRUTTO'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416]">
              Aktualny stan magazynu centralnego
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#5C5A55] font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>
              Wyświetlono {filteredProducts.length} z {PRODUCTS.length} pozycji
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="space-y-4 mb-8">
          {/* Categories horizontal scroll */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#141416] text-white border-[#141416]'
                      : 'bg-white text-[#5C5A55] border-[#E4E1DB] hover:border-[#141416] hover:text-[#141416]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Controls row */}
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between p-3 rounded-2xl bg-white border border-[#E4E1DB]">
            <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
              {/* Inline search */}
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-[#8A867E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Filtruj po nazwie, SKU, materiale..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-xs sm:text-sm text-[#141416] placeholder:text-[#8A867E] focus:outline-none focus:border-[#1F3A3D]"
                />
              </div>

              {/* Brand filter dropdown */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#8A867E] shrink-0 hidden sm:block" />
                <select
                  value={selectedBrand}
                  onChange={(e) => onSelectBrand(e.target.value as BrandId | 'all')}
                  aria-label="Filtruj według marki"
                  className="w-full sm:w-auto px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-xs sm:text-sm text-[#141416] focus:outline-none focus:border-[#1F3A3D] cursor-pointer"
                >
                  <option value="all">Wszystkie marki (4)</option>
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.countryCode})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2.5">
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sortuj produkty"
                className="px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E4E1DB] text-xs sm:text-sm text-[#141416] focus:outline-none focus:border-[#1F3A3D] cursor-pointer"
              >
                <option value="featured">Sortuj: Polecane</option>
                <option value="price-asc">Cena: od najniższej</option>
                <option value="price-desc">Cena: od najwyższej</option>
                <option value="weight-asc">Waga: od najlżejszych</option>
                <option value="rating">Najwyżej oceniane</option>
              </select>

              {/* View switcher */}
              <div className="flex items-center p-1 rounded-xl bg-[#F2F0EC] border border-[#E4E1DB]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Widok siatki"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-[#141416] shadow-xs' : 'text-[#8A867E]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  aria-label="Widok tabeli hurtowej"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'table' ? 'bg-white text-[#141416] shadow-xs' : 'text-[#8A867E]'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl bg-white border border-dashed border-[#CFC9BF]">
            <p className="font-display text-lg font-medium text-[#141416]">
              Brak modeli spełniających wybrane kryteria
            </p>
            <p className="text-sm text-[#5C5A55] mt-1">
              Spróbuj wyczyścić filtry kategorii, marki lub wyszukiwaną frazę.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                onSelectBrand('all');
                onSearchChange('');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#141416] text-white text-xs font-medium hover:bg-[#1F3A3D] cursor-pointer"
            >
              Resetuj filtry
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Card Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const brand = brandMap[product.brandId];
              const price = getUnitPrice(product, mode, product.moq);
              const marginPct = calculateEstimatedMarginPct(product, price);
              const isCompared = compareIds.includes(product.id);
              const isJustAdded = addedKey === product.id;

              return (
                <article
                  key={product.id}
                  onClick={() => onOpenProduct(product)}
                  className="group cursor-pointer rounded-2xl bg-white border border-[#E4E1DB] overflow-hidden flex flex-col transition-all duration-200 hover:border-[#CFC9BF] hover:shadow-[0_18px_40px_-24px_rgba(20,20,22,0.22)]"
                >
                  {/* Image container */}
                  <div className="relative aspect-[4/4.3] bg-[#F2F0EC] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Badges top-left */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {product.badge && (
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold ${
                            product.badge === 'Tylko Hurt'
                              ? 'bg-[#C25B38] text-white'
                              : product.badge === 'Nowość 2026'
                              ? 'bg-[#1F3A3D] text-white'
                              : 'bg-white/95 text-[#141416] border border-[#E4E1DB]'
                          }`}
                        >
                          {product.badge}
                        </span>
                      )}
                      {mode === 'b2b' && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-900/90 text-white text-[10px] font-mono font-semibold">
                          Marża ~{marginPct}%
                        </span>
                      )}
                    </div>

                    {/* Compare button top-right */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(product.id);
                      }}
                      title={isCompared ? 'Usuń z porównania' : 'Dodaj do porównania'}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        isCompared
                          ? 'bg-[#1F3A3D] text-white border-[#1F3A3D]'
                          : 'bg-white/92 text-[#5C5A55] border-[#E4E1DB] hover:text-[#141416]'
                      }`}
                    >
                      <GitCompareArrows className="w-3.5 h-3.5" />
                    </button>

                    {/* Stock indicator bottom-left */}
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm border border-[#E4E1DB] text-[10px] font-mono text-[#141416]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          product.stockCount > 10 ? 'bg-emerald-600' : 'bg-amber-500'
                        }`}
                      />
                      <span>{product.stockCount} szt. w PL</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#8A867E]">
                      <span>
                        {brand?.shortName} ({brand?.countryCode})
                      </span>
                      <span>{product.sku}</span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#141416] mt-1.5 group-hover:text-[#1F3A3D] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5C5A55] mt-1 line-clamp-2 leading-relaxed">
                      {product.subtitle}
                    </p>

                    {/* Quick technical spec pills */}
                    <div className="flex flex-wrap gap-1.5 mt-3.5 text-[10px] font-mono text-[#5C5A55]">
                      <span className="px-2 py-0.5 rounded bg-[#F2F0EC]">
                        {product.specs.depthOptions
                          ? `Głęb. ${product.specs.depthOptions}`
                          : product.specs.shoreHardness.split(' (')[0]}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F2F0EC]">{product.specs.weightKg} kg</span>
                      {product.specs.bustOptions && (
                        <span className="px-2 py-0.5 rounded bg-[#F6EBE6] text-[#C25B38]">
                          Biust {product.specs.bustOptions.split(' / ')[0]}…
                        </span>
                      )}
                    </div>

                    {/* Variant swatches + rating */}
                    <div className="flex items-center justify-between gap-2 mt-4">
                      <div className="flex items-center gap-1.5">
                        {product.variants.map((v) => (
                          <span
                            key={v.id}
                            title={v.name}
                            className="w-3.5 h-3.5 rounded-full border border-[#CFC9BF]"
                            style={{ backgroundColor: v.swatchHex }}
                          />
                        ))}
                        <span className="text-[11px] text-[#8A867E] ml-1">
                          {product.variants.length}{' '}
                          {product.variants.length === 1 ? 'wariant' : 'warianty'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-[#5C5A55]">
                        <Star className="w-3.5 h-3.5 fill-[#C25B38] text-[#C25B38]" />
                        <span className="font-medium text-[#141416]">{product.rating.toFixed(1)}</span>
                        <span className="text-[#8A867E]">({product.reviewCount})</span>
                      </div>
                    </div>

                    {/* Price + CTA */}
                    <div className="mt-auto pt-4 border-t border-[#E4E1DB] flex items-end justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A867E]">
                          {mode === 'b2b' ? `Netto B2B (MOQ ${product.moq})` : 'Cena brutto (VAT 23%)'}
                        </div>
                        <div className="font-display text-xl font-semibold text-[#141416]">
                          {formatPLN(price)}
                        </div>
                        {mode === 'b2b' && (
                          <div className="text-[11px] text-[#8A867E]">
                            Sug. detal: {formatPLN(product.suggestedRetailGross)}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(product, e)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium transition-all cursor-pointer shrink-0 ${
                          isJustAdded
                            ? 'bg-emerald-700 text-white'
                            : 'bg-[#141416] text-white hover:bg-[#1F3A3D]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Dodano
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            Do koszyka
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Wholesale SKU Table View */
          <div className="bg-white border border-[#E4E1DB] rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#F2F0EC] border-b border-[#E4E1DB] text-[11px] font-mono uppercase tracking-wider text-[#5C5A55]">
                    <th className="py-3.5 px-4 font-medium">SKU / Model</th>
                    <th className="py-3.5 px-3 font-medium">Marka</th>
                    <th className="py-3.5 px-3 font-medium">Twardość / Waga</th>
                    <th className="py-3.5 px-3 font-medium">Magazyn PL</th>
                    <th className="py-3.5 px-3 font-medium text-right">
                      {mode === 'b2b' ? 'Cena netto (1–2 szt.)' : 'Cena brutto'}
                    </th>
                    {mode === 'b2b' && (
                      <th className="py-3.5 px-3 font-medium text-right">Od 10 szt. / Paleta</th>
                    )}
                    <th className="py-3.5 px-4 font-medium text-right">Akcja</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E1DB] text-sm">
                  {filteredProducts.map((product) => {
                    const brand = brandMap[product.brandId];
                    const price = getUnitPrice(product, mode, product.moq);
                    const lowestTier = product.tiers[product.tiers.length - 1];
                    const isJustAdded = addedKey === product.id;

                    return (
                      <tr
                        key={product.id}
                        onClick={() => onOpenProduct(product)}
                        className="hover:bg-[#FAF9F7] cursor-pointer transition-colors"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-11 h-11 rounded-lg object-cover border border-[#E4E1DB] shrink-0"
                            />
                            <div>
                              <div className="font-medium text-[#141416] text-sm leading-snug">
                                {product.name}
                              </div>
                              <div className="text-[11px] font-mono text-[#8A867E]">
                                {product.sku} • HS {product.specs.hsCode}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#5C5A55]">
                          {brand?.shortName}{' '}
                          <span className="font-mono text-[#8A867E]">({brand?.countryCode})</span>
                        </td>
                        <td className="py-3 px-3 text-xs font-mono text-[#5C5A55]">
                          <div>{product.specs.shoreHardness.split(' (')[0]}</div>
                          <div className="text-[#8A867E]">{product.specs.weightKg} kg</div>
                        </td>
                        <td className="py-3 px-3 text-xs font-mono">
                          <span className="inline-flex items-center gap-1.5 text-[#141416]">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                product.stockCount > 10 ? 'bg-emerald-600' : 'bg-amber-500'
                              }`}
                            />
                            {product.stockCount} szt.
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-display font-semibold text-[#141416]">
                          {formatPLN(price)}
                        </td>
                        {mode === 'b2b' && (
                          <td className="py-3 px-3 text-right font-mono text-xs text-[#1F3A3D] font-medium">
                            {formatPLN(lowestTier.unitNetPrice)}
                          </td>
                        )}
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={(e) => handleQuickAdd(product, e)}
                            className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              isJustAdded
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#141416] text-white hover:bg-[#1F3A3D]'
                            }`}
                          >
                            {isJustAdded ? 'Dodano ✓' : '+ Dodaj'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
