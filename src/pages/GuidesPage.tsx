import { ArrowLeft, Check } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/pagesData';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';

export function GuidesPage() {
  return (
    <PageLayout activePage="guides">
      {() => (
        <>
          <PageHeader
            breadcrumbs={[{ label: 'راهنمای فنی و پرسش‌های متداول' }]}
            title="راهنمای انتخاب بالابر آسانسوری و دکوراسیون داخلی چوبی"
          />

          {/* 4 Technical Guides — Clean Hairline Editorial Rhythm */}
          <section className="py-10 lg:py-14 border-b border-neutral-800 bg-[#0B0B0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-neutral-800">
              {GUIDE_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  id={article.id}
                  className="scroll-mt-24 py-10 first:pt-2 last:pb-2 max-w-4xl"
                >
                  <div className="space-y-4">
                    <span className="inline-block text-xs font-semibold text-[#D4AF37]">
                      {article.categoryLabel}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.9]">
                      {article.summary}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {article.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#CCCCCC] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <a
                        href={article.relatedHref}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C76B] hover:text-[#D4AF37] transition-colors"
                      >
                        <span>{article.relatedLabel}</span>
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}
    </PageLayout>
  );
}
