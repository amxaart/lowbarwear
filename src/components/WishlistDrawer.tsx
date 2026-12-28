import React from 'react';
import { ExternalLink, Heart, Trash2, X } from 'lucide-react';
import type { Product, WishlistItem } from '../types';
import { formatPrice, getColorLabel } from '../products.js';

interface WishlistDrawerProps {
  isOpen: boolean;
  items: WishlistItem[];
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onClearAll: () => void;
  onInspectProduct: (product: Product, color: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  items,
  products,
  onClose,
  onRemove,
  onClearAll,
  onInspectProduct,
}) => {
  if (!isOpen) return null;

  const savedEntries = items
    .map((entry) => {
      const product = products.find((p) => p.id === entry.id);
      return product ? { entry, product } : null;
    })
    .filter(Boolean) as Array<{ entry: WishlistItem; product: Product }>;

  const totalEstimate = savedEntries.reduce((sum, item) => sum + item.product.price, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist drawer"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[420px] h-full bg-[#FFFFFF] dark:bg-[#181718] shadow-[-16px_0_48px_rgba(0,0,0,0.2)] flex flex-col border-l border-black/[0.06] dark:border-white/[0.08]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display font-bold text-[18px] text-[#070506] dark:text-[#F3F4F6]">
              Wishlist
            </h2>
            <span className="tabular-nums text-[13px] font-medium text-[#554541] dark:text-[#9B8986]">
              {savedEntries.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#E3E7EB]/65 dark:bg-[#232123] text-[#070506] dark:text-[#F3F4F6] hover:bg-[#E3E7EB] dark:hover:bg-[#2D2A2C] transition-colors cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {savedEntries.length === 0 ? (
            <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#E3E7EB]/70 dark:bg-[#232123] flex items-center justify-center">
                <Heart className="w-6 h-6 text-[#554541] dark:text-[#9B8986]" strokeWidth={1.6} />
              </div>
              <div className="space-y-1.5">
                <p className="font-display font-semibold text-[16px] text-[#070506] dark:text-[#F3F4F6]">
                  No saved pieces yet
                </p>
                <p className="text-[14px] text-[#554541] dark:text-[#9B8986] max-w-[240px]">
                  Tap the heart icon on any garment to keep it saved in your list.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-1 px-6 py-2.5 rounded-full bg-[#070506] dark:bg-[#F3F4F6] text-[#FFFFFF] dark:text-[#070506] text-[13px] font-semibold hover:bg-[#A96448] dark:hover:bg-[#A96448] dark:hover:text-white transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {savedEntries.map(({ entry, product }) => (
                <li
                  key={product.id}
                  className="p-3 rounded-[16px] bg-[#E3E7EB]/45 dark:bg-[#211F21] flex gap-3.5 items-stretch"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectProduct(product, entry.selectedColor);
                    }}
                    className="w-20 aspect-[3/4] rounded-[11px] overflow-hidden bg-[#DCE0E4] dark:bg-[#2C2A2C] shrink-0 cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        product.id === 'lw-espresso-boxy-hoodie' ? 'object-[center_14%]' : 'object-center'
                      }`}
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 py-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInspectProduct(product, entry.selectedColor);
                        }}
                        className="text-left min-w-0 cursor-pointer"
                      >
                        <p className="font-display font-semibold text-[14px] text-[#070506] dark:text-[#F3F4F6] truncate hover:text-[#A96448] transition-colors">
                          {product.title}
                        </p>
                        <p className="text-[12px] text-[#554541] dark:text-[#9B8986] mt-0.5">
                          {getColorLabel(entry.selectedColor)} · Size {entry.selectedSize}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.title}`}
                        className="p-1.5 rounded-full text-[#554541] dark:text-[#9B8986] hover:text-[#A96448] dark:hover:text-[#A96448] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums font-semibold text-[14px] text-[#070506] dark:text-[#F3F4F6]">
                        {formatPrice(product.price, product.currency)}
                      </span>
                      <a
                        href={product.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#A96448] hover:bg-[#93543B] text-white text-[12px] font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Buy Now</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {savedEntries.length > 0 && (
          <div className="px-6 py-5 border-t border-black/[0.06] dark:border-white/[0.07] space-y-3 bg-[#FFFFFF] dark:bg-[#181718]">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#554541] dark:text-[#9B8986]">Estimated total</span>
              <span className="tabular-nums font-display font-bold text-[16px] text-[#070506] dark:text-[#F3F4F6]">
                {formatPrice(totalEstimate, 'USD')}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={onClearAll}
                className="text-[12px] font-medium text-[#554541] dark:text-[#9B8986] hover:text-[#A96448] transition-colors cursor-pointer"
              >
                Clear wishlist
              </button>
              <span className="text-[12px] text-[#554541]/80 dark:text-[#9B8986]/80">
                Saved on this device
              </span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
