import { useEffect, useState } from 'react';
import { Check, Copy, Phone, X } from 'lucide-react';
import { BRAND_INFO, PHONE_NUMBERS } from '../data/siteData';
import { SITE_ROUTES } from '../data/routes';
import { formatPhoneDisplay } from '../utils/persian';

interface PhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PhoneModal({ isOpen, onClose }: PhoneModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (number: string, id: string) => {
    try {
      await navigator.clipboard.writeText(number);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = number;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-modal-title"
      className="fixed inset-0 z-50 bg-[#0B0B0B]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-neutral-800 bg-[#171717] p-6 sm:p-7 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-800 pb-4">
          <div className="space-y-1">
            <h2
              id="phone-modal-title"
              className="text-lg sm:text-xl font-bold text-[#F5F5F5]"
            >
              تماس مستقیم با مجموعه
            </h2>
            <p className="text-sm text-[#E5C76B] font-medium">
              {BRAND_INFO.manager} · {BRAND_INFO.name}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره تماس"
            className="w-9 h-9 rounded-lg border border-neutral-700 hover:border-[#D4AF37] bg-[#0B0B0B] text-[#CCCCCC] hover:text-[#F5F5F5] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-neutral-800">
          {PHONE_NUMBERS.map((phone) => {
            const isCopied = copiedId === phone.id;
            return (
              <div
                key={phone.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <span className="block text-xs text-neutral-400">
                    {phone.label}
                  </span>
                  <a
                    href={`tel:${phone.tel}`}
                    dir="ltr"
                    className="inline-block text-lg font-bold text-[#F5F5F5] hover:text-[#E5C76B] transition-colors tabular-persian tracking-wide"
                  >
                    {formatPhoneDisplay(phone.number)}
                  </a>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(phone.number, phone.id)}
                    aria-label={`کپی ${phone.label}`}
                    className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-700 hover:border-[#D4AF37]/60 bg-[#0B0B0B] text-xs text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E5C76B]" aria-hidden="true" />
                        <span className="text-[#E5C76B]">کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>کپی</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`tel:${phone.tel}`}
                    aria-label={`تماس مستقیم با ${phone.label}`}
                    className="btn-gold-gradient inline-flex items-center justify-center w-9 h-9 rounded-lg"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-neutral-800">
          <a
            href={SITE_ROUTES.contact.path}
            className="text-xs sm:text-sm font-medium text-[#D4AF37] hover:text-[#E5C76B] transition-colors"
          >
            صفحه تماس و فرم کارشناسی رایگان
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-4 py-1.5 rounded-lg border border-neutral-700 hover:border-neutral-500 text-xs sm:text-sm font-medium text-[#CCCCCC] transition-colors cursor-pointer"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}
