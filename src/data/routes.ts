import { withBase } from '../utils/url';

export type PageId =
  | 'home'
  | 'overview'
  | 'about'
  | 'services'
  | 'elevators'
  | 'wood-decor'
  | 'portfolio'
  | 'portfolio-elevators'
  | 'portfolio-wood'
  | 'project'
  | 'guides'
  | 'contact';

export interface RouteMeta {
  id: PageId;
  path: string;
  file: string;
  label: string;
  navGroup: 'home' | 'overview' | 'services' | 'portfolio' | 'guides' | 'about' | 'contact';
}

export const SITE_ROUTES: Record<PageId, RouteMeta> = {
  home: {
    id: 'home',
    path: withBase('/index.html'),
    file: 'index.html',
    label: 'صفحه اصلی',
    navGroup: 'home',
  },
  overview: {
    id: 'overview',
    path: withBase('/home.html'),
    file: 'home.html',
    label: 'نمای کلی و پروژه‌ها',
    navGroup: 'overview',
  },
  about: {
    id: 'about',
    path: withBase('/about.html'),
    file: 'about.html',
    label: 'درباره ما',
    navGroup: 'about',
  },
  services: {
    id: 'services',
    path: withBase('/services.html'),
    file: 'services.html',
    label: 'خدمات ما',
    navGroup: 'services',
  },
  elevators: {
    id: 'elevators',
    path: withBase('/pages/elevators.html'),
    file: 'pages/elevators.html',
    label: 'بالابر و آسانسور',
    navGroup: 'services',
  },
  'wood-decor': {
    id: 'wood-decor',
    path: withBase('/pages/wood-decor.html'),
    file: 'pages/wood-decor.html',
    label: 'دکوراسیون چوبی و MDF',
    navGroup: 'services',
  },
  portfolio: {
    id: 'portfolio',
    path: withBase('/portfolio.html'),
    file: 'portfolio.html',
    label: 'نمونه‌کارها',
    navGroup: 'portfolio',
  },
  'portfolio-elevators': {
    id: 'portfolio-elevators',
    path: withBase('/pages/portfolio-elevators.html'),
    file: 'pages/portfolio-elevators.html',
    label: 'نمونه‌کارهای بالابر',
    navGroup: 'portfolio',
  },
  'portfolio-wood': {
    id: 'portfolio-wood',
    path: withBase('/pages/portfolio-wood.html'),
    file: 'pages/portfolio-wood.html',
    label: 'نمونه‌کارهای دکوراسیون چوبی',
    navGroup: 'portfolio',
  },
  project: {
    id: 'project',
    path: withBase('/pages/project.html'),
    file: 'pages/project.html',
    label: 'جزئیات پروژه',
    navGroup: 'portfolio',
  },
  guides: {
    id: 'guides',
    path: withBase('/pages/guides.html'),
    file: 'pages/guides.html',
    label: 'راهنمای فنی',
    navGroup: 'guides',
  },
  contact: {
    id: 'contact',
    path: withBase('/contact.html'),
    file: 'contact.html',
    label: 'تماس با ما',
    navGroup: 'contact',
  },
};

export interface NavItemConfig {
  id: 'home' | 'services' | 'portfolio' | 'guides' | 'about' | 'contact';
  label: string;
  href: string;
  children?: {
    id: PageId;
    label: string;
    description: string;
    href: string;
  }[];
}

export const PRIMARY_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'home',
    label: 'صفحه اصلی',
    href: SITE_ROUTES.home.path,
  },
  {
    id: 'services',
    label: 'خدمات',
    href: SITE_ROUTES.services.path,
    children: [
      {
        id: 'services',
        label: 'نمای کلی خدمات',
        description: 'معرفی هر دو حوزه تخصصی و مقایسه راهکارها',
        href: SITE_ROUTES.services.path,
      },
      {
        id: 'elevators',
        label: 'بالابر و آسانسور',
        description: 'مسکونی، منازل بدون آسانسور، صنعتی و معلول‌بر',
        href: SITE_ROUTES.elevators.path,
      },
      {
        id: 'wood-decor',
        label: 'دکوراسیون چوبی و MDF',
        description: 'سقف چوبی، دیوارپوش، کابینت و کمد ریلی',
        href: SITE_ROUTES['wood-decor'].path,
      },
    ],
  },
  {
    id: 'portfolio',
    label: 'نمونه‌کارها',
    href: SITE_ROUTES.portfolio.path,
    children: [
      {
        id: 'portfolio',
        label: 'گالری جامع نمونه‌کارها',
        description: 'جست‌وجو و مرور تمامی پروژه‌های اجراشده',
        href: SITE_ROUTES.portfolio.path,
      },
      {
        id: 'portfolio-elevators',
        label: 'نمونه‌کارهای بالابر',
        description: 'مسکونی، کارگاهی، معلول‌بر و تابلو برق',
        href: SITE_ROUTES['portfolio-elevators'].path,
      },
      {
        id: 'portfolio-wood',
        label: 'نمونه‌کارهای چوبی',
        description: 'سقف چوبی، نورپردازی مخفی و کمد MDF',
        href: SITE_ROUTES['portfolio-wood'].path,
      },
    ],
  },
  {
    id: 'guides',
    label: 'راهنمای فنی',
    href: SITE_ROUTES.guides.path,
  },
  {
    id: 'about',
    label: 'درباره ما',
    href: SITE_ROUTES.about.path,
  },
  {
    id: 'contact',
    label: 'تماس با ما',
    href: SITE_ROUTES.contact.path,
  },
];

export function buildProjectUrl(projectId: string): string {
  return `${SITE_ROUTES.project.path}?id=${encodeURIComponent(projectId)}`;
}

export function buildContactUrl(params?: {
  project?: string;
  service?: 'elevator' | 'industrial' | 'accessibility' | 'wood' | 'assessment';
}): string {
  if (!params) return SITE_ROUTES.contact.path;
  const search = new URLSearchParams();
  if (params.project) search.set('project', params.project);
  if (params.service) search.set('service', params.service);
  const query = search.toString();
  return query ? `${SITE_ROUTES.contact.path}?${query}` : SITE_ROUTES.contact.path;
}

export function buildCategoryGalleryUrl(
  category: 'elevator' | 'wood',
  subCategory?: string
): string {
  const base =
    category === 'elevator'
      ? SITE_ROUTES['portfolio-elevators'].path
      : SITE_ROUTES['portfolio-wood'].path;
  if (!subCategory || subCategory === 'all') {
    return base;
  }
  return `${base}?sub=${encodeURIComponent(subCategory)}`;
}
