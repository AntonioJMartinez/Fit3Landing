import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { getStatsForLocale, languageOrder, locales, siteConfig } from './site-data.mjs';
import { contentPages, homePages, htmlFileForPath } from './page-manifest.mjs';
import {
  EXAMPLE_INPUT,
  PUBLISHED,
  UPDATED,
  byline,
  calculatorStrings,
  linksFor,
  pageDefinitions,
} from './content-pages.mjs';
import { LIMITS, calculateMacros } from '../src/macro-math.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

// Public App Store URL without storefront, used as the entity's sameAs.
const APP_STORE_CANONICAL = `https://apps.apple.com/app/id${siteConfig.app.appStoreId}`;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function absoluteUrl(pathname) {
  return new URL(pathname, siteConfig.siteUrl).toString();
}

const ids = {
  organization: () => absoluteUrl('/#organization'),
  website: () => absoluteUrl('/#website'),
  app: () => absoluteUrl('/#app'),
};

// ---------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------

function organizationNode() {
  const organization = {
    '@type': 'Organization',
    '@id': ids.organization(),
    name: siteConfig.brandName,
    url: absoluteUrl('/'),
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/images/app-icon.png'),
      width: 1024,
      height: 1024,
    },
    sameAs: [APP_STORE_CANONICAL],
  };

  if (siteConfig.supportEmail) {
    organization.email = siteConfig.supportEmail;
  }

  if (siteConfig.legal.contactUrl && !siteConfig.legal.contactUrl.startsWith('mailto:')) {
    organization.contactPoint = {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: siteConfig.legal.contactUrl,
    };
  }

  return organization;
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ids.website(),
    url: absoluteUrl('/'),
    name: siteConfig.brandName,
    publisher: { '@id': ids.organization() },
    inLanguage: languageOrder.map((code) => locales[code].lang),
  };
}

