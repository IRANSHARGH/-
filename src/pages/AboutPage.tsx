import { ArrowLeft, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { SITE_ROUTES } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  return (
    <PageLayout activePage="about">
      {({ openPhoneModal }) => (
        <>
          <PageHeader
            breadcrumbs={[{ label: 'درباره ما' }]}
            eyebrow={`معرفی ${BRAND_INFO.name}`}
            title="درباره گروه صنعتی ایران شرق"
          />

          {/* Brand Identity & Management Split */}
          <section className="py-12 lg:py-16 border-b border-neutral-800 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex justify-center">
                <div className="glass-logo-stage w-full max-w-xs sm:max-w-sm">
                  <div className="glass-logo-frame rounded-3xl p-4 sm:p-5">
                    <div className="relative z-10 rounded-2xl overflow-hidden bg-black/85 ring-1 ring-white/10">
                      <SafeImage
                        src={BRAND_INFO.logoSrc}
                        alt={`لوگوی ${BRAND_INFO.name}`}
                        loading="eager"
                        width={512}
                        height={512}
                        className="w-full aspect-square object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                    مدیریت و نظارت مستقیم فنی · {BRAND_INFO.manager}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                    پشتیبانی مستقیم از مرحله کارشناسی تا نصب و تحویل ایمن
                  </h2>
                  <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.95]">
                    {BRAND_INFO.name} با تمرکز بر دو حوزه کاربردی و تخصصی — ساخت و نصب انواع بالابرهای آسانسوری (مسکونی، صنعتی، تجاری، معلول‌بر و منازل فاقد آسانسور) و اجرای دکوراسیون داخلی چوبی و مصنوعات MDF — نیاز کارفرمایان ساختمانی، منازل، دفاتر اداری و فروشگاه‌ها را به‌صورت مستقیم و بدون واسطه پوشش می‌دهد.
                  </p>
                  <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.95]">
                    هدف اصلی مجموعه، ارائه راهکاری ایمن، بادوام و متناسب با ابعاد واقعی هر ساختمان است؛ به‌گونه‌ای که حتی در منازل قدیمی یا فضاهای محدود، امکان نصب بالابر استاندارد یا بازسازی دکوراسیون چوبی با هزینه مناسب فراهم شود.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <button
                    type="button"
                    onClick={openPhoneModal}
                    className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>تماس مستقیم</span>
                  </button>
                  <a
                    href={SITE_ROUTES.services.path}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors"
                  >
                    <span>بررسی حوزه‌های خدمات</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </PageLayout>
  );
}
