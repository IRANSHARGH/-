import { useCallback, useState, type ReactNode } from 'react';
import { type PortfolioItem } from '../data/siteData';
import { buildContactUrl, type PageId } from '../data/routes';
import { getNextLightboxIndex } from '../utils/portfolioLogic';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PhoneModal } from './PhoneModal';
import { LightboxModal } from './LightboxModal';

interface PageLayoutProps {
  activePage: PageId;
  children: (helpers: {
    openPhoneModal: () => void;
    openLightbox: (items: PortfolioItem[], index: number) => void;
  }) => ReactNode;
}

export function PageLayout({ activePage, children }: PageLayoutProps) {
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    items: PortfolioItem[];
    index: number;
  }>({ items: [], index: -1 });

  const openPhoneModal = useCallback(() => setPhoneModalOpen(true), []);

  const openLightbox = useCallback((items: PortfolioItem[], index: number) => {
    setLightboxState({ items, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState({ items: [], index: -1 });
  }, []);

  const navigateLightbox = useCallback((direction: 'next' | 'prev') => {
    setLightboxState((prev) => ({
      ...prev,
      index: getNextLightboxIndex(prev.index, prev.items.length, direction),
    }));
  }, []);

  const handleInquireAboutItem = useCallback((item: PortfolioItem) => {
    window.location.href = buildContactUrl({ project: item.id });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#F5F5F5]">
      <Navbar activePage={activePage} onOpenPhoneModal={openPhoneModal} />

      <main className="flex-1">
        {children({ openPhoneModal, openLightbox })}
      </main>

      <Footer
        hideContactHub={
          activePage === 'contact' ||
          activePage === 'services' ||
          activePage === 'guides'
        }
      />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
        onInquireAboutItem={handleInquireAboutItem}
      />

      <PhoneModal
        isOpen={phoneModalOpen}
        onClose={() => setPhoneModalOpen(false)}
      />
    </div>
  );
}