function appNode(description) {
  return {
    '@type': 'MobileApplication',
    '@id': ids.app(),
    name: siteConfig.brandName,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, watchOS',
    description,
    downloadUrl: siteConfig.app.appStoreUrl,
    sameAs: [APP_STORE_CANONICAL],
    publisher: { '@id': ids.organization() },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

function renderJsonLd(graph) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replaceAll(
    '</',
    '<\\/'
  );
}

// ---------------------------------------------------------------------------
// Shared layout
// ---------------------------------------------------------------------------

const appleIcon = (size) =>
  `<svg class="apple-icon" viewBox="0 0 24 24" fill="currentColor" width="${size}" height="${size}" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>`;

function renderBrandMark() {
  return `<img class="brand-icon" src="${siteConfig.assets.brandIconPath}" alt="" width="32" height="32" />`;
}

function renderHead({ lang, localeTag, title, description, canonicalPath, alternates, ogType, jsonLd, keywords }) {
  const ogImage = absoluteUrl(siteConfig.seo.ogImagePath);
  const appBannerMeta = siteConfig.app.appStoreId
    ? `<meta name="apple-itunes-app" content="app-id=${siteConfig.app.appStoreId}${
        siteConfig.app.appArgument ? `, app-argument=${siteConfig.app.appArgument}` : ''
      }" />`
    : '';
  const alternateLinks = alternates
    .map((alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${absoluteUrl(alt.path)}" />`)
    .join('\n  ');

  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  ${keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}" />` : ''}
  <meta name="google-site-verification" content="${escapeHtml(siteConfig.seo.googleSiteVerification)}" />
  <meta name="robots" content="index,follow,max-image-preview:large" />
  <meta name="theme-color" content="#0C0E0D" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="${escapeHtml(siteConfig.brandName)}" />
  <meta property="og:url" content="${absoluteUrl(canonicalPath)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:locale" content="${localeTag}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${ogImage}" />
  ${alternateLinks}
  <link rel="canonical" href="${absoluteUrl(canonicalPath)}" />
  ${appBannerMeta}
  <link rel="icon" type="image/png" href="${siteConfig.assets.faviconPath}" />
  <link rel="apple-touch-icon" href="${siteConfig.assets.appleTouchIconPath}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/src/style.css" />
  <script type="application/ld+json">
${jsonLd}
  </script>
</head>`;
}

function renderLanguageSelect(id, label, options) {
  const optionHtml = options
    .map(
      (option) =>
        `<option value="${option.path}" lang="${option.lang}" data-locale="${option.code}" ${option.selected ? 'selected' : ''}>${escapeHtml(option.label)}</option>`
    )
    .join('');

  return `
            <label class="footer-locale-label" for="locale-select-${id}">${escapeHtml(label)}</label>
            <select id="locale-select-${id}" class="language-select" aria-label="${escapeHtml(label)}">
              ${optionHtml}
            </select>`;
}

// Content pages exist in English and Spanish; other locales link to English.
function resourceLang(code) {
  return code === 'es' ? 'es' : 'en';
}

function renderFooter(code, selectId, languageOptions) {
  const locale = locales[code];
  const links = linksFor(resourceLang(code));
  const hreflangAttr = resourceLang(code) !== locale.lang ? ` hreflang="${resourceLang(code)}"` : '';
  const legalLinks = siteConfig.legal.linksEnabled
    ? `
            <a href="${siteConfig.legal.privacyUrl}" class="footer-link">${escapeHtml(locale.footer.privacy)}</a>
            <a href="${siteConfig.legal.termsUrl}" class="footer-link">${escapeHtml(locale.footer.terms)}</a>
            <a href="${siteConfig.legal.contactUrl}" class="footer-link">${escapeHtml(locale.footer.contact)}</a>`
    : '';

  return `<footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          ${renderBrandMark()}
          <span class="logo-text">${escapeHtml(siteConfig.brandName)}</span>
        </div>
        <div class="footer-meta">
          <nav class="footer-links" aria-label="${escapeHtml(locale.footer.resourcesLabel)}">
            <a href="${links.about}" class="footer-resource"${hreflangAttr}>${escapeHtml(locale.footer.about)}</a>
            <a href="${links.calculator}" class="footer-resource"${hreflangAttr}>${escapeHtml(locale.footer.calculator)}</a>
            <a href="${links.guide}" class="footer-resource"${hreflangAttr}>${escapeHtml(locale.footer.guide)}</a>${legalLinks}
          </nav>
          <div class="footer-locale" aria-label="${escapeHtml(locale.nav.languageLabel)}">
${renderLanguageSelect(selectId, locale.nav.languageLabel, languageOptions)}
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>${escapeHtml(locale.footer.copyright)}</p>
      </div>
    </div>
  </footer>`;
}

function renderNav(code, items, homePath) {
  const locale = locales[code];
  const desktop = items
    .map((item) =>
      item.cta
        ? `<a href="${item.href}" class="nav-cta"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(item.label)}</a>`
        : `<a href="${item.href}" class="nav-link"${item.current ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`
    )
    .join('\n        ');
  const mobile = items
    .map(
      (item) =>
        `<a href="${item.href}" class="mobile-link${item.cta ? ' cta' : ''}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}${item.current ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`
    )
    .join('\n      ');

  return `<nav id="navbar" class="navbar" aria-label="${escapeHtml(locale.nav.mainLabel)}">
    <div class="nav-container">
      <a href="${homePath}" class="nav-logo" aria-label="${escapeHtml(siteConfig.brandName)}">
        ${renderBrandMark()}
        <span class="logo-text">${escapeHtml(siteConfig.brandName)}</span>
      </a>
      <div class="nav-links">
        ${desktop}
      </div>
      <button class="mobile-toggle" id="mobile-toggle" type="button" aria-label="${escapeHtml(locale.nav.menuLabel)}" aria-expanded="false" aria-controls="mobile-menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      ${mobile}
    </div>
  </nav>`;
}

// ---------------------------------------------------------------------------
// Home pages
// ---------------------------------------------------------------------------

function renderFeatures(locale) {
  return locale.features
    .map(
      (feature) => `
          <div class="bento-card bento-large reveal">
            <div class="bento-content">
              <div class="bento-icon">${escapeHtml(feature.icon)}</div>
              <h3 class="bento-title">${escapeHtml(feature.title)}</h3>
              <p class="bento-desc">${escapeHtml(feature.description)}</p>
            </div>
            <div class="bento-screenshot">
              <div class="phone-frame">
                <img src="${feature.image}" alt="${escapeHtml(feature.alt)}" width="645" height="1398" loading="lazy" />
              </div>
            </div>
          </div>`
    )
    .join('\n');
}

function renderSteps(locale) {
  return locale.steps
    .map((step, index) => {
      const card = `
          <div class="step-card reveal">
            <div class="step-number">${escapeHtml(step.number)}</div>
            <div class="step-icon">${escapeHtml(step.icon)}</div>
            <h3 class="step-title">${escapeHtml(step.title)}</h3>
            <p class="step-desc">${escapeHtml(step.description)}</p>
          </div>`;

      if (index === locale.steps.length - 1) {
        return card;
      }

      return `${card}

          <div class="step-connector reveal" aria-hidden="true">
            <svg viewBox="0 0 60 24" fill="none"><path d="M0 12h50m-8-8l8 8-8 8" stroke="#C8FF00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>`;
    })
    .join('\n');
}

function renderBenefits(locale) {
  return locale.benefits
    .map(
      ([icon, title, description]) => `
          <div class="benefit-card reveal">
            <div class="benefit-icon">${escapeHtml(icon)}</div>
            <h3 class="benefit-title">${escapeHtml(title)}</h3>
            <p class="benefit-desc">${escapeHtml(description)}</p>
          </div>`
    )
    .join('\n');
}

// Real figures are written into the static HTML (no JavaScript counters).
function renderStats(localeCode) {
  const stats = getStatsForLocale(localeCode);
  const formatter = new Intl.NumberFormat(locales[localeCode].lang);

  return stats
    .map(
      (stat, index) => `
          <div class="hero-stat">
            <span class="hero-stat-number">${escapeHtml(formatter.format(stat.value))}${escapeHtml(stat.suffix)}</span>
            <span class="hero-stat-label">${escapeHtml(stat.label)}</span>
          </div>${index < stats.length - 1 ? '\n          <div class="hero-stat-divider" aria-hidden="true"></div>' : ''}`
    )
    .join('\n');
}

function homeAlternates() {
  return [
    ...languageOrder.map((code) => ({ hreflang: locales[code].lang, path: locales[code].path })),
    { hreflang: 'x-default', path: locales[siteConfig.defaultLocale].path },
  ];
}

function renderHomePage(code) {
  const locale = locales[code];
  const isDefaultLocale = code === siteConfig.defaultLocale;
  const appStoreHref = siteConfig.app.appStoreUrl;
  const languageOptions = languageOrder.map((optionCode) => ({
    code: optionCode,
    path: locales[optionCode].path,
    lang: locales[optionCode].lang,
    label: locales[optionCode].nativeLabel,
    selected: optionCode === code,
  }));
  const jsonLd = renderJsonLd([
    organizationNode(),
    websiteNode(),
    {
      '@type': 'WebPage',
      '@id': `${absoluteUrl(locale.path)}#webpage`,
      url: absoluteUrl(locale.path),
      name: locale.title,
      inLanguage: locale.lang,
      isPartOf: { '@id': ids.website() },
      about: { '@id': ids.app() },
    },
    appNode(locale.description),
  ]);

  return `<!DOCTYPE html>
<html lang="${locale.lang}" dir="${locale.dir}">
${renderHead({
  lang: locale.lang,
  localeTag: locale.localeTag,
  title: locale.title,
  description: locale.description,
  canonicalPath: locale.path,
  alternates: homeAlternates(),
  ogType: 'website',
  jsonLd,
  keywords: siteConfig.seo.keywords[code],
})}
<body data-locale="${locale.code}" data-default-locale="${siteConfig.defaultLocale}" ${isDefaultLocale ? 'data-auto-locale-root="true"' : ''}>
  ${renderNav(
    code,
    [
      { href: '#features', label: locale.nav.features },
      { href: '#how-it-works', label: locale.nav.howItWorks },
      { href: '#benefits', label: locale.nav.benefits },
      { href: '#download', label: locale.nav.download, cta: true },
    ],
    locale.path
  )}

  <main>
    <section id="hero" class="hero">
      <div class="hero-bg">
        <img src="/images/hero-bg.png" alt="" class="hero-bg-img" width="640" height="640" />
        <div class="hero-overlay"></div>
      </div>
      <div class="hero-content reveal">
        <div class="hero-badge">${escapeHtml(locale.hero.badge)}</div>
        <h1 class="hero-title">
          ${escapeHtml(locale.hero.titleTop)}
          <br />
          <span class="text-accent">${escapeHtml(locale.hero.titleAccent)}</span>
        </h1>
        <p class="hero-subtitle">${escapeHtml(locale.hero.subtitle)}</p>
        <div class="hero-ctas">
          <a href="${appStoreHref}" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
            ${appleIcon(20)}
            ${escapeHtml(locale.hero.cta)}
          </a>
        </div>
        <div class="hero-stats">
${renderStats(code)}
        </div>
      </div>
    </section>

    <section id="features" class="section features">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">${escapeHtml(locale.sections.featuresTag)}</span>
          <h2 class="section-title">${escapeHtml(locale.sections.featuresTitle)} <span class="text-accent">${escapeHtml(locale.sections.featuresAccent)}</span></h2>
          <p class="section-subtitle">${escapeHtml(locale.sections.featuresSubtitle)}</p>
        </div>

        <div class="bento-grid">
${renderFeatures(locale)}
        </div>
      </div>
    </section>

    <section id="how-it-works" class="section how-it-works">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">${escapeHtml(locale.sections.howTag)}</span>
          <h2 class="section-title">${escapeHtml(locale.sections.howTitle)} <span class="text-accent">${escapeHtml(locale.sections.howAccent)}</span></h2>
          <p class="section-subtitle">${escapeHtml(locale.sections.howSubtitle)}</p>
        </div>

        <div class="steps-grid">
${renderSteps(locale)}
        </div>
      </div>
    </section>

    <section id="benefits" class="section benefits">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">${escapeHtml(locale.sections.benefitsTag)}</span>
          <h2 class="section-title">${escapeHtml(locale.sections.benefitsTitle)} <span class="text-accent">${escapeHtml(locale.sections.benefitsAccent)}</span></h2>
          <p class="section-subtitle">${escapeHtml(locale.sections.benefitsSubtitle)}</p>
        </div>

        <div class="benefits-grid">
${renderBenefits(locale)}
        </div>
      </div>
    </section>

    <section id="download" class="section cta-section">
      <div class="container">
        <div class="cta-card reveal">
          <div class="cta-glow"></div>
          <h2 class="cta-title">${escapeHtml(locale.sections.ctaTitle)}</h2>
          <p class="cta-subtitle">${escapeHtml(locale.sections.ctaSubtitle)}</p>
          <a href="${appStoreHref}" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
            ${appleIcon(22)}
            ${escapeHtml(locale.hero.cta)}
          </a>
          <p class="cta-note">${escapeHtml(locale.sections.ctaNote)}</p>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(code, code, languageOptions)}

  <script type="module" src="/src/main.ts"></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Content pages (EN/ES)
// ---------------------------------------------------------------------------

const contentChrome = {
  en: {
    home: 'Home',
    calculator: 'Macro calculator',
    guide: 'Home workouts',
    about: 'About',
    download: 'Get the app',
    ctaTitle: 'Get these targets in the Fit3 app',
    ctaText:
      'Fit3 uses this method to set your daily calories and macros, then builds meal plans and a workout program around your goal, equipment and schedule. Free download for iPhone and Apple Watch, with an optional subscription.',
    ctaButton: 'Download on the App Store',
    breadcrumbLabel: 'Breadcrumb',
  },
  es: {
    home: 'Inicio',
    calculator: 'Calculadora de macros',
    guide: 'Entrenar en casa',
    about: 'Acerca de',
    download: 'Descargar la app',
    ctaTitle: 'Lleva estos objetivos a la app Fit3',
    ctaText:
      'Fit3 usa este método para fijar tus calorías y macros diarios, y crea planes de comidas y un programa de entrenamiento según tu objetivo, tu material y tu horario. Descarga gratis para iPhone y Apple Watch, con suscripción opcional.',
    ctaButton: 'Descargar en la App Store',
    breadcrumbLabel: 'Ruta de navegación',
  },
};

function renderAppCta(lang) {
  const c = contentChrome[lang];
  return `<section class="content-cta" aria-labelledby="app-cta-title">
<h2 id="app-cta-title">${escapeHtml(c.ctaTitle)}</h2>
<p>${escapeHtml(c.ctaText)}</p>
<a href="${siteConfig.app.appStoreUrl}" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer" data-cta="app-store">${appleIcon(20)} ${escapeHtml(c.ctaButton)}</a>
</section>`;
}

function fieldError(id) {
  return `<p class="field-error" id="${id}-error" hidden></p>`;
}

function numberField({ id, name, label, min, max, step = '1', value, hint, required = true, wrapperAttrs = '' }) {
  const describedBy = [hint ? `${id}-hint` : '', `${id}-error`].filter(Boolean).join(' ');
  return `<div class="field"${wrapperAttrs}>
  <label for="${id}">${escapeHtml(label)}</label>
  ${hint ? `<p class="field-hint" id="${id}-hint">${escapeHtml(hint)}</p>` : ''}
  <input id="${id}" name="${name}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}"${value !== undefined && value !== null ? ` value="${value}"` : ''}${required ? ' required' : ''} aria-describedby="${describedBy}" />
  ${fieldError(id)}
</div>`;
}

function radioGroup({ name, legend, options, checked }) {
  return `<fieldset class="field radio-group">
  <legend>${escapeHtml(legend)}</legend>
  <div class="radio-row">
  ${Object.entries(options)
    .map(
      ([value, label]) =>
        `<label class="radio"><input type="radio" name="${name}" value="${value}"${value === checked ? ' checked' : ''} /> <span>${escapeHtml(label)}</span></label>`
    )
    .join('\n  ')}
  </div>
</fieldset>`;
}

function selectField({ id, name, label, options, selected }) {
  return `<div class="field">
  <label for="${id}">${escapeHtml(label)}</label>
  <select id="${id}" name="${name}">
    ${Object.entries(options)
      .map(([value, text]) => `<option value="${value}"${String(value) === String(selected) ? ' selected' : ''}>${escapeHtml(text)}</option>`)
      .join('\n    ')}
  </select>
</div>`;
}

function renderResult(lang, result, note) {
  const s = calculatorStrings[lang];
  const nf = new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: 3 });
  return `<div class="calc-result" id="calc-result" aria-live="polite" aria-atomic="true">
  <h2 class="calc-result-title" id="calc-result-title">${escapeHtml(s.resultTitle)}</h2>
  <dl class="calc-totals">
    <div class="calc-total calc-total-kcal"><dt>${escapeHtml(s.calories)}</dt><dd><span data-out="calories">${nf.format(result.calories)}</span> <small>${escapeHtml(s.kcalUnit)}</small></dd></div>
    <div class="calc-total"><dt>${escapeHtml(s.protein)}</dt><dd><span data-out="proteinG">${result.proteinG}</span> <small>${escapeHtml(s.gUnit)}</small><span class="calc-pct"><span data-out="proteinPct">${result.proteinPct}</span>% ${escapeHtml(s.ofCalories)}</span></dd></div>
    <div class="calc-total"><dt>${escapeHtml(s.carbs)}</dt><dd><span data-out="carbsG">${result.carbsG}</span> <small>${escapeHtml(s.gUnit)}</small><span class="calc-pct"><span data-out="carbsPct">${result.carbsPct}</span>% ${escapeHtml(s.ofCalories)}</span></dd></div>
    <div class="calc-total"><dt>${escapeHtml(s.fat)}</dt><dd><span data-out="fatG">${result.fatG}</span> <small>${escapeHtml(s.gUnit)}</small><span class="calc-pct"><span data-out="fatPct">${result.fatPct}</span>% ${escapeHtml(s.ofCalories)}</span></dd></div>
  </dl>
  <dl class="calc-details">
    <div><dt>${escapeHtml(s.bmrLabel)}</dt><dd><span data-out="bmr">${nf.format(result.bmr)}</span> kcal</dd></div>
    <div><dt>${escapeHtml(s.multiplierLabel)}</dt><dd><span data-out="multiplier">${nf.format(result.multiplier)}</span></dd></div>
    <div><dt>${escapeHtml(s.tdeeLabel)}</dt><dd><span data-out="tdee">${nf.format(result.tdee)}</span> kcal</dd></div>
    <div><dt>${escapeHtml(s.formulaLabel)}</dt><dd><span data-out="formula">${escapeHtml(s.formulas[result.formula])}</span></dd></div>
  </dl>
  <p class="calc-floor" data-out="carbFloor"${result.carbFloorApplied ? '' : ' hidden'}>${escapeHtml(s.carbFloor)}</p>
  <p class="calc-note" data-out="note">${escapeHtml(note)}</p>
</div>`;
}

function renderCalculatorForm(lang) {
  const s = calculatorStrings[lang];
  const ex = EXAMPLE_INPUT;
  const result = calculateMacros(ex);
  const imperial = lang === 'en';
  const trainingOptions = Object.fromEntries(Array.from({ length: 8 }, (_, i) => [i, String(i)]));

  const unitFields = imperial
    ? `${radioGroup({ name: 'units', legend: s.unitsLegend, options: s.units, checked: 'metric' })}
<div class="field-row" data-units="metric">
${numberField({ id: 'height-cm', name: 'heightCm', label: s.height, min: LIMITS.heightCm[0], max: LIMITS.heightCm[1], step: '0.5', value: ex.heightCm })}
${numberField({ id: 'weight-kg', name: 'weightKg', label: s.weight, min: LIMITS.weightKg[0], max: LIMITS.weightKg[1], step: '0.1', value: ex.weightKg })}
</div>
<div class="field-row" data-units="imperial" hidden>
${numberField({ id: 'height-ft', name: 'heightFt', label: s.heightFt, min: 3, max: 7, step: '1', value: 5, required: false })}
${numberField({ id: 'height-in', name: 'heightIn', label: s.heightIn, min: 0, max: 11.5, step: '0.5', value: 5, required: false })}
${numberField({ id: 'weight-lb', name: 'weightLb', label: s.weightLb, min: 78, max: 550, step: '0.5', value: 137, required: false })}
</div>`
    : `<div class="field-row">
${numberField({ id: 'height-cm', name: 'heightCm', label: s.height, min: LIMITS.heightCm[0], max: LIMITS.heightCm[1], step: '0.5', value: ex.heightCm })}
${numberField({ id: 'weight-kg', name: 'weightKg', label: s.weight, min: LIMITS.weightKg[0], max: LIMITS.weightKg[1], step: '0.1', value: ex.weightKg })}
</div>`;

  return `<div class="calculator" id="calculator">
<form class="calc-form" id="macro-form" novalidate data-lang="${lang}">
${radioGroup({ name: 'sex', legend: s.sexLegend, options: s.sex, checked: ex.sex })}
${numberField({ id: 'age', name: 'age', label: s.age, min: LIMITS.age[0], max: LIMITS.age[1], step: '1', value: ex.age })}
${unitFields}
${numberField({ id: 'body-fat', name: 'bodyFat', label: s.bodyFat, min: LIMITS.bodyFat[0], max: LIMITS.bodyFat[1], step: '0.5', value: null, hint: s.bodyFatHint, required: false })}
${selectField({ id: 'lifestyle', name: 'lifestyle', label: s.lifestyle, options: s.lifestyles, selected: ex.lifestyle })}
${selectField({ id: 'training-days', name: 'trainingDays', label: s.trainingDays, options: trainingOptions, selected: ex.trainingDays })}
${selectField({ id: 'goal', name: 'goal', label: s.goal, options: s.goals, selected: ex.goal })}
<button type="submit" class="btn btn-primary btn-lg calc-submit">${escapeHtml(s.submit)}</button>
</form>
${renderResult(lang, result, s.defaultNote)}
<script type="application/json" id="calc-i18n">${JSON.stringify(s).replaceAll('</', '<\\/')}</script>
</div>`;
}

function contentSchema(key, lang, def, pathname) {
  const pageUrl = absoluteUrl(pathname);
  const homePath = homePages[lang].path;
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: contentChrome[lang].home, item: absoluteUrl(homePath) },
      { '@type': 'ListItem', position: 2, name: def.breadcrumb, item: pageUrl },
    ],
  };
  const webPage = {
    '@type': def.schemaType === 'about' ? 'AboutPage' : 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: def.title,
    description: def.description,
    inLanguage: lang,
    isPartOf: { '@id': ids.website() },
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    author: { '@id': ids.organization() },
    publisher: { '@id': ids.organization() },
    datePublished: PUBLISHED,
    dateModified: UPDATED,
  };
  const graph = [organizationNode(), websiteNode(), webPage, breadcrumb];

  if (def.schemaType === 'about') {
    webPage.about = { '@id': ids.organization() };
    webPage.mainEntity = { '@id': ids.app() };
    graph.push(appNode(def.description));
  }

  if (def.schemaType === 'article') {
    graph.push({
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: def.h1,
      description: def.description,
      inLanguage: lang,
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      author: { '@id': ids.organization() },
      publisher: { '@id': ids.organization() },
      datePublished: PUBLISHED,
      dateModified: UPDATED,
      image: absoluteUrl('/images/screenshot-planner.jpg'),
    });
  }

  if (def.schemaType === 'calculator') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${pageUrl}#calculator`,
      name: def.h1,
      url: pageUrl,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Any (web browser)',
      browserRequirements: 'Requires JavaScript to recalculate; the default example is visible without it.',
      isAccessibleForFree: true,
      inLanguage: lang,
      publisher: { '@id': ids.organization() },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    });
  }

  return renderJsonLd(graph);
}

