import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ModalWrapperProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({ title, subtitle, onClose, children }) => (
  <div
    className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-[640px] max-h-[88vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#181718] rounded-[24px] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.3)] border border-black/[0.06] dark:border-white/[0.08]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.06] dark:border-white/[0.07]">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-[22px] tracking-[-0.02em] text-[#070506] dark:text-[#F3F4F6]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[13px] text-[#554541] dark:text-[#9B8986]">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-[#E3E7EB]/65 dark:bg-[#232123] text-[#070506] dark:text-[#F3F4F6] hover:bg-[#E3E7EB] dark:hover:bg-[#2D2A2C] transition-colors cursor-pointer"
        >
          <X className="w-[18px] h-[18px]" strokeWidth={1.8} />
        </button>
      </div>
      <div className="pt-5">{children}</div>
    </div>
  </div>
);

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MEASUREMENTS = {
  cm: {
    Tees: [
      { size: 'S', chest: '54', length: '69', shoulder: '50' },
      { size: 'M', chest: '57', length: '72', shoulder: '52' },
      { size: 'L', chest: '60', length: '75', shoulder: '54' },
      { size: 'XL', chest: '63', length: '78', shoulder: '56' },
    ],
    Hoodies: [
      { size: 'S', chest: '59', length: '66', shoulder: '56' },
      { size: 'M', chest: '62', length: '69', shoulder: '58' },
      { size: 'L', chest: '65', length: '72', shoulder: '60' },
      { size: 'XL', chest: '68', length: '74', shoulder: '62' },
    ],
    Jackets: [
      { size: 'S', chest: '56', length: '64', shoulder: '48' },
      { size: 'M', chest: '59', length: '66', shoulder: '50' },
      { size: 'L', chest: '62', length: '68', shoulder: '52' },
      { size: 'XL', chest: '65', length: '70', shoulder: '54' },
    ],
  },
  in: {
    Tees: [
      { size: 'S', chest: '21.3', length: '27.2', shoulder: '19.7' },
      { size: 'M', chest: '22.4', length: '28.3', shoulder: '20.5' },
      { size: 'L', chest: '23.6', length: '29.5', shoulder: '21.3' },
      { size: 'XL', chest: '24.8', length: '30.7', shoulder: '22.0' },
    ],
    Hoodies: [
      { size: 'S', chest: '23.2', length: '26.0', shoulder: '22.0' },
      { size: 'M', chest: '24.4', length: '27.2', shoulder: '22.8' },
      { size: 'L', chest: '25.6', length: '28.3', shoulder: '23.6' },
      { size: 'XL', chest: '26.8', length: '29.1', shoulder: '24.4' },
    ],
    Jackets: [
      { size: 'S', chest: '22.0', length: '25.2', shoulder: '18.9' },
      { size: 'M', chest: '23.2', length: '26.0', shoulder: '19.7' },
      { size: 'L', chest: '24.4', length: '26.8', shoulder: '20.5' },
      { size: 'XL', chest: '25.6', length: '27.6', shoulder: '21.3' },
    ],
  },
} as const;

type GarmentKey = 'Tees' | 'Hoodies' | 'Jackets';

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const [garment, setGarment] = useState<GarmentKey>('Tees');

  if (!isOpen) return null;

  const rows = MEASUREMENTS[unit][garment];

  return (
    <ModalWrapper
      title="Size Guide"
      subtitle="Flat garment measurements laid across a level surface."
      onClose={onClose}
    >
      <div className="space-y-5">
        {/* Garment + Unit toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-full bg-[#E3E7EB]/70 dark:bg-[#232123]">
            {(['Tees', 'Hoodies', 'Jackets'] as GarmentKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setGarment(key)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  garment === key
                    ? 'bg-[#FFFFFF] dark:bg-[#181718] text-[#070506] dark:text-[#F3F4F6] shadow-sm'
                    : 'text-[#554541] dark:text-[#9B8986] hover:text-[#070506] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-full bg-[#E3E7EB]/70 dark:bg-[#232123]">
            {(['in', 'cm'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold uppercase transition-colors cursor-pointer ${
                  unit === u
                    ? 'bg-[#070506] dark:bg-[#F3F4F6] text-[#FFFFFF] dark:text-[#070506]'
                    : 'text-[#554541] dark:text-[#9B8986]'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-[16px] border border-black/[0.06] dark:border-white/[0.08]">
          <table className="w-full text-left border-collapse text-[14px]">
            <thead>
              <tr className="bg-[#E3E7EB]/50 dark:bg-[#211F21] text-[12px] font-medium text-[#554541] dark:text-[#9B8986]">
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Half Chest ({unit})</th>
                <th className="py-3 px-4">Body Length ({unit})</th>
                <th className="py-3 px-4">Shoulder ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06] tabular-nums">
              {rows.map((row) => (
                <tr key={row.size} className="text-[#070506] dark:text-[#F3F4F6]">
                  <td className="py-3 px-4 font-semibold">{row.size}</td>
                  <td className="py-3 px-4">{row.chest}</td>
                  <td className="py-3 px-4">{row.length}</td>
                  <td className="py-3 px-4">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[13px] leading-relaxed text-[#554541] dark:text-[#9B8986]">
          Lowbarwear garments are cut with a relaxed boxy silhouette. Choose your standard size for the intended drape, or size down one step for a closer tailored fit. Allow ±1.5 cm variance due to enzyme garment washing.
        </p>
      </div>
    </ModalWrapper>
  );
};

interface ShippingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShippingModal: React.FC<ShippingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <ModalWrapper
      title="Shipping & Returns"
      subtitle="Fulfilled to order through our Printify production partners."
      onClose={onClose}
    >
      <div className="space-y-6 text-[14px] leading-[1.65] text-[#554541] dark:text-[#9B8986]">
        <div className="space-y-1.5">
          <h3 className="font-display font-semibold text-[15px] text-[#070506] dark:text-[#F3F4F6]">
            Production Window
          </h3>
          <p>
            Every item is produced on demand to reduce textile waste. Orders enter production within 24 hours and typically ship within 2–5 business days.
          </p>
        </div>

        <div className="space-y-2 pt-4 border-t border-black/[0.06] dark:border-white/[0.07]">
          <h3 className="font-display font-semibold text-[15px] text-[#070506] dark:text-[#F3F4F6]">
            Estimated Transit Times
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-[14px] bg-[#E3E7EB]/45 dark:bg-[#211F21]">
              <p className="font-medium text-[#070506] dark:text-[#F3F4F6]">United States & Canada</p>
              <p className="tabular-nums text-[13px] mt-0.5">3–7 business days</p>
            </div>
            <div className="p-3.5 rounded-[14px] bg-[#E3E7EB]/45 dark:bg-[#211F21]">
              <p className="font-medium text-[#070506] dark:text-[#F3F4F6]">United Kingdom & Europe</p>
              <p className="tabular-nums text-[13px] mt-0.5">4–9 business days</p>
            </div>
            <div className="p-3.5 rounded-[14px] bg-[#E3E7EB]/45 dark:bg-[#211F21] sm:col-span-2">
              <p className="font-medium text-[#070506] dark:text-[#F3F4F6]">International</p>
              <p className="tabular-nums text-[13px] mt-0.5">8–16 business days with full tracking provided at dispatch.</p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-4 border-t border-black/[0.06] dark:border-white/[0.07]">
          <h3 className="font-display font-semibold text-[15px] text-[#070506] dark:text-[#F3F4F6]">
            Returns & Damaged Goods
          </h3>
          <p>
            Because each piece is made to order, we cannot accept size-change returns once printed. Please consult the Size Guide before checkout. If your order arrives misprinted, damaged, or defective, notify support within 30 days of delivery with a photo for a free replacement or full refund.
          </p>
        </div>
      </div>
    </ModalWrapper>
  );
};
