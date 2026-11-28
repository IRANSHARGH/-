import { ArrowLeft, Phone } from 'lucide-react';
import { BRAND_INFO, PHONE_NUMBERS } from '../data/siteData';
import { SITE_ROUTES, buildContactUrl } from '../data/routes';
import { formatPhoneDisplay } from '../utils/persian';
import { SafeImage } from './SafeImage';

const ESSENTIAL_FOOTER_LINKS = [
  { label: 'صفحه اصلی', href: SITE_ROUTES.home.path },
  { label: 'خدمات', href: SITE_ROUTES.services.path },
  { label: 'نمونه‌کارها', href: SITE_ROUTES.portfolio.path },
  { label: 'درباره ما', href: SITE_ROUTES.about.path },
  { label: 'تماس با ما', href: SITE_ROUTES.contact.path },
] as const;

interface FooterProps {
  hideContactHub?: boolean;
}

export function Footer({ hideContactHub = false }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0B] border-t border-neutral-800/80">
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          hideContactHub ? 'py-6 lg:py-8' : 'py-12 lg:py-14 space-y-10'
        }`}
      >
        {!hideContactHub && (
          /* Unified Contact & Free Assessment Hub (Single Reference) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <a
                href={SITE_ROUTES.home.path}
                className="inline-flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#D4AF37]/40 bg-black shrink-0">
                  <SafeImage
                    src={BRAND_INFO.logoSrc}
                    alt={`لوگو ${BRAND_INFO.name}`}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover object-top scale-125"
                  />
                </div>
                <span className="text-base font-bold text-[#F5F5F5] group-hover:text-[#E5C76B] transition-colors">
                  {BRAND_INFO.name}
                </span>
              </a>

              <p className="text-sm text-[#CCCCCC] leading-relaxed max-w-md">
                برای هماهنگی بازدید و کارشناسی رایگان با مدیریت ({BRAND_INFO.manager}) تماس بگیرید یا درخواست خود را ثبت کنید.
              </p>

              <div className="pt-1">
                <a
                  href={buildContactUrl({ service: 'assessment' })}
                  className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
                >
                  <span>درخواست کارشناسی رایگان</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <h3 className="text-xs font-semibold text-[#D4AF37]">
                شماره‌های تماس مستقیم · {BRAND_INFO.manager}
              </h3>
              <div className="divide-y divide-neutral-800/80 border-y border-neutral-800/80">
                {PHONE_NUMBERS.map((phone) => (
                  <a
                    key={phone.id}
                    href={`tel:${phone.tel}`}
                    className="flex items-center justify-between gap-3 py-3 text-sm text-[#CCCCCC] hover:text-[#E5C76B] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-400">
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <span>{phone.label}</span>
                    </span>
                    <span
                      dir="ltr"
                      className="font-bold text-[#F5F5F5] tabular-persian tracking-wide"
                    >
                      {formatPhoneDisplay(phone.number)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Essential Navigation & Quiet Copyright Bar */}
        <div
          className={`${
            hideContactHub ? '' : 'pt-6 border-t border-neutral-800/70 '
          }flex flex-col md:flex-row items-center justify-between gap-4`}
        >
          <nav
            aria-label="لینک‌های ضروری"
            className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-[#CCCCCC]"
          >
            {ESSENTIAL_FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#E5C76B] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-neutral-500 text-center md:text-left">
            © ۱۴۰۵ {BRAND_INFO.name} — تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
