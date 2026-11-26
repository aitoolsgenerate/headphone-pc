import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingBag, X, ArrowRight } from 'lucide-react';
import {
  HEADPHONES,
  HERO_IMAGE,
  ENGINEERING_METRICS,
  TESTIMONIALS,
  type HeadphoneCategory,
  type HeadphoneProduct,
} from './data/headphones';
import { ResilientImage } from './components/ResilientImage';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';

type CategoryFilter = 'All' | HeadphoneCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'battery-desc';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'All', label: 'All Models' },
  { id: 'ANC', label: 'ANC' },
  { id: 'Studio', label: 'Studio' },
  { id: 'Everyday', label: 'Everyday' },
  { id: 'Low-Latency', label: 'Low-Latency' },
];

const CART_STORAGE_KEY = 'wireless_headphones_bag_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<{
    product: HeadphoneProduct;
    finish: string;
  } | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is CartItem =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as CartItem).key === 'string' &&
          typeof (item as CartItem).finish === 'string' &&
          typeof (item as CartItem).quantity === 'number' &&
          (item as CartItem).quantity > 0 &&
          Boolean((item as CartItem).product) &&
          typeof (item as CartItem).product.id === 'string' &&
          typeof (item as CartItem).product.name === 'string' &&
          typeof (item as CartItem).product.price === 'number'
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = HEADPHONES.filter((item) => {
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.specs.driver.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'battery-desc') {
      return [...filtered].sort((a, b) => b.batteryHours - a.batteryHours);
    }
    return filtered;
  }, [searchQuery, categoryFilter, sortBy]);

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToBag = (product: HeadphoneProduct, finish: string, quantity = 1) => {
    const key = `${product.id}::${finish}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, product, finish, quantity }];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToCatalogWithFilter = (filter: CategoryFilter) => {
    setCategoryFilter(filter);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8] text-[#141518]">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F7F8]/92 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92B2B]"
          >
            Wireless Headphones
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#catalog"
              onClick={() => setCategoryFilter('All')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Headphones
            </a>
            <a
              href="#catalog"
              onClick={() => setCategoryFilter('ANC')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Studio &amp; ANC
            </a>
            <a
              href="#engineering"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Engineering
            </a>
            <a
              href="#reviews"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reviews
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-[#D92B2B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Bag ({totalBagCount})</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-5 pb-8">
          <div className="relative rounded-2xl overflow-hidden bg-[#16171A] min-h-[380px] lg:h-[430px] flex items-center">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Matte black wireless over-ear headphones resting on a dark concrete block"
              fallbackTitle="Wireless Headphones"
              darkFallback
              className="absolute inset-0 h-full w-full object-cover object-left"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#16171A]/95 via-[#16171A]/70 to-[#16171A]/40 lg:bg-gradient-to-r lg:from-black/15 lg:via-[#16171A]/65 lg:to-[#16171A]/95"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full lg:ml-auto lg:w-[54%] px-6 sm:px-10 lg:px-12 py-10 sm:py-12">
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                Tune Into Your World.
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-200 max-w-xl tracking-[0.01em]">
                Since 2020, Wireless Headphones has brought immersive sound and standout architectural comfort to everyday listening. Explore wireless over-ear headphones engineered for deep active noise cancellation, studio clarity, and uninterrupted battery endurance.
              </p>

              <div className="mt-7">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Headphones</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Headphones Catalog */}
        <section id="catalog" className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#D92B2B] shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Headphones
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span className="tabular-nums">{filteredProducts.length} models</span>
              <span aria-hidden="true">·</span>
              <span>Free express shipping over $150</span>
            </div>
          </div>

          {/* Interactive Search, Category Filter & Sort Toolbar */}
          <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
            <div
              className="flex items-center gap-1 p-1 bg-[#EAEAEF] rounded-lg overflow-x-auto"
              role="tablist"
              aria-label="Filter headphones by category"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-zinc-950 ${
                      active
                        ? 'bg-white text-zinc-950 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model or driver..."
                  aria-label="Search headphones"
                  className="w-full h-10 pl-9 pr-8 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort headphones"
                className="h-10 px-3 rounded-lg bg-white border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-zinc-950"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="battery-desc">Longest Battery</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-12 text-center">
              <p className="font-display text-base font-semibold text-zinc-950">
                No wireless headphones match your filter
              </p>
              <p className="mt-1.5 text-sm text-zinc-500">
                Try clearing your search term or switching back to all headphone models.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('All');
                }}
                className="mt-5 px-4 py-2 min-h-[40px] rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-[#D92B2B] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={(p, finish) => setSelectedProduct({ product: p, finish })}
                  onAddToBag={(p, finish) => handleAddToBag(p, finish, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Acoustic Engineering & Listener Proof */}
        <section id="engineering" className="border-t border-zinc-200 bg-white">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#D92B2B] shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                  Engineered for Uninterrupted Clarity
                </h2>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                Every Wireless Headphones chassis combines CNC-machined hinges, low-resonance acoustic chambers, and calibrated beryllium or planar-tuned drivers measured individually before leaving the bench.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {ENGINEERING_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-zinc-200 bg-[#F7F7F8] p-5 sm:p-6"
                >
                  <div className="font-mono-spec text-2xl sm:text-3xl font-bold text-zinc-950 tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-zinc-900">{metric.label}</div>
                  <div className="mt-1 text-xs text-zinc-500">{metric.detail}</div>
                </div>
              ))}
            </div>

            <div id="reviews" className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-xl border border-zinc-200 bg-[#F7F7F8] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700">
                    “{item.quote}”
                  </p>
                  <footer className="mt-5 pt-4 border-t border-zinc-200/80 flex items-center gap-2 text-xs text-zinc-600">
                    <span className="font-semibold text-zinc-950">{item.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.organization}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Footer */}
      <footer className="border-t border-zinc-200 bg-[#F7F7F8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="font-display text-base font-bold tracking-tight text-zinc-950">
              Wireless Headphones
            </span>
            <p className="mt-1 text-xs text-zinc-500">
              Free Express Shipping Over $150 · 2-Year Hardware Warranty · 30-Day Trial
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600">
            <button
              type="button"
              onClick={() => scrollToCatalogWithFilter('All')}
              className="hover:text-zinc-950 transition-colors"
            >
              All Models
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalogWithFilter('ANC')}
              className="hover:text-zinc-950 transition-colors"
            >
              Active Noise Cancelling
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalogWithFilter('Studio')}
              className="hover:text-zinc-950 transition-colors"
            >
              Studio Reference
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalogWithFilter('Low-Latency')}
              className="hover:text-zinc-950 transition-colors"
            >
              Low-Latency
            </button>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="hover:text-zinc-950 transition-colors"
            >
              Shopping Bag ({totalBagCount})
            </button>
          </div>

          <p className="text-xs text-zinc-500">© 2026 Wireless Headphones. All rights reserved.</p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct?.product ?? null}
        initialFinish={selectedProduct?.finish ?? ''}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(product, finish, quantity) => {
          handleAddToBag(product, finish, quantity);
          setIsBagOpen(true);
        }}
      />

      {/* Slide-Over Shopping Bag & Checkout Drawer */}
      <CartDrawer
        isOpen={isBagOpen}
        items={cartItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
