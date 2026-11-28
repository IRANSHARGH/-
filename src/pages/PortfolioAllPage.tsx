import { useMemo, useState } from 'react';
import { ArrowLeft, Expand, Search, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  SUB_CATEGORY_LABELS,
  type SubCategory,
} from '../data/siteData';
import {
  SITE_ROUTES,
  buildCategoryGalleryUrl,
  buildContactUrl,
  buildProjectUrl,
} from '../data/routes';
import { filterPortfolioItems } from '../utils/portfolioLogic';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const ELEVATOR_PREVIEW = [
  '/assets/aistudio/work18_c2c6a4d8.JPG',
  '/assets/aistudio/work20_75c293a2.jpg',
  '/assets/aistudio/work38_36035286.jpg',
];

const WOOD_PREVIEW = [
  '/assets/aistudio/wood6_56ed0aae.JPG',
  '/assets/aistudio/wood1_07b24865.JPG',
  '/assets/aistudio/wood7_72b1333a.JPG',
];

const ELEVATOR_SUBS: Exclude<SubCategory, 'all'>[] = [
  'residential-panoramic',
  'industrial-cargo',
  'accessibility-stair',
  'control-mechanics',
];

const WOOD_SUBS: Exclude<SubCategory, 'all'>[] = [
  'ceiling-lighting',
  'cabinet-mdf',
];

