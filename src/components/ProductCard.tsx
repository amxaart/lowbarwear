import React, { useState } from 'react';
import { Heart, Shirt } from 'lucide-react';
import type { Product } from '../types';
import { formatPrice, getColorLabel } from '../products.js';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  selectedColor: string;
  onSelectColor: (productId: string, hex: string) => void;
  onToggleWishlist: (product: Product, color: string) => void;
  onOpenProduct: (product: Product, initialColor: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  selectedColor,
  onSelectColor,
  onToggleWishlist,
  onOpenProduct,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-[#FFFFFF] dark:bg-[#181718] rounded-[20px] p-2.5 sm:p-3.5 shadow-[0_2px_16px_rgba(7,5,6,0.03)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(7,5,6,0.08)] dark:hover:shadow-[0_18px_40px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col h-full">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full rounded-[14px] overflow-hidden bg-[#DCE0E4] dark:bg-[#232123]">
        <button
          type="button"
          onClick={() => onOpenProduct(product, selectedColor)}
          className="block w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A96448]"
          aria-label={`View details for ${product.title}`}
        >
          {!imageError ? (
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover ${
                product.id === 'lw-espresso-boxy-hoodie' ? 'object-[center_14%]' : 'object-center'
              } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center bg-gradient-to-br from-[#DCE0E4] to-[#E3E7EB] dark:from-[#242224] dark:to-[#181718]">
              <Shirt className="w-8 h-8 text-[#554541] dark:text-[#9B8986]" strokeWidth={1.5} />
              <span className="text-[12px] font-medium text-[#554541] dark:text-[#9B8986]">
                {product.title}
              </span>
            </div>
          )}
        </button>

        {/* Quiet Single Editorial Tag on Featured Items */}
        {product.featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFFFFF]/88 dark:bg-[#0E0D0E]/80 backdrop-blur-md text-[11px] font-medium text-[#070506] dark:text-[#F3F4F6] pointer-events-none">
            Featured
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product, selectedColor);
          }}
          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#FFFFFF]/88 dark:bg-[#0E0D0E]/80 backdrop-blur-md border border-black/[0.05] dark:border-white/[0.08] text-[#070506] dark:text-[#F3F4F6] hover:scale-105 transition-transform cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448]"
        >
          <Heart
            className={`w-[17px] h-[17px] transition-colors ${
              isWishlisted ? 'fill-[#A96448] text-[#A96448]' : ''
            }`}
            strokeWidth={1.8}
          />
        </button>
      </div>

      {/* Product Copy & Swatches */}
      <div className="pt-3.5 sm:pt-4 px-1 pb-1 flex flex-col flex-1 gap-2">
        <p className="text-[12px] font-medium text-[#554541] dark:text-[#9B8986]">
          {product.category}
        </p>

        <button
          type="button"
          onClick={() => onOpenProduct(product, selectedColor)}
          className="flex items-start justify-between gap-2 text-left cursor-pointer focus:outline-none focus-visible:underline"
        >
          <h3 className="font-display font-semibold text-[15px] sm:text-[16px] leading-snug text-[#070506] dark:text-[#F3F4F6] group-hover:text-[#A96448] dark:group-hover:text-[#A96448] transition-colors">
            {product.title}
          </h3>
          <span className="tabular-nums font-semibold text-[14px] sm:text-[15px] text-[#070506] dark:text-[#F3F4F6] shrink-0 pt-0.5">
            {formatPrice(product.price, product.currency)}
          </span>
        </button>

        {/* Interactive Color Swatches */}
        <div className="mt-auto pt-2 flex items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Color options for ${product.title}`}>
            {product.colors.map((hex) => {
              const isSelected = selectedColor === hex;
              return (
                <button
                  key={hex}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectColor(product.id, hex);
                  }}
                  title={getColorLabel(hex)}
                  aria-label={`Select color ${getColorLabel(hex)}`}
                  aria-pressed={isSelected}
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-[#070506] dark:ring-[#F3F4F6] ring-offset-[#FFFFFF] dark:ring-offset-[#181718]'
                      : 'hover:scale-110'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/15 dark:border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline text-[12px] text-[#554541]/80 dark:text-[#9B8986]/80 truncate">
            {getColorLabel(selectedColor)}
          </span>
        </div>
      </div>
    </article>
  );
};
