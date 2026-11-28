import { ArrowLeft } from 'lucide-react';
import { SITE_ROUTES } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { PortfolioSection } from '../components/PortfolioSection';

export function PortfolioElevatorsPage() {
  return (
    <PageLayout activePage="portfolio-elevators">
      {({ openLightbox }) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: 'نمونه‌کارها', href: SITE_ROUTES.portfolio.path },
              { label: 'بالابر و آسانسور' },
            ]}
            eyebrow="گالری تخصصی بالابر و آسانسور"
            title="نمونه‌کارهای بالابرهای آسانسوری، صنعتی و معلول‌بر"
            description="پروژه‌های اجراشده در زیرشاخه‌های بالابر مسکونی، منازل فاقد آسانسور، بالابرهای صنعتی و هیدرولیک، معلول‌بر پله‌پیما و تابلو برق‌های هوشمند اینورتردار."
            actions={
              <a
                href={SITE_ROUTES.elevators.path}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#171717] text-[#F5F5F5] hover:text-[#E5C76B] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>مشخصات فنی خدمات بالابر</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            }
          />

          <PortfolioSection
            pageCategory="elevator"
            onOpenLightbox={openLightbox}
          />
        </>
      )}
    </PageLayout>
  );
}
