import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { PRIMARY_NAV_ITEMS, SITE_ROUTES } from '../data/routes';
import { withBase } from '../utils/url';

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <div
      data-testid="landing-root"
      className="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto flex flex-col bg-[#0B0B0B] text-[#F5F5F5]"
    >
      {/* Ambient Background Halo & Vignette Only (Decorative Layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Subtle Gold Ambient Depth Halo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.16)_0%,rgba(23,23,23,0.28)_44%,rgba(11,11,11,0.97)_84%)]" />

        {/* Subtle Bottom Vignette Enhancing Foreground Glass Legibility */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(11,11,11,0.22)_0%,rgba(11,11,11,0.06)_40%,rgba(11,11,11,0.62)_76%,rgba(11,11,11,0.92)_100%)]" />
      </div>

      {/* Minimal Architectural Header: Brand Name & Hamburger Menu Only */}
      <header className="relative z-20 h-16 sm:h-[72px] w-full shrink-0 border-b border-white/10 bg-[#0B0B0B]/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <span className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#F5F5F5] whitespace-nowrap">
            {BRAND_INFO.name}
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="باز کردن منوی صفحات"
            aria-expanded={menuOpen}
            aria-controls="landing-nav-drawer"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-white/15 bg-[#171717]/80 text-[#F5F5F5] hover:border-[#D4AF37]/70 hover:text-[#E5C76B] backdrop-blur-md transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Vertical Centered Column: Logo Above Glassmorphic Intro Copy + CTA (Zero Overlap) */}
      <main className="relative z-10 flex-1 w-full flex flex-col items-center justify-center gap-6 px-4 sm:px-6 py-6 sm:py-8 lg:py-10">
        {/* Square Architectural Glass Container Holding the Real Uncropped Square Logo */}
        <div className="landing-square-logo-frame relative aspect-square h-[min(35dvh,76vw,380px)] max-h-[35dvh] min-h-[168px] w-auto max-w-full shrink-0 rounded-3xl p-2 sm:p-3 overflow-hidden">
          <div className="w-full h-full rounded-2xl overflow-hidden bg-black flex items-center justify-center">
            <img
              src={withBase(BRAND_INFO.logoSrc)}
              alt="لوگوی گروه صنعتی ایران شرق — بالابر آسانسوری و دکوراسیون داخلی"
              width={1024}
              height={1024}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="max-h-full max-w-full w-auto h-full object-contain opacity-[0.88]"
            />
          </div>
        </div>

        <section
          aria-label={`معرفی ${BRAND_INFO.name}`}
          className="landing-enter w-full max-w-3xl shrink-0 rounded-3xl px-5 py-6 sm:px-9 sm:py-8 lg:px-11 lg:py-9 text-center backdrop-blur-md bg-[#0B0B0B]/64 border border-[#D4AF37]/30 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.14)]"
        >
          <p className="text-[0.95rem] sm:text-lg lg:text-[1.16rem] font-medium leading-[1.95] sm:leading-[2.05] text-[#F5F5F5] max-w-2xl mx-auto">
            {BRAND_INFO.officialIntro}
          </p>

          <div className="mt-6 sm:mt-7 flex justify-center">
            <a
              href={SITE_ROUTES.overview.path}
              className="landing-cta-btn inline-flex items-center justify-center gap-2.5 min-h-[50px] sm:min-h-[52px] min-w-[200px] sm:min-w-[228px] px-8 py-3 rounded-xl text-sm sm:text-base font-extrabold tracking-tight"
            >
              <span>ورود به سایت</span>
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* Independent Full-Height Navigation Drawer (Synced with All Real Standalone HTML Pages) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 h-[100dvh] w-full flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="منوی صفحات وب‌سایت"
        >
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="mobile-drawer-backdrop fixed inset-0 bg-[#0B0B0B]/88"
          />

          <aside
            id="landing-nav-drawer"
            className="mobile-drawer-panel relative z-10 w-full sm:max-w-[390px] h-[100dvh] bg-[#141414] border-r border-neutral-800 text-[#F5F5F5] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="h-16 sm:h-[72px] px-5 border-b border-neutral-800 bg-[#0B0B0B] flex items-center justify-between gap-3 shrink-0">
              <span className="text-sm sm:text-base font-extrabold truncate">
                {BRAND_INFO.name}
              </span>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="بستن منو"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-neutral-700 bg-[#171717] text-[#F5F5F5] hover:border-[#D4AF37] hover:text-[#E5C76B] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="فهرست صفحات سایت"
              className="flex-1 overflow-y-auto px-4 py-5 space-y-2"
            >
              <a
                href={SITE_ROUTES.overview.path}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between min-h-[48px] px-4 rounded-xl text-sm font-semibold text-[#E5C76B] bg-[#D4AF37]/12 border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20 transition-colors"
              >
                <span>ورود به سایت ({SITE_ROUTES.overview.label})</span>
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              {PRIMARY_NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = expandedGroup === item.id;

                if (!hasChildren) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between min-h-[48px] px-4 rounded-xl text-sm font-semibold text-[#F5F5F5] hover:bg-neutral-800/80 hover:text-[#E5C76B] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowLeft
                        className="w-4 h-4 text-neutral-500 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-neutral-800 bg-[#0B0B0B]/55 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedGroup((prev) => (prev === item.id ? null : item.id))
                      }
                      className="w-full min-h-[48px] px-4 flex items-center justify-between gap-2 text-sm font-semibold text-[#F5F5F5] hover:text-[#E5C76B] transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && item.children && (
                      <div className="px-2.5 pb-2.5 pt-1 border-t border-neutral-800/80 space-y-1">
                        {item.children.map((sub) => (
                          <a
                            key={sub.id}
                            href={sub.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center min-h-[42px] px-3 rounded-lg text-xs sm:text-sm text-[#CCCCCC] hover:text-[#E5C76B] hover:bg-neutral-800/75 transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
