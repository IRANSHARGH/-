import { ArrowLeft, Phone } from 'lucide-react';
import { PHONE_NUMBERS } from '../data/siteData';
import { buildContactUrl } from '../data/routes';
import { formatPhoneDisplay } from '../utils/persian';

interface ConsultationBannerProps {
  title?: string;
  description?: string;
  serviceParam?: 'elevator' | 'industrial' | 'accessibility' | 'wood' | 'assessment';
  onOpenPhoneModal?: () => void;
}

export function ConsultationBanner({
  title = 'نیاز به بازدید فنی و کارشناسی دارید؟',
  description = 'برای بازدید و کارشناسی با هزینه مناسب و مشاوره با ما تماس بگیرید.',
  serviceParam = 'assessment',
  onOpenPhoneModal,
}: ConsultationBannerProps) {
  const primaryPhone = PHONE_NUMBERS[0];

  return (
    <section className="py-12 lg:py-14 bg-[#171717] border-t border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] leading-snug">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a
            href={buildContactUrl({ service: serviceParam })}
            className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
          >
            <span>درخواست مشاوره و کارشناسی</span>
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          {onOpenPhoneModal ? (
            <button
              type="button"
              onClick={onOpenPhoneModal}
              className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-xl border border-neutral-700 hover:border-[#D4AF37]/70 bg-[#0B0B0B] text-sm font-semibold text-[#F5F5F5] hover:text-[#E5C76B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>شماره‌های تماس مستقیم</span>
            </button>
          ) : (
            primaryPhone && (
              <a
                href={`tel:${primaryPhone.tel}`}
                aria-label={`تماس با شماره ${primaryPhone.number}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F5] hover:text-[#E5C76B] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span dir="ltr" className="tabular-persian">
                  {formatPhoneDisplay(primaryPhone.number)}
                </span>
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
