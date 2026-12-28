import React, { useState, useRef, useEffect } from 'react';
import { Heart, Moon, Search, Sun, X } from 'lucide-react';
import type { ProductCategory } from '../types';

interface NavbarProps {
  categories: string[];
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onLogoClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  isDark,
  onToggleTheme,
  wishlistCount,
  onOpenWishlist,
  onLogoClick,
}) => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileInputRef.current?.focus();
    }
  }, [mobileSearchOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#E3E7EB]/88 dark:bg-[#0E0D0E]/88 backdrop-blur-lg border-b border-black/[0.06] dark:border-white/[0.07] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={onLogoClick}
          className="font-display font-extrabold text-[20px] sm:text-[22px] tracking-[-0.035em] text-[#070506] dark:text-[#F3F4F6] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] rounded-md"
        >
          Lowbarwear
        </button>

        {/* Desktop Category Filter Pills */}
        <nav
          aria-label="Product categories"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.06] shrink-0"
        >
          {categories.map((cat) => {
            const category = cat as ProductCategory;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] ${
                  isActive
                    ? 'bg-[#FFFFFF] dark:bg-[#181718] text-[#070506] dark:text-[#F3F4F6] shadow-[0_1px_4px_rgba(7,5,6,0.08)] dark:shadow-[0_1px_6px_rgba(0,0,0,0.4)]'
                    : 'text-[#554541] dark:text-[#9B8986] hover:text-[#070506] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Desktop Live Search */}
          <div className="hidden md:flex items-center relative w-48 xl:w-60">
            <Search
              className="w-4 h-4 text-[#554541] dark:text-[#9B8986] absolute left-3.5 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search essentials..."
              aria-label="Search products"
              className="w-full h-10 pl-9 pr-8 rounded-full bg-[#FFFFFF]/90 dark:bg-[#181718] text-[13px] text-[#070506] dark:text-[#F3F4F6] placeholder:text-[#554541]/70 dark:placeholder:text-[#9B8986]/70 border border-black/[0.06] dark:border-white/[0.08] focus:outline-none focus:border-[#A96448] dark:focus:border-[#A96448] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 w-5 h-5 flex items-center justify-center rounded-full text-[#554541] dark:text-[#9B8986] hover:text-[#070506] dark:hover:text-[#F3F4F6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-[#FFFFFF]/90 dark:bg-[#181718] text-[#070506] dark:text-[#F3F4F6] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#A96448]/60 transition-colors cursor-pointer"
          >
            {mobileSearchOpen ? (
              <X className="w-[18px] h-[18px]" strokeWidth={1.75} />
            ) : (
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFFFFF]/90 dark:bg-[#181718] text-[#070506] dark:text-[#F3F4F6] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#A96448]/60 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448]"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] text-[#A96448]" strokeWidth={1.8} />
            ) : (
              <Moon className="w-[18px] h-[18px] text-[#554541]" strokeWidth={1.8} />
            )}
          </button>

          {/* Wishlist Trigger */}
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative h-10 px-3 sm:px-3.5 rounded-full flex items-center gap-2 bg-[#FFFFFF]/90 dark:bg-[#181718] text-[#070506] dark:text-[#F3F4F6] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#A96448]/60 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448]"
          >
            <Heart
              className={`w-[18px] h-[18px] transition-colors ${
                wishlistCount > 0
                  ? 'fill-[#A96448] text-[#A96448]'
                  : 'text-[#070506] dark:text-[#F3F4F6]'
              }`}
              strokeWidth={1.8}
            />
            <span className="hidden sm:inline text-[13px] font-medium whitespace-nowrap">
              Wishlist
            </span>
            {wishlistCount > 0 && (
              <span className="tabular-nums text-[12px] font-semibold text-[#A96448]">
                {wishlistCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Expandable Search Panel */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#554541] dark:text-[#9B8986] absolute left-3.5 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              ref={mobileInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tees, hoodies, jackets..."
              aria-label="Search products"
              className="w-full h-11 pl-10 pr-9 rounded-full bg-[#FFFFFF] dark:bg-[#181718] text-[14px] text-[#070506] dark:text-[#F3F4F6] placeholder:text-[#554541]/70 dark:placeholder:text-[#9B8986]/70 border border-black/[0.08] dark:border-white/[0.1] focus:outline-none focus:border-[#A96448]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 w-6 h-6 flex items-center justify-center rounded-full text-[#554541] dark:text-[#9B8986]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
