import { useMemo, useState } from 'react';
import { type PortfolioItem } from '../data/siteData';
import { resolveInitialContactContext } from '../utils/navigation';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  const initialContext = useMemo(
    () =>
      resolveInitialContactContext(
        typeof window !== 'undefined' ? window.location.search : ''
      ),
    []
  );

  const [referencedProject, setReferencedProject] =
    useState<PortfolioItem | null>(initialContext.referencedProject);

  return (
    <PageLayout activePage="contact">
      {() => (
        <>
          <PageHeader
            breadcrumbs={[{ label: 'تماس با ما' }]}
            title="تماس با گروه صنعتی ایران شرق"
            description="برای هماهنگی بازدید و کارشناسی با هزینه مناسب در محل، استعلام قیمت انواع بالابرهای آسانسوری یا مشاوره طراحی دکوراسیون چوبی و MDF، مستقیماً تماس بگیرید یا فرم زیر را تکمیل کنید."
          />

          <ContactSection
            referencedProject={referencedProject}
            initialServiceType={initialContext.initialServiceType}
            onClearReferencedProject={() => setReferencedProject(null)}
            showHeader={false}
          />
        </>
      )}
    </PageLayout>
  );
}
