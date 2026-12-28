import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { Product } from '../types';
import { formatPrice } from '../products.js';

interface HeroProps {
  featuredProduct: Product;
  onShopCollection: () => void;
  onInspectProduct: (product: Product) => void;
  onOpenSizeGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredProduct,
  onShopCollection,
  onInspectProduct,
  onOpenSizeGuide,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-12">
      <div className="bg-[#FFFFFF] dark:bg-[#181718] rounded-[24px] shadow-[0_8px_36px_rgba(7,5,6,0.045)] dark:shadow-[0_14px_44px_rgba(0,0,0,0.38)] overflow-hidden transition-colors duration-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 p-7 sm:p-11 lg:p-14 xl:p-16 flex flex-col justify-between gap-10">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#554541] dark:text-[#9B8986]">
              <span>Collection 01</span>
              <span aria-hidden="true">·</span>
              <span>Minimalist Essentials</span>
            </div>

            <div className="space-y-5 sm:space-y-6">
              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#070506] dark:text-[#F3F4F6] text-balance">
                Everyday Essentials, Redefined
              </h1>
              <p className="max-w-[44ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#554541] dark:text-[#9B8986]">
                Architectural silhouettes cut from dense brushed fleece, dry-hand heavyweight jersey, and matte technical twill. Designed to layer cleanly without visual noise.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onShopCollection}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#070506] dark:bg-[#F3F4F6] text-[#FFFFFF] dark:text-[#070506] hover:bg-[#A96448] dark:hover:bg-[#A96448] dark:hover:text-[#FFFFFF] font-semibold text-[14px] whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#181718]"
                >
                  <span>Shop Collection</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-[14px] font-medium text-[#554541] dark:text-[#9B8986] hover:text-[#070506] dark:hover:text-[#F3F4F6] underline underline-offset-4 decoration-black/20 dark:decoration-white/25 hover:decoration-[#A96448] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Fit & Size Guide
                </button>
              </div>
            </div>

            {/* Quiet Specification Line */}
            <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.07] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#554541] dark:text-[#9B8986]">
              <span>300–480gsm Fabrics</span>
              <span aria-hidden="true">·</span>
              <span>Unisex Boxy Proportions</span>
              <span aria-hidden="true">·</span>
              <span>Made to Order</span>
            </div>
          </div>

          {/* Editorial Lookbook Media Column */}
          <div className="lg:col-span-6 p-3 sm:p-4 lg:pl-0">
            <button
              type="button"
              onClick={() => onInspectProduct(featuredProduct)}
              className="group relative block w-full h-[380px] sm:h-[460px] lg:h-full lg:min-h-[540px] rounded-[16px] overflow-hidden bg-[#DCE0E4] dark:bg-[#232123] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448]"
            >
              {!imageError ? (
                <img
                  src={featuredProduct.images[0]}
                  alt={`Lowbarwear editorial lookbook featuring the ${featuredProduct.title}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-[center_16%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#554541]/20 via-[#DCE0E4] to-[#A96448]/15 dark:from-[#554541]/30 dark:via-[#181718] dark:to-[#0E0D0E]">
                  <span className="font-display font-bold text-xl text-[#070506] dark:text-[#F3F4F6]">
                    {featuredProduct.title}
                  </span>
                </div>
              )}

              {/* Subtle Measured Bottom Scrim */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/72 via-black/30 to-transparent pointer-events-none" />

              {/* Featured Piece Quick Link */}
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-[12px] text-white/80 font-medium">
                    Featured Piece
                  </p>
                  <p className="font-display font-semibold text-[16px] sm:text-[17px] leading-snug">
                    {featuredProduct.title}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/18 backdrop-blur-md text-[13px] font-semibold tabular-nums text-white border border-white/20 group-hover:bg-[#A96448] group-hover:border-[#A96448] transition-colors shrink-0 whitespace-nowrap">
                  <span>{formatPrice(featuredProduct.price, featuredProduct.currency)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
