import { createRoot } from 'react-dom/client';
import type { ReactElement } from 'react';
import '../index.css';

export function mountPage(element: ReactElement) {
  if (typeof window !== 'undefined') {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}${
      window.location.pathname.endsWith('/project.html') ? window.location.search : ''
    }`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);
  }

  const rootEl = document.getElementById('root');
  if (rootEl) {
    createRoot(rootEl).render(element);
  }
}
