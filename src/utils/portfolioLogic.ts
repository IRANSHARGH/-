import type { MainCategory, PortfolioItem, SubCategory } from '../data/siteData';
import { normalizePersianText } from './persian';

export interface PortfolioFilterState {
  category: MainCategory;
  subCategory: SubCategory;
  query: string;
}

export function getAvailableSubCategories(category: MainCategory): SubCategory[] {
  if (category === 'elevator') {
    return [
      'all',
      'residential-panoramic',
      'industrial-cargo',
      'accessibility-stair',
      'control-mechanics',
    ];
  }
  if (category === 'wood') {
    return ['all', 'ceiling-lighting', 'cabinet-mdf'];
  }
  return ['all'];
}

export function filterPortfolioItems(
  items: PortfolioItem[],
  filter: PortfolioFilterState
): PortfolioItem[] {
  const normalizedQuery = normalizePersianText(filter.query);

  return items.filter((item) => {
    if (filter.category !== 'all' && item.category !== filter.category) {
      return false;
    }

    if (filter.subCategory !== 'all' && item.subCategory !== filter.subCategory) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = normalizePersianText(
        `${item.title} ${item.description} ${item.subCategoryLabel} ${item.code}`
      );
      return searchable.includes(normalizedQuery);
    }

    return true;
  });
}

export function getCategoryCounts(items: PortfolioItem[]): {
  all: number;
  elevator: number;
  wood: number;
} {
  let elevator = 0;
  let wood = 0;
  for (const item of items) {
    if (item.category === 'elevator') elevator += 1;
    else if (item.category === 'wood') wood += 1;
  }
  return {
    all: items.length,
    elevator,
    wood,
  };
}

export function getNextLightboxIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return -1;
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}
