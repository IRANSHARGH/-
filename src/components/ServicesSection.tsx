import { ArrowLeft, Check } from 'lucide-react';
import { PROCESS_STEPS, SERVICE_PILLARS } from '../data/siteData';
import { SITE_ROUTES } from '../data/routes';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  showHeader?: boolean;
  showProcess?: boolean;
}

export function ServicesSection({
  showHeader = true,
  showProcess = true,
}: ServicesSectionProps) {
  return (
    <section className="py-12 lg:py-16 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {showHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                حوزه‌های تخصصی فعالیت
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                دو تخصص مستقل زیر یک سقف؛ از مهندسی بالابر تا ظرافت دکوراسیون چوبی
              </h2>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.85]">
                تمامی مراحل اندازه‌گیری، طراحی، ساخت و نصب به‌صورت مستقیم توسط تیم اجرایی گروه صنعتی ایران شرق انجام می‌شود تا کیفیت، ایمنی و قیمت مناسب هم‌زمان تضمین شود.
              </p>
            </div>
            <a
              href={SITE_ROUTES.services.path}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C76B] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
            >
              <span>صفحه جامع خدمات</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Two Service Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SERVICE_PILLARS.map((pillar, pillarIdx) => {
            const divisionHref =
              pillar.id === 'elevator'
                ? SITE_ROUTES.elevators.path
                : SITE_ROUTES['wood-decor'].path;
            const galleryHref =
              pillar.id === 'elevator'
                ? SITE_ROUTES['portfolio-elevators'].path
                : SITE_ROUTES['portfolio-wood'].path;
            const topAccent =
              pillar.id === 'elevator'
                ? 'border-t-[#263b50]'
                : 'border-t-[#755238]';

            return (
              <article
                key={pillar.id}
                className={`flex flex-col justify-between rounded-2xl border border-neutral-800 border-t-2 ${topAccent} bg-[#171717] overflow-hidden`}
              >
                <div>
                  {/* Media Showcase Header */}
                  <div className="grid grid-cols-3 gap-1 h-56 sm:h-64 bg-black border-b border-neutral-800 overflow-hidden">
                    <div className="col-span-2 h-full min-h-0 overflow-hidden bg-black">
                      <SafeImage
                        src={pillar.coverImage}
                        alt={pillar.title}
                        loading={pillarIdx === 0 ? 'eager' : 'lazy'}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="col-span-1 h-full min-h-0 grid grid-rows-2 gap-1">
                      {pillar.secondaryImages.map((imgSrc, idx) => (
                        <div
                          key={imgSrc}
                          className="h-full min-h-0 overflow-hidden bg-black"
                        >
                          <SafeImage
                            src={imgSrc}
                            alt={`${pillar.title} - نمای ${idx + 2}`}
                            loading="lazy"
                            width={400}
                            height={300}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] leading-snug">
                      <a
                        href={divisionHref}
                        className="hover:text-[#E5C76B] transition-colors"
                      >
                        {pillar.title}
                      </a>
                    </h3>

                    <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.85]">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {pillar.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#CCCCCC]"
                        >
                          <Check
                            className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Clean Action Footer: 1 Primary CTA + 1 Quiet Text Link */}
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={divisionHref}
                    className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
                  >
                    <span>جزئیات کامل خدمات</span>
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={galleryHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors whitespace-nowrap"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4-Step Execution Process */}
        {showProcess && (
          <div className="pt-8 border-t border-neutral-800 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                  روند اجرای پروژه
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                  از بازدید و کارشناسی تا تحویل نهایی
                </h3>
              </div>
              <a
                href={SITE_ROUTES.about.path}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5C76B] hover:text-[#D4AF37] transition-colors"
              >
                <span>آشنایی بیشتر با مجموعه و مدیریت</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="border-t border-neutral-800 pt-5 space-y-2"
                >
                  <span className="block text-base font-bold text-[#D4AF37] tabular-persian">
                    {item.step}
                  </span>
                  <h4 className="text-base font-bold text-[#F5F5F5]">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#CCCCCC]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
