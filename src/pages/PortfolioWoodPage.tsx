import { ArrowLeft } from 'lucide-react';
import { SITE_ROUTES } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { PortfolioSection } from '../components/PortfolioSection';

export function PortfolioWoodPage() {
  return (
    <PageLayout activePage="portfolio-wood">
      {({ openLightbox }) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: 'نمونه‌کارها', href: SITE_ROUTES.portfolio.path },
              { label: 'دکوراسیون چوبی و MDF' },
            ]}
            eyebrow="گالری تخصصی چوب و MDF"
            title="نمونه‌کارهای دکوراسیون داخلی چوبی، سقف چوبی و کمد MDF"
            description="مجموعه پروژه‌های اجراشده در بخش سقف‌های کاذب و شیب‌دار چوبی با نورپردازی مخفی، دیوارپوش، سقف تراس و کابینت و کمدهای ریلی MDF سفارشی."
            actions={
              <a
                href={SITE_ROUTES['wood-decor'].path}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] text-[#F5F5F5] hover:text-[#E5C76B] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>جزئیات خدمات دکوراسیون چوبی</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            }
          />

          <PortfolioSection pageCategory="wood" onOpenLightbox={openLightbox} />
        </>
      )}
    </PageLayout>
  );
}
