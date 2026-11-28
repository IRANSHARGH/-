import { useMemo, useState } from 'react';
import { Expand, Search, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  SUB_CATEGORY_LABELS,
  type MainCategory,
  type PortfolioItem,
  type SubCategory,
} from '../data/siteData';
import { SITE_ROUTES, buildProjectUrl } from '../data/routes';
import {
  filterPortfolioItems,
  getAvailableSubCategories,
} from '../utils/portfolioLogic';
import { parseSubCategoryParam } from '../utils/navigation';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  pageCategory: MainCategory;
  onOpenLightbox: (items: PortfolioItem[], index: number) => void;
  initialSubCategory?: SubCategory;
}

const INITIAL_VISIBLE_COUNT = 12;

export function PortfolioSection({
  pageCategory,
  onOpenLightbox,
  initialSubCategory,
}: PortfolioSectionProps) {
  const subCategories = useMemo(
    () => getAvailableSubCategories(pageCategory),
    [pageCategory]
  );

  const [activeSubCategory, setActiveSubCategory] = useState<SubCategory>(() => {
    if (initialSubCategory && subCategories.includes(initialSubCategory)) {
      return initialSubCategory;
    }
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return parseSubCategoryParam(params.get('sub'), subCategories);
    }
    return 'all';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const filteredItems = useMemo(
    () =>
      filterPortfolioItems(PORTFOLIO_ITEMS, {
        category: pageCategory,
        subCategory: activeSubCategory,
        query: searchQuery,
      }),
    [pageCategory, activeSubCategory, searchQuery]
  );

  const visibleItems = filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length);

  const handleSelectSubCategory = (sub: SubCategory) => {
    setActiveSubCategory(sub);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (sub === 'all') {
        url.searchParams.delete('sub');
      } else {
        url.searchParams.set('sub', sub);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleResetFilters = () => {
    handleSelectSubCategory('all');
    setSearchQuery('');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const categoryPageLinks: {
    id: MainCategory;
    label: string;
    href: string;
  }[] = [
    {
      id: 'all',
      label: 'دسته‌بندی‌ها',
      href: SITE_ROUTES.portfolio.path,
    },
    {
      id: 'elevator',
      label: 'بالابر و آسانسور',
      href: SITE_ROUTES['portfolio-elevators'].path,
    },
    {
      id: 'wood',
      label: 'دکوراسیون چوبی و MDF',
      href: SITE_ROUTES['portfolio-wood'].path,
    },
  ];

  return (
    <section className="py-10 lg:py-14 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Top Controls: Real Multi-Page Category Navigation + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <nav
            aria-label="صفحات دسته‌بندی نمونه‌کارها"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-neutral-800 bg-[#171717] w-full lg:w-fit"
          >
            {categoryPageLinks.map((link) => {
              const isActive = pageCategory === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0B0B0B] font-bold'
                      : 'text-[#CCCCCC] hover:text-[#F5F5F5] hover:bg-neutral-800/70'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="portfolio-search" className="sr-only">
              جست‌وجو در نمونه‌کارها
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                placeholder="جست‌وجو (مسکونی، معلول‌بر، سقف، کمد)..."
                className="w-full min-h-[44px] pr-10 pl-10 py-2.5 rounded-xl border border-neutral-800 bg-[#171717] text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:border-[#D4AF37] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="پاک کردن جست‌وجو"
                  className="absolute left-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-lg text-neutral-400 hover:text-[#F5F5F5] hover:bg-neutral-800 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sub-Category Filter Controls */}
        {subCategories.length > 1 && (
          <div
            aria-label="فیلتر زیرشاخه‌ها"
            className="flex flex-wrap items-center gap-2"
          >
            {subCategories.map((sub) => {
              const isSelected = activeSubCategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectSubCategory(sub)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg border text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#E5C76B] font-semibold'
                      : 'border-neutral-800 bg-[#171717] text-[#CCCCCC] hover:text-[#F5F5F5] hover:border-neutral-700'
                  }`}
                >
                  {SUB_CATEGORY_LABELS[sub]}
                </button>
              );
            })}
          </div>
        )}

        {/* Reset Filters Action when Active */}
        {(activeSubCategory !== 'all' || searchQuery.trim().length > 0) && (
          <div className="flex items-center justify-end text-xs sm:text-sm">
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-[#D4AF37] hover:text-[#E5C76B] font-medium transition-colors cursor-pointer"
            >
              بازنشانی فیلترها
            </button>
          </div>
        )}

        {/* Gallery Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-6 rounded-2xl border border-neutral-800 bg-[#171717] text-center space-y-4">
            <p className="text-base sm:text-lg font-bold text-[#F5F5F5]">
              نمونه‌کاری با این مشخصات پیدا نشد
            </p>
            <p className="text-sm text-[#CCCCCC] max-w-md mx-auto">
              عبارت جست‌وجو یا فیلتر زیرشاخه را تغییر دهید تا نمونه‌کارهای این بخش نمایش داده شوند.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-gold-gradient inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
            >
              نمایش همه نمونه‌کارهای این صفحه
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="portfolio-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {visibleItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-neutral-800 bg-[#171717] hover:border-neutral-700 overflow-hidden transition-colors duration-200 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <a
                      href={buildProjectUrl(item.id)}
                      aria-label={item.title}
                      className="block w-full h-full"
                    >
                      <SafeImage
                        src={item.src}
                        alt={item.title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        width={800}
                        height={600}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(filteredItems, idx)}
                      aria-label={`بزرگ‌نمایی تصویر: ${item.title}`}
                      className="absolute top-2.5 left-2.5 w-9 h-9 rounded-lg bg-black/75 hover:bg-[#D4AF37] text-[#F5F5F5] hover:text-[#0B0B0B] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More / Show All Actions */}
            {remainingCount > 0 && (
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="btn-gold-gradient inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer"
                >
                  نمایش نمونه‌کارهای بیشتر
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredItems.length)}
                  className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] text-[#CCCCCC] hover:text-[#E5C76B] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  نمایش همه نمونه‌کارها
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
