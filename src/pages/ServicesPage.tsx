import { ArrowLeft, BookOpen, PhoneCall } from 'lucide-react';
import { SITE_ROUTES, buildContactUrl } from '../data/routes';
import { PageLayout } from '../components/PageLayout';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';

export function ServicesPage() {
  return (
    <PageLayout activePage="services">
      {({ openPhoneModal }) => (
        <>
          <PageHeader breadcrumbs={[{ label: 'خدمات ما' }]} />

          <ServicesSection showHeader={false} showProcess={false} />

          {/* Calm Hairline Strip for Technical Guides & Assessment */}
          <section className="py-10 lg:py-12 border-t border-neutral-800 bg-[#171717]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold text-[#D4AF37]">
                  راهنمای انتخاب و کارشناسی تخصصی
                </p>
                <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                  مطمئن نیستید کدام مدل بالابر یا دکور چوبی برای فضای شما مناسب است؟ نکات فنی را بخوانید یا درخواست بازدید و کارشناسی ثبت کنید.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={buildContactUrl({ service: 'assessment' })}
                  className="btn-gold-gradient inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
                >
                  <span>درخواست بازدید و کارشناسی</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_ROUTES.guides.path}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>راهنمای فنی</span>
                </a>
                <button
                  type="button"
                  onClick={openPhoneModal}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CCCCCC] hover:text-[#E5C76B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>تماس مستقیم</span>
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </PageLayout>
  );
}
