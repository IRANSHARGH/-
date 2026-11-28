import { ArrowLeft, Check } from 'lucide-react';
import { WOOD_SPACES, WOOD_SUBTYPES } from '../data/pagesData';
import { SITE_ROUTES, buildCategoryGalleryUrl } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { ConsultationBanner } from '../components/ConsultationBanner';
import { SafeImage } from '../components/SafeImage';

export function WoodDecorPage() {
  return (
    <PageLayout activePage="wood-decor">
      {({ openPhoneModal }) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: 'خدمات ما', href: SITE_ROUTES.services.path },
              { label: 'دکوراسیون چوبی و MDF' },
            ]}
            eyebrow="واحد تخصصی دکوراسیون چوبی و MDF"
            title="طراحی و اجرای دکوراسیون داخلی چوبی و مصنوعات MDF"
            description="اجرای سقف‌های کاذب چوبی با نورپردازی مخفی، تیرهای دکوراتیو، دیوارپوش، سقف تراس و ساخت سفارشی کابینت و کمدهای ریلی MDF برای منازل، ساختمان‌های اداری و فروشگاه‌ها."
            actions={
              <a
                href={SITE_ROUTES['portfolio-wood'].path}
                className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
              >
                <span>مشاهده نمونه‌کارهای چوبی</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            }
          />

          {/* Two Wood & MDF Specialties */}
          <section className="py-12 lg:py-16 border-b border-neutral-800 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                  تخصص‌های بخش چوب و MDF
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                  گرمای چوب طبیعی همراه با دقت برش و یراق‌آلات مدرن
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {WOOD_SUBTYPES.map((sub, idx) => (
                  <article
                    key={sub.id}
                    className="rounded-2xl border border-neutral-800 bg-[#171717] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-60 sm:h-72 bg-black overflow-hidden border-b border-neutral-800">
                        <SafeImage
                          src={sub.sampleImage}
                          alt={sub.title}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          width={800}
                          height={600}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-6 sm:p-8 space-y-3.5">
                        <h3 className="text-xl font-bold text-[#F5F5F5] leading-snug">
                          {sub.title}
                        </h3>
                          <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.85]">
                            {sub.summary}
                          </p>
                          <ul className="space-y-2 pt-1">
                            {sub.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-sm text-[#CCCCCC]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="px-6 sm:px-8 pb-7 pt-1">
                        <a
                          href={buildCategoryGalleryUrl('wood', sub.id)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C76B] hover:text-[#D4AF37] transition-colors"
                        >
                          <span>مشاهده نمونه‌کارهای این زیرشاخه</span>
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Application Spaces — Clean 4-Column Hairline Strip */}
          <section className="py-12 lg:py-16 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                  کاربری‌های اجرایی
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                  دکوراسیون داخلی چوبی برای فضاهای مسکونی، اداری و فروشگاهی
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {WOOD_SPACES.map((space) => (
                  <div
                    key={space.title}
                    className="border-t border-neutral-800 pt-5 space-y-2"
                  >
                    <h3 className="text-base font-bold text-[#F5F5F5]">
                      {space.title}
                    </h3>
                    <p className="text-sm text-[#CCCCCC] leading-relaxed">
                      {space.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ConsultationBanner
            title="برای بازسازی سقف چوبی، دیوارپوش یا ساخت کمد MDF مشاوره می‌خواهید؟"
            serviceParam="wood"
            onOpenPhoneModal={openPhoneModal}
          />
        </>
      )}
    </PageLayout>
  );
}
