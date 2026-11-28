import {
  PORTFOLIO_ITEMS,
  type PortfolioItem,
  type SubCategory,
} from '../data/siteData';
import { SITE_ROUTES, type PageId } from '../data/routes';
import { SERVICE_OPTIONS } from './contactValidation';

export function isNavGroupActive(
  activePage: PageId,
  navGroup: 'home' | 'overview' | 'services' | 'portfolio' | 'guides' | 'about' | 'contact'
): boolean {
  return SITE_ROUTES[activePage].navGroup === navGroup;
}

export function resolveProjectById(
  id: string | null | undefined,
  items: PortfolioItem[] = PORTFOLIO_ITEMS
): PortfolioItem {
  if (id) {
    const found = items.find((item) => item.id === id || item.code === id);
    if (found) return found;
  }
  return items[0];
}

export function getAdjacentProjects(
  currentId: string,
  items: PortfolioItem[] = PORTFOLIO_ITEMS
): { prev: PortfolioItem; next: PortfolioItem } {
  const index = items.findIndex((item) => item.id === currentId);
  const safeIndex = index >= 0 ? index : 0;
  const prevIndex = (safeIndex - 1 + items.length) % items.length;
  const nextIndex = (safeIndex + 1) % items.length;
  return {
    prev: items[prevIndex],
    next: items[nextIndex],
  };
}

export function getRelatedProjects(
  current: PortfolioItem,
  limit = 4,
  items: PortfolioItem[] = PORTFOLIO_ITEMS
): PortfolioItem[] {
  const sameSub = items.filter(
    (item) => item.id !== current.id && item.subCategory === current.subCategory
  );
  const sameCategory = items.filter(
    (item) =>
      item.id !== current.id &&
      item.category === current.category &&
      item.subCategory !== current.subCategory
  );
  return [...sameSub, ...sameCategory].slice(0, limit);
}

export function parseSubCategoryParam(
  rawSub: string | null,
  allowed: SubCategory[]
): SubCategory {
  if (!rawSub) return 'all';
  return allowed.includes(rawSub as SubCategory) ? (rawSub as SubCategory) : 'all';
}

export function resolveInitialContactContext(searchString: string): {
  referencedProject: PortfolioItem | null;
  initialServiceType: string;
} {
  const params = new URLSearchParams(searchString);
  const projectId = params.get('project');
  const serviceKey = params.get('service');

  if (projectId) {
    const matched = PORTFOLIO_ITEMS.find(
      (item) => item.id === projectId || item.code === projectId
    );
    if (matched) {
      const mappedService =
        matched.category === 'wood'
          ? SERVICE_OPTIONS[3]
          : matched.subCategory === 'accessibility-stair'
            ? SERVICE_OPTIONS[2]
            : matched.subCategory === 'industrial-cargo'
              ? SERVICE_OPTIONS[1]
              : SERVICE_OPTIONS[0];
      return {
        referencedProject: matched,
        initialServiceType: mappedService,
      };
    }
  }

  const serviceMap: Record<string, string> = {
    elevator: SERVICE_OPTIONS[0],
    industrial: SERVICE_OPTIONS[1],
    accessibility: SERVICE_OPTIONS[2],
    wood: SERVICE_OPTIONS[3],
    assessment: SERVICE_OPTIONS[4],
  };

  return {
    referencedProject: null,
    initialServiceType:
      (serviceKey && serviceMap[serviceKey]) || SERVICE_OPTIONS[0],
  };
}
