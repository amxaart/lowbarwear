import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenSizeGuide: () => void;
  onOpenShipping: () => void;
  onScrollTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSizeGuide,
  onOpenShipping,
  onScrollTop,
}) => {
  return (
    <footer className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
      <div className="bg-[#FFFFFF] dark:bg-[#181718] rounded-[24px] p-7 sm:p-10 shadow-[0_4px_24px_rgba(7,5,6,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-colors duration-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-black/[0.06] dark:border-white/[0.07]">
          {/* Brand Column */}
          <div className="space-y-2.5 max-w-sm">
            <button
              type="button"
              onClick={onScrollTop}
              className="font-display font-extrabold text-[22px] tracking-[-0.035em] text-[#070506] dark:text-[#F3F4F6] cursor-pointer hover:text-[#A96448] transition-colors"
            >
              Lowbarwear
            </button>
            <p className="text-[14px] leading-relaxed text-[#554541] dark:text-[#9B8986]">
              Quiet daily uniforms built from heavyweight fabrics and restrained silhouettes.
            </p>
          </div>

          {/* Info & Social Links */}
          <div className="flex flex-wrap gap-x-10 gap-y-6 text-[14px]">
            <div className="space-y-2.5">
              <p className="text-[12px] font-medium text-[#554541]/80 dark:text-[#9B8986]/80">
                Information
              </p>
              <div className="flex flex-col items-start gap-2">
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="font-medium text-[#070506] dark:text-[#F3F4F6] hover:text-[#A96448] dark:hover:text-[#A96448] transition-colors cursor-pointer"
                >
                  Size Guide
                </button>
                <button
                  type="button"
                  onClick={onOpenShipping}
                  className="font-medium text-[#070506] dark:text-[#F3F4F6] hover:text-[#A96448] dark:hover:text-[#A96448] transition-colors cursor-pointer"
                >
                  Shipping & Returns
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[12px] font-medium text-[#554541]/80 dark:text-[#9B8986]/80">
                Social
              </p>
              <div className="flex flex-col items-start gap-2">
                {[
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'TikTok', href: 'https://tiktok.com' },
                  { label: 'X', href: 'https://x.com' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#070506] dark:text-[#F3F4F6] hover:text-[#A96448] dark:hover:text-[#A96448] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#554541] dark:text-[#9B8986]">
          <p>© {new Date().getFullYear()} Lowbarwear. All rights reserved.</p>
          <p>Checkout securely processed via Printify Pop-Up.</p>
        </div>
      </div>
    </footer>
  );
};
