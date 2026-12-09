import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';
import { PRIMARY_NAV_ITEMS, SITE_ROUTES, buildContactUrl, type PageId } from '../data/routes';
import { isNavGroupActive } from '../utils/navigation';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  activePage: PageId;
  onOpenPhoneModal: () => void;
}

export function Navbar({ activePage, onOpenPhoneModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(() => {
    if (activePage === 'elevators' || activePage === 'wood-decor' || activePage === 'services') {
      return 'services';
    }
    if (
      activePage === 'portfolio' ||
      activePage === 'portfolio-elevators' ||
      activePage === 'portfolio-wood' ||
      activePage === 'project'
    ) {
      return 'portfolio';
    }
    return null;
  });
  const navRef = useRef<HTMLElement | null>(null);

  // Close desktop dropdowns / mobile drawer on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Lock page scrolling cleanly while independent mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#0B0B0B]/95 backdrop-blur-md border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1 (Right in RTL): Official Brand Logo & Name */}
          <a
            href={SITE_ROUTES.home.path}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 group"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#D4AF37]/45 bg-black shrink-0">
              <SafeImage
                src={BRAND_INFO.logoSrc}
                alt={`لوگو ${BRAND_INFO.name}`}
                loading="eager"
                width={36}
                height={36}
                className="w-full h-full object-cover object-top scale-125"
              />
            </div>
            <span className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#F5F5F5] group-hover:text-[#E5C76B] transition-colors whitespace-nowrap shrink-0">
              {BRAND_INFO.name}
            </span>
          </a>

          {/* Zone 2 (Center on Desktop): Clean Multi-Page Navigation */}
          <nav
            ref={navRef}
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#CCCCCC]"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = isNavGroupActive(activePage, item.id);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isDropdownOpen = openDropdown === item.id;

              if (!hasChildren) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:bg-[#D4AF37] after:transition-all after:duration-200 ${
                      isActive
                        ? 'text-[#E5C76B] font-semibold after:w-full'
                        : 'hover:text-[#E5C76B] after:w-0 hover:after:w-full'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center gap-0.5">
                    <a
                      href={item.href}
                      aria-current={activePage === item.id ? 'page' : undefined}
                      className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[2px] after:bg-[#D4AF37] after:transition-all after:duration-200 ${
                        isActive
                          ? 'text-[#E5C76B] font-semibold after:w-full'
                          : 'hover:text-[#E5C76B] after:w-0 hover:after:w-full'
                      }`}
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-label={`زیرمنوی ${item.label}`}
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                      }
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        isActive ? 'text-[#E5C76B]' : 'text-neutral-400 hover:text-[#E5C76B]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isDropdownOpen && item.children && (
                    <div className="absolute right-0 top-full pt-2 w-64 z-50">
                      <div className="rounded-xl border border-neutral-800 bg-[#171717] p-2 shadow-2xl space-y-1">
                        {item.children.map((sub) => {
                          const subActive = activePage === sub.id;
                          return (
                            <a
                              key={sub.id}
                              href={sub.href}
                              aria-current={subActive ? 'page' : undefined}
                              className={`block rounded-lg px-3 py-2.5 transition-colors ${
                                subActive
                                  ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/40'
                                  : 'hover:bg-neutral-800/80 border border-transparent'
                              }`}
                            >
                              <span
                                className={`block text-xs font-bold ${
                                  subActive ? 'text-[#E5C76B]' : 'text-[#F5F5F5]'
                                }`}
                              >
                                {sub.label}
                              </span>
                              <span className="block text-[11px] text-[#CCCCCC] mt-0.5 leading-relaxed">
                                {sub.description}
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3 (Left in RTL): Gold Urgent Call CTA + Mobile Hamburger Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPhoneModal}
              className="btn-gold-gradient inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>تماس فوری</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="باز کردن منو"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-800 bg-[#171717] text-[#F5F5F5] hover:border-[#D4AF37]/60 transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Independent Full-Height Mobile Drawer (100dvh, solid opaque charcoal #171717, zero bleed-through) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 h-[100dvh] w-full flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="منوی اصلی موبایل"
        >
          {/* Opaque scrim blocking background interaction & bleed */}
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-drawer-backdrop fixed inset-0 bg-[#0B0B0B]/95"
          />

          {/* Solid Opaque Charcoal Panel (full-width on phones, 400px drawer on tablets) */}
          <aside
            id="mobile-nav-drawer"
            className="mobile-drawer-panel relative z-10 w-full max-w-[400px] h-[100dvh] bg-[#171717] border-r border-neutral-800 flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            {/* Drawer Header with Brand & Explicit Close Button */}
            <div className="h-16 px-4 border-b border-neutral-800 flex items-center justify-between gap-3 shrink-0 bg-[#0B0B0B]">
              <a
                href={SITE_ROUTES.home.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 min-w-0"
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#D4AF37]/45 bg-black shrink-0">
                  <SafeImage
                    src={BRAND_INFO.logoSrc}
                    alt={`لوگو ${BRAND_INFO.name}`}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover object-top scale-125"
                  />
                </div>
                <span className="text-sm font-bold text-[#F5F5F5] truncate">
                  {BRAND_INFO.name}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن منو"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-700 bg-[#171717] text-[#F5F5F5] hover:border-[#D4AF37] hover:text-[#E5C76B] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Navigation Links & Organized Submenus */}
            <nav
              aria-label="منوی موبایل"
              className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isGroupCurrent = isNavGroupActive(activePage, item.id);
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = expandedMobileGroup === item.id;

                if (!hasChildren) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={activePage === item.id ? 'page' : undefined}
                      className={`flex items-center justify-between min-h-[46px] px-3.5 rounded-xl text-sm font-semibold transition-colors ${
                        isGroupCurrent
                          ? 'bg-[#D4AF37]/15 text-[#E5C76B] border border-[#D4AF37]/35'
                          : 'text-[#F5F5F5] hover:bg-neutral-800/80'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowLeft className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-neutral-800/90 bg-[#0B0B0B]/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedMobileGroup((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      className={`w-full min-h-[46px] px-3.5 flex items-center justify-between gap-2 text-sm font-semibold transition-colors cursor-pointer ${
                        isGroupCurrent ? 'text-[#E5C76B]' : 'text-[#F5F5F5]'
                      }`}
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
                        {item.children.map((sub) => {
                          const isSubCurrent = activePage === sub.id;
                          return (
                            <a
                              key={sub.id}
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              aria-current={isSubCurrent ? 'page' : undefined}
                              className={`flex items-center min-h-[42px] px-3 rounded-lg text-xs sm:text-sm transition-colors ${
                                isSubCurrent
                                  ? 'bg-[#D4AF37]/15 text-[#E5C76B] font-semibold'
                                  : 'text-[#CCCCCC] hover:text-[#F5F5F5] hover:bg-neutral-800/70'
                              }`}
                            >
                              {sub.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Drawer Footer: Direct Access to All 3 Contact Numbers & Consultation CTA */}
            <div className="p-4 border-t border-neutral-800 bg-[#0B0B0B] space-y-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPhoneModal();
                }}
                className="btn-gold-gradient w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl text-sm font-bold cursor-pointer"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تماس مستقیم</span>
              </button>
              <a
                href={buildContactUrl({ service: 'assessment' })}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-neutral-700 bg-[#171717] text-[#F5F5F5] hover:border-[#D4AF37] text-xs sm:text-sm font-medium transition-colors"
              >
                <span>درخواست بازدید و کارشناسی</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