function renderContentPage(key, lang) {
  const def = pageDefinitions[key][lang];
  const pair = contentPages[key];
  const pathname = pair[lang].path;
  const chrome = contentChrome[lang];
  const links = linksFor(lang);
  const homePath = homePages[lang].path;
  const locale = locales[lang];
  const alternates = [
    { hreflang: 'en', path: pair.en.path },
    { hreflang: 'es', path: pair.es.path },
    { hreflang: 'x-default', path: pair.en.path },
  ];
  const languageOptions = ['en', 'es'].map((code) => ({
    code,
    path: pair[code].path,
    lang: code,
    label: locales[code].nativeLabel,
    selected: code === lang,
  }));

  const body = def.body(lang, {
    formHtml: key === 'calculator' ? renderCalculatorForm(lang) : '',
    appCta: renderAppCta(lang),
    links,
    screenshot: '/images/screenshot-planner.jpg',
    support: {
      contact: siteConfig.legal.contactUrl,
      privacy: siteConfig.legal.privacyUrl,
      terms: siteConfig.legal.termsUrl,
    },
  });

  const navItems = [
    { href: links.calculator, label: chrome.calculator, current: key === 'calculator' },
    { href: links.guide, label: chrome.guide, current: key === 'guide' },
    { href: links.about, label: chrome.about, current: key === 'about' },
    { href: siteConfig.app.appStoreUrl, label: chrome.download, cta: true, external: true },
  ];

  return `<!DOCTYPE html>
<html lang="${lang}" dir="ltr">
${renderHead({
  lang,
  localeTag: locale.localeTag,
  title: def.title,
  description: def.description,
  canonicalPath: pathname,
  alternates,
  ogType: def.schemaType === 'article' ? 'article' : 'website',
  jsonLd: contentSchema(key, lang, def, pathname),
})}
<body data-locale="${lang}" data-default-locale="${siteConfig.defaultLocale}" data-page="${key}" class="content-body">
  ${renderNav(lang, navItems, homePath)}

  <main class="content-main">
    <article class="content container-narrow">
      <nav class="breadcrumb" aria-label="${escapeHtml(chrome.breadcrumbLabel)}">
        <ol>
          <li><a href="${homePath}">${escapeHtml(chrome.home)}</a></li>
          <li aria-current="page">${escapeHtml(def.breadcrumb)}</li>
        </ol>
      </nav>
      <h1 class="content-title">${escapeHtml(def.h1)}</h1>
      ${byline(lang)}
${body}
    </article>
  </main>

  ${renderFooter(lang, `${key}-${lang}`, languageOptions)}

  <script type="module" src="/src/main.ts"></script>
  ${key === 'calculator' ? '<script type="module" src="/src/macro-calculator.ts"></script>' : ''}
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Sitemap, robots, output
// ---------------------------------------------------------------------------

function sitemapUrl(loc, lastmod, alternates) {
  const alternateLinks = alternates
    .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${absoluteUrl(alt.path)}" />`)
    .join('\n');
  return `  <url>\n    <loc>${absoluteUrl(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternateLinks}\n  </url>`;
}

