import { ChevronLeft, Home } from 'lucide-react';
import { SITE_ROUTES } from '../data/routes';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="مسیر راهنما" className="text-xs sm:text-sm text-neutral-400">
      <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <li className="inline-flex items-center">
          <a
            href={SITE_ROUTES.home.path}
            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-[#E5C76B] transition-colors"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>صفحه اصلی</span>
          </a>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0"
            >
              <ChevronLeft
                className="w-3.5 h-3.5 text-neutral-600 shrink-0"
                aria-hidden="true"
              />
              {isLast || !item.href ? (
                <span
                  aria-current="page"
                  className="text-[#E5C76B] font-medium truncate max-w-[240px] sm:max-w-md"
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className="text-neutral-400 hover:text-[#E5C76B] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
