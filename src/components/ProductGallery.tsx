import React, { useEffect, useState } from 'react';
import { Product } from '../data/products';

interface ProductGalleryProps {
  product: Product;
}

interface GallerySlide {
  id: string;
  label: string;
  viewClass: string;
  overlayType: 'studio' | 'detail' | 'blueprint';
}

const SLIDES: GallerySlide[] = [
  { id: 'studio', label: 'Studio View', viewClass: 'scale-100', overlayType: 'studio' },
  { id: 'detail', label: 'Close-Up', viewClass: 'scale-[1.32] brightness-110 contrast-105', overlayType: 'detail' },
  { id: 'blueprint', label: 'Dimensions', viewClass: 'scale-[0.94] saturate-0 brightness-125 opacity-75', overlayType: 'blueprint' },
];

export const ProductGallery: React.FC<ProductGalleryProps> = ({ product }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product.id]);

  const active = SLIDES[activeIndex];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700/45 bg-[#080E1A]">
        <img
          src={product.image}
          alt={`${product.imageAlt} — ${active.label}`}
          className={`w-full h-full object-cover transition-transform duration-300 ease-out ${active.viewClass}`}
        />

        {active.overlayType === 'blueprint' && (
          <div className="absolute inset-0 bg-[#071326]/60 bg-grid-subtle flex flex-col justify-between p-5 pointer-events-none">
            <div className="flex items-center justify-between text-xs font-medium text-cyan-200 tabular-nums">
              <span>{product.finish}</span>
              <span>{product.weight}</span>
            </div>
            <div className="flex items-center justify-between border-t border-cyan-400/35 pt-3 text-xs font-medium text-cyan-100 tabular-nums">
              <span>{product.dimensions}</span>
              <span>Warranty: {product.warranty}</span>
            </div>
          </div>
        )}
      </div>

      <div
        className="grid grid-cols-3 gap-3"
        role="tablist"
        aria-label={`${product.name} image gallery`}
      >
        {SLIDES.map((slide, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`group relative rounded-xl overflow-hidden border transition-all cursor-pointer text-left ${
                isSelected
                  ? 'border-blue-500 dark:border-cyan-400 ring-2 ring-blue-500/20 dark:ring-cyan-400/25'
                  : 'border-slate-200 dark:border-slate-700/50 hover:border-slate-400 dark:hover:border-slate-500'
              }`}
            >
              <div className="aspect-[4/3] bg-[#080E1A] overflow-hidden">
                <img
                  src={product.image}
                  alt=""
                  aria-hidden="true"
                  className={`w-full h-full object-cover ${
                    slide.overlayType === 'detail'
                      ? 'scale-125'
                      : slide.overlayType === 'blueprint'
                        ? 'saturate-0 opacity-65'
                        : ''
                  }`}
                />
              </div>
              <div className="px-2.5 py-1.5 text-[11px] font-medium bg-white dark:bg-[#0D1424] text-slate-700 dark:text-slate-300 truncate">
                {slide.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
