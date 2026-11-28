import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { PortfolioItem } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  items: PortfolioItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: 'next' | 'prev') => void;
  onInquireAboutItem: (item: PortfolioItem) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
  onInquireAboutItem,
}: LightboxModalProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  const activeItem =
    currentIndex >= 0 && currentIndex < items.length ? items[currentIndex] : null;

  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        // In RTL, ArrowLeft advances forward
        onNavigate('next');
      } else if (event.key === 'ArrowRight') {
        // In RTL, ArrowRight goes back
        onNavigate('prev');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, onClose, onNavigate]);

  if (!activeItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`نمایش بزرگ تصویر: ${activeItem.title}`}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col"
      onClick={onClose}
    >
      {/* Top Action Bar */}
      <div
        className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-neutral-800 bg-[#0B0B0B]/95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#CCCCCC]">
          <span className="font-semibold text-[#E5C76B]">
            {activeItem.category === 'elevator' ? 'بالابر و آسانسور' : 'دکوراسیون چوبی'}
          </span>
          <span aria-hidden="true" className="text-neutral-600">
            ·
          </span>
          <span className="text-neutral-400 truncate max-w-[180px] sm:max-w-none">
            {activeItem.subCategoryLabel}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-neutral-600">
            ·
          </span>
          <span dir="ltr" className="hidden sm:inline text-neutral-400 font-mono text-xs">
            {activeItem.code}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsZoomed((prev) => !prev)}
            aria-label={isZoomed ? 'بازگشت به نمای عادی' : 'بزرگ‌نمایی تصویر'}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-neutral-700 hover:border-[#D4AF37]/70 bg-[#171717] text-xs font-medium text-[#F5F5F5] transition-colors cursor-pointer"
          >
            {isZoomed ? (
              <>
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">نمای عادی</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">بزرگ‌نمایی</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن نمایش تصویر"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-700 hover:border-neutral-500 bg-[#171717] text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center p-4 sm:p-8 overflow-auto">
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('prev');
              }}
              aria-label="تصویر قبلی"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-neutral-700 bg-[#171717]/95 hover:border-[#D4AF37] text-[#F5F5F5] hover:text-[#E5C76B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('next');
              }}
              aria-label="تصویر بعدی"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-neutral-700 bg-[#171717]/95 hover:border-[#D4AF37] text-[#F5F5F5] hover:text-[#E5C76B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
          </>
        )}

        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center max-w-full max-h-full"
        >
          <SafeImage
            src={activeItem.src}
            alt={activeItem.title}
            loading="eager"
            width={1200}
            height={900}
            className={`rounded-xl border border-neutral-800 bg-black transition-transform duration-200 ${
              isZoomed
                ? 'max-h-none max-w-none w-auto h-auto scale-100 sm:scale-125 cursor-zoom-out'
                : 'max-h-[68vh] max-w-[90vw] object-contain'
            }`}
          />
        </div>
      </div>

      {/* Bottom Caption & Inquiry Handoff Bar */}
      <div
        className="px-4 sm:px-6 py-4 border-t border-neutral-800 bg-[#0B0B0B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#F5F5F5]">
              {activeItem.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onInquireAboutItem(activeItem)}
            className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>درخواست مشاوره برای پروژه مشابه</span>
          </button>
        </div>
      </div>
    </div>
  );
}
