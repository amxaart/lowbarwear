import React, { useEffect, useState } from 'react';
import { ExternalLink, Heart, Ruler, Shirt, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Product } from '../types';
import { formatPrice, getColorLabel } from '../products.js';

interface ProductDetailModalProps {
  product: Product | null;
  initialColor?: string;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (product: Product, color: string, size: string) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialColor,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onOpenSizeGuide,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [isZoomed, setIsZoomed] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImageIdx(0);
      setSelectedColor(initialColor && product.colors.includes(initialColor) ? initialColor : product.colors[0] || '');
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0] || 'One Size');
      setIsZoomed(false);
      setImageError(false);
    }
  }, [product, initialColor]);

  if (!product) return null;

  const activeImage = product.images[activeImageIdx] || product.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[960px] max-h-[92vh] sm:max-h-[88vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#181718] rounded-t-[24px] sm:rounded-[24px] shadow-[0_24px_80px_rgba(0,0,0,0.28)] border border-black/[0.06] dark:border-white/[0.08]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-[#FFFFFF]/90 dark:bg-[#0E0D0E]/85 backdrop-blur-md text-[#070506] dark:text-[#F3F4F6] border border-black/[0.08] dark:border-white/[0.1] hover:border-[#A96448] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448]"
        >
          <X className="w-[18px] h-[18px]" strokeWidth={1.8} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Gallery Column */}
          <div className="md:col-span-6 p-3.5 sm:p-5 flex flex-col gap-3">
            <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#DCE0E4] dark:bg-[#232123]">
              {!imageError ? (
                <img
                  src={activeImage}
                  alt={`${product.title} — ${getColorLabel(selectedColor)}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className={`w-full h-full object-cover ${
                    product.id === 'lw-espresso-boxy-hoodie' ? 'object-[center_14%]' : 'object-center'
                  } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-zoom-in ${
                    isZoomed ? 'scale-[1.45] cursor-zoom-out' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[#DCE0E4] to-[#E3E7EB] dark:from-[#242224] dark:to-[#181718]">
                  <Shirt className="w-10 h-10 text-[#554541] dark:text-[#9B8986]" strokeWidth={1.5} />
                  <span className="text-[13px] text-[#554541] dark:text-[#9B8986]">{product.title}</span>
                </div>
              )}

              {/* Subtle Detail Zoom Toggle */}
              {!imageError && (
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  aria-label={isZoomed ? 'Reset zoom' : 'Inspect fabric detail'}
                  className="absolute bottom-3 right-3 h-9 px-3 rounded-full flex items-center gap-1.5 bg-[#FFFFFF]/88 dark:bg-[#0E0D0E]/82 backdrop-blur-md text-[12px] font-medium text-[#070506] dark:text-[#F3F4F6] border border-black/[0.06] dark:border-white/[0.08] cursor-pointer hover:border-[#A96448] transition-colors"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Detail</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Thumbnail Rail (renders when multiple images are added in products.js) */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(idx);
                      setIsZoomed(false);
                      setImageError(false);
                    }}
                    className={`w-16 h-20 rounded-[10px] overflow-hidden shrink-0 border-2 transition-colors cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#A96448]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Module Column */}
          <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Category + Title + Price */}
              <div className="space-y-2 pr-8">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#554541] dark:text-[#9B8986]">
                  <span>{product.category}</span>
                  {product.featured && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#A96448]">Featured</span>
                    </>
                  )}
                </div>

                <h2
                  id="pdp-modal-title"
                  className="font-display font-bold text-[24px] sm:text-[28px] leading-[1.15] tracking-[-0.025em] text-[#070506] dark:text-[#F3F4F6]"
                >
                  {product.title}
                </h2>

                <p className="tabular-nums font-display font-semibold text-[20px] text-[#070506] dark:text-[#F3F4F6] pt-0.5">
                  {formatPrice(product.price, product.currency)}
                </p>
              </div>

              {/* Description */}
              <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#554541] dark:text-[#9B8986]">
                {product.description}
              </p>

              {/* Material & Fit specs */}
              {(product.material || product.fit) && (
                <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.07] space-y-1.5 text-[13px] text-[#554541] dark:text-[#9B8986]">
                  {product.material && (
                    <p>
                      <span className="font-medium text-[#070506] dark:text-[#F3F4F6]">Fabric:</span>{' '}
                      {product.material}
                    </p>
                  )}
                  {product.fit && (
                    <p>
                      <span className="font-medium text-[#070506] dark:text-[#F3F4F6]">Fit:</span>{' '}
                      {product.fit}
                    </p>
                  )}
                </div>
              )}

              {/* Color Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#070506] dark:text-[#F3F4F6]">Color</span>
                  <span className="text-[#554541] dark:text-[#9B8986]">
                    {getColorLabel(selectedColor)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((hex) => {
                    const isSelected = selectedColor === hex;
                    return (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setSelectedColor(hex)}
                        aria-label={`Select color ${getColorLabel(hex)}`}
                        aria-pressed={isSelected}
                        title={getColorLabel(hex)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] ${
                          isSelected
                            ? 'ring-2 ring-offset-2 ring-[#070506] dark:ring-[#F3F4F6] ring-offset-[#FFFFFF] dark:ring-offset-[#181718]'
                            : 'hover:scale-105'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full border border-black/15 dark:border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#070506] dark:text-[#F3F4F6]">Size</span>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#554541] dark:text-[#9B8986] hover:text-[#A96448] dark:hover:text-[#A96448] transition-colors cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={isSelected}
                        className={`min-w-[54px] h-11 px-4 rounded-xl text-[13px] font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] ${
                          isSelected
                            ? 'bg-[#070506] dark:bg-[#F3F4F6] text-[#FFFFFF] dark:text-[#070506]'
                            : 'bg-[#E3E7EB]/65 dark:bg-[#232123] text-[#070506] dark:text-[#F3F4F6] hover:bg-[#E3E7EB] dark:hover:bg-[#2C2A2C]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-3">
                <a
                  href={product.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 px-6 rounded-full bg-[#A96448] hover:bg-[#93543B] text-[#FFFFFF] font-semibold text-[14px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#181718]"
                >
                  <span>Buy Now</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={2} />
                </a>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product, selectedColor, selectedSize)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={isWishlisted}
                  className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center bg-[#E3E7EB]/70 dark:bg-[#232123] text-[#070506] dark:text-[#F3F4F6] hover:bg-[#E3E7EB] dark:hover:bg-[#2D2A2C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96448]"
                >
                  <Heart
                    className={`w-[19px] h-[19px] ${
                      isWishlisted ? 'fill-[#A96448] text-[#A96448]' : ''
                    }`}
                    strokeWidth={1.8}
                  />
                </button>
              </div>
              <p className="text-[12px] text-center text-[#554541] dark:text-[#9B8986]">
                Secure checkout opens in a new tab via our Printify Pop-Up store.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
