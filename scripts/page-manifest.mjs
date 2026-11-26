// Single list of every generated HTML page. Used by vite.config.ts (build
// inputs), the generator (sitemap) and verify-production-build.mjs.
// No production configuration is imported here so Vite can load it directly.
//
// lastmod: change only when the page content changes substantially.

export const homePages = {
  en: { path: '/', lastmod: '2026-11-26' },
  es: { path: '/es/', lastmod: '2026-11-26' },
  fr: { path: '/fr/', lastmod: '2026-11-26' },
  it: { path: '/it/', lastmod: '2026-11-26' },
  de: { path: '/de/', lastmod: '2026-11-26' },
  pt: { path: '/pt/', lastmod: '2026-11-26' },
  zh: { path: '/zh/', lastmod: '2026-11-26' },
};

// Content pages exist in English and Spanish only (x-default is English).
export const contentPages = {
  calculator: {
    en: { path: '/macro-calculator/', lastmod: '2026-11-26' },
    es: { path: '/es/calculadora-de-macros/', lastmod: '2026-11-26' },
  },
  guide: {
    en: { path: '/home-workout-plan/', lastmod: '2026-11-26' },
    es: { path: '/es/rutina-en-casa/', lastmod: '2026-11-26' },
  },
  about: {
    en: { path: '/about/', lastmod: '2026-11-26' },
    es: { path: '/es/acerca-de/', lastmod: '2026-11-26' },
  },
};

export function htmlFileForPath(pathname) {
  return pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}index.html`;
}

export const allPagePaths = [
  ...Object.values(homePages).map((page) => page.path),
  ...Object.values(contentPages).flatMap((pair) => [pair.en.path, pair.es.path]),
];

export const htmlEntries = allPagePaths.map(htmlFileForPath);