function renderSitemap() {
  const homeUrls = languageOrder.map((code) =>
    sitemapUrl(locales[code].path, homePages[code].lastmod, homeAlternates())
  );
  const contentUrls = Object.values(contentPages).flatMap((pair) => {
    const alternates = [
      { hreflang: 'en', path: pair.en.path },
      { hreflang: 'es', path: pair.es.path },
      { hreflang: 'x-default', path: pair.en.path },
    ];
    return ['en', 'es'].map((lang) => sitemapUrl(pair[lang].path, pair[lang].lastmod, alternates));
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...homeUrls, ...contentUrls].join('\n')}
</urlset>
`;
}

function renderRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;
}

async function writeHtml(pathname, html) {
  const outputPath = path.join(rootDir, htmlFileForPath(pathname));
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, html, 'utf8');
}

async function main() {
  await Promise.all(languageOrder.map((code) => writeHtml(locales[code].path, renderHomePage(code))));
  await Promise.all(
    Object.keys(contentPages).flatMap((key) =>
      ['en', 'es'].map((lang) => writeHtml(contentPages[key][lang].path, renderContentPage(key, lang)))
    )
  );
  await fs.mkdir(publicDir, { recursive: true });
  await fs.writeFile(path.join(publicDir, 'sitemap.xml'), renderSitemap(), 'utf8');
  await fs.writeFile(path.join(publicDir, 'robots.txt'), renderRobots(), 'utf8');
}

await main();