export function PortfolioAllPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
    if (searchQuery.trim().length === 0) return [];
    return filterPortfolioItems(PORTFOLIO_ITEMS, {
      category: 'all',
      subCategory: 'all',
      query: searchQuery,
    });
  }, [searchQuery]);

  return (
    <PageLayout activePage="portfolio">
      {({ openLightbox }) => (
        <>
          <PageHeader
            breadcrumbs={[{ label: 'نمونه‌کارها' }]}
            eyebrow="پروژه‌های انجام‌شده توسط گروه صنعتی ایران شرق"
            title="نمونه‌کارهای ما"
            description="پروژه‌های اجراشده در دو گالری کاملاً مجزا دسته‌بندی شده‌اند. دسته‌بندی مورد نظر را انتخاب کنید یا در میان پروژه‌ها جست‌وجو کنید."
            actions={
              <a
                href={buildContactUrl({ service: 'assessment' })}
                className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
              >
                <span>درخواست پروژه مشابه</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            }
          />

          <section className="py-12 lg:py-16 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              {/* Two Signature Category Portals on Unified Surfaces with Subtle Top Accents */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Category 1: Elevators (#263b50 steel-blue accent) */}
                <article className="rounded-2xl border border-neutral-800 border-t-2 border-t-[#263b50] bg-[#171717] overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="grid grid-cols-3 gap-1 h-56 sm:h-64 bg-black border-b border-neutral-800 overflow-hidden">
                      <div className="col-span-2 h-full min-h-0 overflow-hidden">
                        <SafeImage
                          src={ELEVATOR_PREVIEW[0]}
                          alt="نمونه‌کارهای بالابر و آسانسور"
                          loading="eager"
                          width={800}
                          height={600}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="col-span-1 h-full min-h-0 grid grid-rows-2 gap-1">
                        {ELEVATOR_PREVIEW.slice(1).map((src, idx) => (
                          <div key={src} className="h-full min-h-0 overflow-hidden">
                            <SafeImage
                              src={src}
                              alt={`نمونه بالابر ${idx + 2}`}
                              loading="lazy"
                              width={400}
                              height={300}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 space-y-4">
                      <p className="text-xs font-medium text-[#E5C76B]">
                        بالابر و آسانسور
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                        نمونه‌کارهای بالابر و آسانسور
                      </h2>
                      <p className="text-sm text-[#CCCCCC] leading-[1.85]">
                        مجموعه کامل تصاویر واقعی از بالابرهای مسکونی، منازل فاقد آسانسور، بالابرهای صنعتی و هیدرولیک، معلول‌بر پله‌پیما و تابلو برق‌های اینورتردار.
                      </p>

                      {/* Clean Inline Sub-Category Deep Links */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-neutral-800">
                        {ELEVATOR_SUBS.map((sub) => (
                          <a
                            key={sub}
                            href={buildCategoryGalleryUrl('elevator', sub)}
                            className="text-xs text-[#CCCCCC] hover:text-[#E5C76B] transition-colors"
                          >
                            {SUB_CATEGORY_LABELS[sub]}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-7 pt-1">
                    <a
                      href={SITE_ROUTES['portfolio-elevators'].path}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#263b50] hover:bg-[#314c68] text-[#F5F5F5] text-sm sm:text-base font-bold transition-colors"
                    >
                      <span>ورود به گالری بالابرها</span>
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>

                {/* Category 2: Wood Decoration (#755238 walnut accent) */}
                <article className="rounded-2xl border border-neutral-800 border-t-2 border-t-[#755238] bg-[#171717] overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="grid grid-cols-3 gap-1 h-56 sm:h-64 bg-black border-b border-neutral-800 overflow-hidden">
                      <div className="col-span-2 h-full min-h-0 overflow-hidden">
                        <SafeImage
                          src={WOOD_PREVIEW[0]}
                          alt="نمونه‌کارهای دکوراسیون چوبی و MDF"
                          loading="lazy"
                          width={800}
                          height={600}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="col-span-1 h-full min-h-0 grid grid-rows-2 gap-1">
                        {WOOD_PREVIEW.slice(1).map((src, idx) => (
                          <div key={src} className="h-full min-h-0 overflow-hidden">
                            <SafeImage
                              src={src}
                              alt={`نمونه دکوراسیون چوبی ${idx + 2}`}
                              loading="lazy"
                              width={400}
                              height={300}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 space-y-4">
                      <p className="text-xs font-medium text-[#E5C76B]">
                        دکوراسیون چوبی و MDF
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                        نمونه‌کارهای دکوراسیون چوبی و MDF
                      </h2>
                      <p className="text-sm text-[#CCCCCC] leading-[1.85]">
                        مجموعه کامل تصاویر واقعی از سقف‌های چوبی و تیرهای دکوراتیو با نورپردازی مخفی، دیوارپوش، سقف تراس و کابینت و کمدهای ریلی MDF سفارشی.
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-neutral-800">
                        {WOOD_SUBS.map((sub) => (
                          <a
                            key={sub}
                            href={buildCategoryGalleryUrl('wood', sub)}
                            className="text-xs text-[#CCCCCC] hover:text-[#E5C76B] transition-colors"
                          >
                            {SUB_CATEGORY_LABELS[sub]}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-7 pt-1">
                    <a
                      href={SITE_ROUTES['portfolio-wood'].path}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#755238] hover:bg-[#8d6445] text-[#F5F5F5] text-sm sm:text-base font-bold transition-colors"
                    >
                      <span>ورود به گالری دکوراسیون چوبی</span>
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>

              {/* Clean Borderless Hairline Instant Search Bar */}
              <div className="pt-8 border-t border-neutral-800 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-base sm:text-lg font-bold text-[#F5F5F5]">
                      جست‌وجوی سریع در میان پروژه‌ها
                    </h2>
                    <p className="text-xs sm:text-sm text-[#CCCCCC]">
                      عبارت مورد نظر مانند «مسکونی»، «معلول‌بر»، «اینورتر»، «سقف» یا «کابینت» را وارد کنید.
                    </p>
                  </div>

                  <div className="w-full md:w-80">
                    <label htmlFor="portfolio-hub-search" className="sr-only">
                      جست‌وجو در همه پروژه‌ها
                    </label>
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="portfolio-hub-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="جست‌وجوی پروژه..."
                        className="w-full min-h-[44px] pr-10 pl-10 py-2.5 rounded-xl border border-neutral-800 bg-[#171717] text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:border-[#D4AF37] focus:outline-none"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="پاک کردن جست‌وجو"
                          className="absolute left-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-lg text-neutral-400 hover:text-[#F5F5F5] cursor-pointer"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {searchQuery.trim().length > 0 && (
                  <div className="space-y-4">
                    <p
                      data-testid="hub-search-count"
                      className="text-xs sm:text-sm text-[#CCCCCC]"
                    >
                      {searchResults.length > 0 ? 'نتایج جست‌وجو' : 'نتیجه‌ای یافت نشد'}
                    </p>

                    {searchResults.length === 0 ? (
                      <p className="text-sm text-[#CCCCCC] py-3">
                        پروژه‌ای با این عبارت یافت نشد. می‌توانید مستقیماً وارد گالری بالابرها یا دکوراسیون چوبی شوید.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {searchResults.map((item, idx) => (
                          <article
                            key={item.id}
                            className="group rounded-2xl border border-neutral-800 bg-[#171717] hover:border-neutral-700 overflow-hidden flex flex-col transition-colors"
                          >
                            <div className="relative aspect-[4/3] bg-black overflow-hidden">
                              <a
                                href={buildProjectUrl(item.id)}
                                aria-label={item.title}
                                className="block w-full h-full"
                              >
                                <SafeImage
                                  src={item.src}
                                  alt={item.title}
                                  loading="lazy"
                                  width={800}
                                  height={600}
                                  className="w-full h-full object-cover"
                                />
                              </a>
                              <button
                                type="button"
                                onClick={() => openLightbox(searchResults, idx)}
                                aria-label={`بزرگ‌نمایی: ${item.title}`}
                                className="absolute top-2.5 left-2.5 w-9 h-9 rounded-lg bg-black/75 hover:bg-[#D4AF37] text-[#F5F5F5] hover:text-[#0B0B0B] flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <Expand className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
      )}
    </PageLayout>
  );
}
