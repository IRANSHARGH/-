import { ArrowLeft, PhoneCall } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { SITE_ROUTES, buildContactUrl } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { SafeImage } from '../components/SafeImage';

const ACTIVITY_AREAS = [
  {
    id: 'elevators',
    title: 'بالابر و آسانسور',
    summary: 'ساخت بالابرهای مسکونی، صنعتی، معلول‌بر و منازل فاقد آسانسور.',
    images: [
      {
        src: '/assets/aistudio/AISelect_20261128_171349_ChatGPT_e2437280.jpg',
        alt: 'بالابر شیشه‌ای مسکونی مدرن با نورپردازی طلایی',
      },
      {
        src: '/assets/aistudio/AISelect_20261128_171542_ChatGPT_eb6bc598.jpg',
        alt: 'تابلو برق و سیستم کنترل تخصصی بالابر و آسانسور',
      },
    ],
    href: SITE_ROUTES.elevators.path,
    topBorderClass: 'border-t-[#263b50]',
  },
  {
    id: 'wood-decor',
    title: 'دکوراسیون چوبی و MDF',
    summary: 'اجرای سقف چوبی با نور مخفی، دیوارپوش، کابینت و کمد ریلی.',
    images: [
      {
        src: '/assets/aistudio/AISelect_20261128_171134_ChatGPT_e9952755.jpg',
        alt: 'کمد دیواری و کلوزت چوبی MDF با نورپردازی مخفی',
      },
      {
        src: '/assets/aistudio/AISelect_20261128_171155_ChatGPT_367a3244.jpg',
        alt: 'کابینت مدرن آشپزخانه و دکوراسیون چوبی MDF',
      },
    ],
    href: SITE_ROUTES['wood-decor'].path,
    topBorderClass: 'border-t-[#755238]',
  },
] as const;

export function HomePage() {
  return (
    <PageLayout activePage="overview">
      {() => (
        <div className="bg-[#0B0B0B]">
          {/* Section 1: Concise Hero */}
          <section className="border-b border-neutral-800/80 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
              <div className="max-w-3xl space-y-6 text-right">
                <div className="space-y-3.5">
                  <p className="text-xs sm:text-sm font-medium text-[#E5C76B]">
                    {BRAND_INFO.name} · مدیریت {BRAND_INFO.manager}
                  </p>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.3] text-[#F5F5F5] text-balance">
                    ساخت بالابر و دکوراسیون چوبی MDF
                  </h1>

                  <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                    طراحی، ساخت و اجرای مستقیم با کیفیت استاندارد و کارشناسی با هزینه مناسب.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <a
                    href={buildContactUrl({ service: 'assessment' })}
                    className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl text-sm sm:text-base font-bold whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>درخواست مشاوره</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Two Clean Activity Area Cards (1 CTA Each) */}
          <section className="py-16 lg:py-24 bg-[#171717]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {ACTIVITY_AREAS.map((area) => (
                  <article
                    key={area.id}
                    className={`group rounded-2xl border border-neutral-800 border-t-2 ${area.topBorderClass} bg-[#0B0B0B] overflow-hidden flex flex-col justify-between`}
                  >
                    <div>
                      <div className="grid grid-cols-2 gap-1 h-56 sm:h-64 w-full overflow-hidden bg-black border-b border-neutral-800/80">
                        {area.images.map((img) => (
                          <div key={img.src} className="h-full min-h-0 overflow-hidden bg-black">
                            <SafeImage
                              src={img.src}
                              alt={img.alt}
                              loading="eager"
                              width={600}
                              height={450}
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="p-6 sm:p-7 space-y-2.5">
                        <h3 className="text-xl font-bold text-[#F5F5F5]">
                          {area.title}
                        </h3>
                        <p className="text-sm text-[#CCCCCC] leading-relaxed">
                          {area.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1">
                      <a
                        href={area.href}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-[#D4AF37]/50 hover:border-[#D4AF37] bg-[#171717] hover:bg-[#D4AF37] text-[#E5C76B] hover:text-[#0B0B0B] text-sm font-bold transition-colors whitespace-nowrap"
                      >
                        <span>مشاهده جزئیات و نمونه‌کارها</span>
                        <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </PageLayout>
  );
}
