import { useEffect, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, products as catalogData } from './products.js';
import type { Product, ProductCategory, WishlistItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SizeGuideModal, ShippingModal } from './components/InfoModals';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'lowbarwear_theme';
const WISHLIST_STORAGE_KEY = 'lowbarwear_wishlist';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const products = catalogData as Product[];

function loadSavedWishlist(): WishlistItem[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const item of products) {
      initial[item.id] = item.colors[0] || '#070506';
    }
    return initial;
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(loadSavedWishlist);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeProductColor, setActiveProductColor] = useState<string | undefined>(undefined);

  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);

  const collectionRef = useRef<HTMLElement>(null);

  // Sync theme to documentElement & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage quota failures
    }
  }, [isDark]);

  // Persist wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota failures
    }
  }, [wishlist]);

  // Close overlays with Escape & lock body scroll when overlay is open
  useEffect(() => {
    const anyOverlayOpen = Boolean(activeProduct || wishlistOpen || sizeGuideOpen || shippingOpen);
    if (!anyOverlayOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (sizeGuideOpen) {
        setSizeGuideOpen(false);
      } else if (shippingOpen) {
        setShippingOpen(false);
      } else if (activeProduct) {
        setActiveProduct(null);
      } else if (wishlistOpen) {
        setWishlistOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProduct, wishlistOpen, sizeGuideOpen, shippingOpen]);

  const wishlistIds = useMemo(() => new Set(wishlist.map((w) => w.id)), [wishlist]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  const featuredHeroProduct = products.find((p) => p.featured) || products[0];

  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectCategory = (category: ProductCategory) => {
    setActiveCategory(category);
    if (window.scrollY < 160 && category !== 'All') {
      // Gently bring catalog into view when picking a category from top
      collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectColor = (productId: string, hex: string) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: hex }));
  };

  const handleToggleWishlist = (product: Product, color?: string, size?: string) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [
        {
          id: product.id,
          selectedColor: color || selectedColors[product.id] || product.colors[0],
          selectedSize: size || (product.sizes.includes('M') ? 'M' : product.sizes[0]),
          addedAt: Date.now(),
        },
        ...prev,
      ];
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleOpenProduct = (product: Product, initialColor?: string) => {
    setActiveProduct(product);
    setActiveProductColor(initialColor || selectedColors[product.id] || product.colors[0]);
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#E3E7EB] dark:bg-[#0E0D0E] text-[#070506] dark:text-[#F3F4F6] transition-colors duration-200">
      <Navbar
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        onLogoClick={() => {
          handleResetFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        <Hero
          featuredProduct={featuredHeroProduct}
          onShopCollection={scrollToCollection}
          onInspectProduct={(p) => handleOpenProduct(p)}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />

        {/* Collection Catalog Section */}
        <section
          ref={collectionRef}
          id="collection"
          className="scroll-mt-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4 pb-8"
        >
          {/* Section Header + Sort + Mobile Category Pills */}
          <div className="flex flex-col gap-5 mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display font-bold text-[clamp(1.5rem,2.6vw,2.15rem)] tracking-[-0.028em] text-[#070506] dark:text-[#F3F4F6]">
                  {activeCategory === 'All' ? 'The Collection' : activeCategory}
                </h2>
                <p className="text-[14px] text-[#554541] dark:text-[#9B8986] tabular-nums">
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                  {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
                </p>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                {(activeCategory !== 'All' || searchQuery.trim()) && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-[12px] font-medium text-[#554541] dark:text-[#9B8986] hover:text-[#A96448] dark:hover:text-[#A96448] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear filters</span>
                  </button>
                )}

                <label className="relative inline-flex items-center">
                  <SlidersHorizontal
                    className="w-3.5 h-3.5 text-[#554541] dark:text-[#9B8986] absolute left-3.5 pointer-events-none"
                    strokeWidth={1.8}
                  />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="h-10 pl-9 pr-8 rounded-full bg-[#FFFFFF] dark:bg-[#181718] text-[13px] font-medium text-[#070506] dark:text-[#F3F4F6] border border-black/[0.06] dark:border-white/[0.08] focus:outline-none focus:border-[#A96448] appearance-none cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Mobile/Tablet Category Filter Pills */}
            <div
              className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Filter collection by category"
            >
              {CATEGORIES.map((cat) => {
                const category = cat as ProductCategory;
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#070506] dark:bg-[#F3F4F6] text-[#FFFFFF] dark:text-[#070506]'
                        : 'bg-[#FFFFFF] dark:bg-[#181718] text-[#554541] dark:text-[#9B8986] border border-black/[0.06] dark:border-white/[0.08]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.has(product.id)}
                  selectedColor={selectedColors[product.id] || product.colors[0]}
                  onSelectColor={handleSelectColor}
                  onToggleWishlist={(p, color) => handleToggleWishlist(p, color)}
                  onOpenProduct={handleOpenProduct}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#FFFFFF] dark:bg-[#181718] rounded-[24px] py-16 px-6 text-center space-y-4">
              <p className="font-display font-semibold text-[18px] text-[#070506] dark:text-[#F3F4F6]">
                No matching pieces found
              </p>
              <p className="text-[14px] text-[#554541] dark:text-[#9B8986] max-w-sm mx-auto">
                Try clearing your search or switching back to all categories to explore the full collection.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-full bg-[#070506] dark:bg-[#F3F4F6] text-[#FFFFFF] dark:text-[#070506] text-[13px] font-semibold hover:bg-[#A96448] dark:hover:bg-[#A96448] dark:hover:text-white transition-colors cursor-pointer"
              >
                Show All Pieces
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenShipping={() => setShippingOpen(true)}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        initialColor={activeProductColor}
        isWishlisted={activeProduct ? wishlistIds.has(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      {/* Slide-out Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistOpen}
        items={wishlist}
        products={products}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleRemoveFromWishlist}
        onClearAll={() => setWishlist([])}
        onInspectProduct={handleOpenProduct}
      />

      {/* Info Modals */}
      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      <ShippingModal isOpen={shippingOpen} onClose={() => setShippingOpen(false)} />
    </div>
  );
}
