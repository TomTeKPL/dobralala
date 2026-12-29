import { useEffect, useState } from 'react';
import type { BrandId, CartItem, MarketMode, Product } from './types';
import { PRODUCTS } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandsShowcase } from './components/BrandsShowcase';
import { CatalogSection } from './components/CatalogSection';
import { DollConfigurator } from './components/DollConfigurator';
import { WholesaleCalculator } from './components/WholesaleCalculator';
import { LogisticsSection } from './components/LogisticsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CompareModal } from './components/CompareModal';
import { CartDrawer } from './components/CartDrawer';

const CART_STORAGE_KEY = 'elastoform_cart_v1';

export default function App() {
  const [mode, setMode] = useState<MarketMode>('b2c');
  const [selectedBrand, setSelectedBrand] = useState<BrandId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToCart = (product: Product, variantId: string, quantity = 1) => {
    const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const key = `${product.id}:${variant.id}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(product.stockCount, i.quantity + quantity) } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variantId: variant.id,
          variantName: variant.name,
          quantity: Math.max(product.moq, quantity),
        },
      ];
    });
    showToast(`Dodano: ${product.name} (${quantity} szt.)`);
  };

  const handleAddCustomToCart = (
    baseProduct: Product,
    variantId: string,
    summary: string,
    retailGross: number,
    wholesaleNet: number
  ) => {
    const key = `${baseProduct.id}:${variantId}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: baseProduct.id,
          variantId,
          variantName: summary,
          customSummary: summary,
          customRetailGross: retailGross,
          customWholesaleNet: wholesaleNet,
          quantity: 1,
        },
      ];
    });
    showToast('Dodano Twoją własną konfigurację do koszyka!');
  };

  const handleUpdateQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCartItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((i) => i.key !== key));
  };

  const handleClearCart = () => setCartItems([]);

  const handleToggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast('Możesz porównać maksymalnie 3 modele jednocześnie.');
        return prev;
      }
      showToast('Dodano model do porównywarki.');
      return [...prev, productId];
    });
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const comparedProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#141416]">
      <Navbar
        mode={mode}
        onModeChange={(nextMode) => {
          setMode(nextMode);
          showToast(
            nextMode === 'b2b'
              ? 'Aktywowano cennik hurtowy B2B (ceny NETTO).'
              : 'Aktywowano cennik detaliczny (ceny BRUTTO).'
          );
        }}
        cartCount={cartCount}
        compareCount={compareIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
      />

      <main className="flex-1">
        <Hero mode={mode} />
        <DollConfigurator mode={mode} onAddCustomToCart={handleAddCustomToCart} />
        <BrandsShowcase selectedBrand={selectedBrand} onSelectBrand={setSelectedBrand} />
        <CatalogSection
          mode={mode}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onAddToCart={handleAddToCart}
          onOpenProduct={setActiveProduct}
        />
        <WholesaleCalculator />
        <LogisticsSection />
        <FaqSection />
      </main>

      <Footer />

      {/* Product Detail Modal */}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          mode={mode}
          isCompared={compareIds.includes(activeProduct.id)}
          onClose={() => setActiveProduct(null)}
          onToggleCompare={handleToggleCompare}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Compare Modal */}
      {compareOpen && (
        <CompareModal
          products={comparedProducts}
          mode={mode}
          onClose={() => setCompareOpen(false)}
          onRemove={handleToggleCompare}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Shopping Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        mode={mode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Toast notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#141416] text-white text-xs font-medium shadow-xl border border-white/10 animate-fade-in whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
