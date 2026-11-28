import { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Expand,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, PHONE_NUMBERS, PORTFOLIO_ITEMS } from '../data/siteData';
import {
  SITE_ROUTES,
  buildCategoryGalleryUrl,
  buildContactUrl,
  buildProjectUrl,
} from '../data/routes';
import {
  getAdjacentProjects,
  getRelatedProjects,
  resolveProjectById,
} from '../utils/navigation';
import { formatPhoneDisplay } from '../utils/persian';
import { PageLayout } from '../components/PageLayout';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';

export function ProjectDetailPage() {
  const project = useMemo(() => {
    const id =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('id')
        : null;
    return resolveProjectById(id, PORTFOLIO_ITEMS);
  }, []);

  const adjacent = useMemo(
    () => getAdjacentProjects(project.id, PORTFOLIO_ITEMS),
    [project.id]
  );

  const related = useMemo(
    () => getRelatedProjects(project, 4, PORTFOLIO_ITEMS),
    [project]
  );

  const categoryGalleryPath =
    project.category === 'elevator'
      ? SITE_ROUTES['portfolio-elevators'].path
      : SITE_ROUTES['portfolio-wood'].path;
  const categoryLabel =
    project.category === 'elevator'
      ? 'بالابر و آسانسور'
      : 'دکوراسیون چوبی و MDF';
  const divisionPath =
    project.category === 'elevator'
      ? SITE_ROUTES.elevators.path
      : SITE_ROUTES['wood-decor'].path;

  // Keep page SEO metadata synchronized with the viewed project
  useEffect(() => {
    document.title = `${project.title} (${project.code}) | ${BRAND_INFO.name}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute(
        'content',
        `${project.title} — اجرای مستقیم توسط ${BRAND_INFO.name} با کارشناسی رایگان.`
      );
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        `${window.location.origin}${buildProjectUrl(project.id)}`
      );
    }
  }, [project]);

  const projectHighlights =
    project.category === 'elevator'
      ? [
          'طراحی و اندازه‌گیری دقیق متناسب با ابعاد واقعی ساختمان',
          'امکان اجرا با تابلو فرمان اینورتردار برای حرکت نرم و ایمن',
          'کارشناسی رایگان در محل و برآورد هزینه مستقیم بدون واسطه',
          'تست ایمنی کامل مکانیکی و برقی پیش از تحویل به کارفرما',
        ]
      : [
          'اجرای تمیز با زیرسازی استاندارد و اتصالات دقیق فارسی‌بری',
          'امکان انتخاب رنگ چوب، طرح روکش MDF و ترکیب نورپردازی مخفی',
          'مناسب منازل مسکونی، ویلاها، دفاتر اداری و فروشگاه‌ها',
          'بازدید و اندازه‌گیری رایگان در محل با برآورد هزینه شفاف',
        ];

  return (
    <PageLayout activePage="project">
      {({ openLightbox }) => (
        <>
          {/* Breadcrumb & Main Project Showcase */}
          <section className="border-b border-neutral-800 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-8">
              <Breadcrumb
                items={[
                  { label: 'نمونه‌کارها', href: SITE_ROUTES.portfolio.path },
                  { label: categoryLabel, href: categoryGalleryPath },
                  { label: project.title },
                ]}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Project Visual */}
                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl border border-neutral-800 bg-black overflow-hidden">
                    <div className="aspect-[4/3] sm:aspect-[16/11] w-full flex items-center justify-center bg-black">
                      <SafeImage
                        src={project.src}
                        alt={project.title}
                        loading="eager"
                        width={1200}
                        height={900}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => openLightbox([project], 0)}
                      aria-label={`نمایش تمام‌صفحه: ${project.title}`}
                      className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl bg-black/75 hover:bg-[#D4AF37] text-[#F5F5F5] hover:text-[#0B0B0B] border border-neutral-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Expand className="w-4 h-4" aria-hidden="true" />
                      <span>بزرگ‌نمایی تمام‌صفحه</span>
                    </button>
                  </div>
                </div>

                {/* Project Details & Inquiry Handoff */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                      <a
                        href={categoryGalleryPath}
                        className="text-[#D4AF37] hover:text-[#E5C76B] font-medium"
                      >
                        {categoryLabel}
                      </a>
                      <span aria-hidden="true" className="text-neutral-600">
                        ·
                      </span>
                      <a
                        href={buildCategoryGalleryUrl(
                          project.category,
                          project.subCategory
                        )}
                        className="text-[#CCCCCC] hover:text-[#F5F5F5]"
                      >
                        {project.subCategoryLabel}
                      </a>
                      <span aria-hidden="true" className="text-neutral-600">
                        ·
                      </span>
                      <span dir="ltr" className="font-mono text-neutral-400 text-xs">
                        {project.code}
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] leading-snug">
                      {project.title}
                    </h1>
                  </div>

                  {/* Clean Hairline Execution Checklist (No nested card box) */}
                  <div className="pt-5 border-t border-neutral-800 space-y-3">
                    <h2 className="text-sm font-bold text-[#F5F5F5]">
                      ویژگی‌های اجرایی این پروژه
                    </h2>
                    <ul className="space-y-2.5">
                      {projectHighlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CCCCCC] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Primary Action: Pre-filled Consultation Request */}
                  <div className="pt-2 space-y-3">
                    <a
                      href={buildContactUrl({ project: project.id })}
                      className="btn-gold-gradient w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl text-sm font-bold"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>درخواست مشاوره برای پروژه مشابه</span>
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={`tel:${PHONE_NUMBERS[0].tel}`}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] text-[#F5F5F5] text-xs sm:text-sm font-medium transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                        <span dir="ltr" className="tabular-persian">
                          {formatPhoneDisplay(PHONE_NUMBERS[0].number)}
                        </span>
                      </a>

                      <a
                        href={divisionPath}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] text-[#CCCCCC] hover:text-[#F5F5F5] text-xs sm:text-sm font-medium transition-colors"
                      >
                        <span>خدمات {categoryLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Previous / Next Project Navigation */}
              <div className="pt-6 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={buildProjectUrl(adjacent.prev.id)}
                  className="p-4 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] flex items-center gap-3 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-xs text-neutral-400">پروژه قبلی</span>
                    <span className="block text-sm font-bold text-[#F5F5F5] truncate">
                      {adjacent.prev.title}
                    </span>
                  </div>
                </a>

                <a
                  href={buildProjectUrl(adjacent.next.id)}
                  className="p-4 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] flex items-center justify-end gap-3 text-left transition-colors"
                >
                  <div className="min-w-0">
                    <span className="block text-xs text-neutral-400">پروژه بعدی</span>
                    <span className="block text-sm font-bold text-[#F5F5F5] truncate">
                      {adjacent.next.title}
                    </span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* Related Projects */}
          <section className="py-12 lg:py-16 bg-[#171717]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
                    پروژه‌های مرتبط
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                    نمونه‌کارهای مشابه در بخش {categoryLabel}
                  </h2>
                </div>
                <a
                  href={categoryGalleryPath}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5C76B] hover:text-[#D4AF37] transition-colors"
                >
                  <span>بازگشت به گالری {categoryLabel}</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((item) => (
                  <a
                    key={item.id}
                    href={buildProjectUrl(item.id)}
                    aria-label={item.title}
                    className="group rounded-2xl border border-neutral-800 bg-[#0B0B0B] hover:border-neutral-700 overflow-hidden transition-colors"
                  >
                    <div className="aspect-[4/3] bg-black overflow-hidden">
                      <SafeImage
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        width={800}
                        height={600}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </PageLayout>
  );
}
