import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { productionConfig } from './production-config.mjs';
import { contentPages, homePages, htmlEntries, htmlFileForPath } from './page-manifest.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const pages = htmlEntries;
const googleSiteVerification = 'YYHqFWPJWAujEIqzM07zQ_gR9GMZgblZ2sVeVZkh5Nw';
const issues = [];

function resolveLocalReference(reference) {
  const pathname = reference.split(/[?#]/, 1)[0];
  const target = path.join(distDir, pathname);

  if (fs.existsSync(target) && fs.statSync(target).isFile()) {
    return true;
  }

  return fs.existsSync(path.join(target, 'index.html'));
}

for (const page of pages) {
  const pagePath = path.join(distDir, page);

  if (!fs.existsSync(pagePath)) {
    issues.push(`${page}: missing generated page`);
    continue;
  }

  const html = fs.readFileSync(pagePath, 'utf8');
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));

  if (
    html.includes('example.com') ||
    html.includes('support@example') ||
    html.includes('href="#"')
  ) {
    issues.push(`${page}: contains a placeholder or inert link`);
  }

  // Claims that were removed because they could not be verified.
  for (const banned of [/macOS/, /3 months|3 meses|3 mois|3 mesi|3 Monaten|3 个月/, /credit card|tarjeta de crédito|carte bancaire|Nessuna carta|Kreditkarte|cartão de crédito|信用卡/i, /Star Rating|Join thousands/i, /data-target=/]) {
    if (banned.test(html)) {
      issues.push(`${page}: contains removed or unverified claim ${banned}`);
    }
  }

  if (!/<meta name="robots" content="index,follow/.test(html)) {
    issues.push(`${page}: missing index,follow robots meta`);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  if (!canonical.startsWith(`${productionConfig.siteUrl}/`)) {
    issues.push(`${page}: canonical ${canonical || '(missing)'} is not on the production origin`);
  }

  const orgIds = new Set(
    [...html.matchAll(/"@type": "Organization",\s*"@id": "([^"]+)"/g)].map((match) => match[1])
  );
  if (orgIds.size !== 1 || !orgIds.has(`${productionConfig.siteUrl}/#organization`)) {
    issues.push(`${page}: Organization must use the single @id ${productionConfig.siteUrl}/#organization`);
  }
  if (!html.includes(`"https://apps.apple.com/app/id${productionConfig.app.appStoreId}"`)) {
    issues.push(`${page}: missing App Store sameAs`);
  }

  if (
    !html.includes(
      `<meta name="google-site-verification" content="${googleSiteVerification}" />`
    )
  ) {
    issues.push(`${page}: missing Google Search Console verification meta tag`);
  }

  const configuredValues = [
    productionConfig.siteUrl,
    productionConfig.app.appStoreUrl,
  ];

  if (productionConfig.legal.linksEnabled) {
    configuredValues.push(
      productionConfig.supportUrl || productionConfig.supportEmail,
      productionConfig.legal.privacyUrl,
      productionConfig.legal.termsUrl
    );
  }

  for (const requiredValue of configuredValues) {
    if (!html.includes(requiredValue)) {
      issues.push(`${page}: missing configured value ${requiredValue}`);
    }
  }

  if (!productionConfig.legal.linksEnabled && html.includes('class="footer-link"')) {
    issues.push(`${page}: legal/support footer links should be hidden for this temporary build`);
  }

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const reference = match[1];

    if (reference.startsWith('#') && reference.length > 1 && !ids.has(reference.slice(1))) {
      issues.push(`${page}: missing fragment target ${reference}`);
    }

    if (
      reference.startsWith('/') &&
      !reference.startsWith('//') &&
      !resolveLocalReference(reference)
    ) {
      issues.push(`${page}: missing local resource ${reference}`);
    }
  }
}

for (const publicFile of ['robots.txt', 'sitemap.xml']) {
  const filePath = path.join(distDir, publicFile);

  if (!fs.existsSync(filePath)) {
    issues.push(`${publicFile}: missing from dist`);
    continue;
  }

  const contents = fs.readFileSync(filePath, 'utf8');

  if (!contents.includes(productionConfig.siteUrl) || contents.includes('example.com')) {
    issues.push(`${publicFile}: does not use the configured production origin`);
  }
}

const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');

for (const hreflang of ['en', 'es', 'fr', 'it', 'de', 'pt', 'zh', 'x-default']) {
  if (!sitemap.includes(`hreflang="${hreflang}"`)) {
    issues.push(`sitemap.xml: missing ${hreflang} hreflang alternates`);
  }
}

const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
const expectedLocs = [
  ...Object.values(homePages).map((page) => page.path),
  ...Object.values(contentPages).flatMap((pair) => [pair.en.path, pair.es.path]),
].map((pathname) => `${productionConfig.siteUrl}${pathname}`);

for (const loc of expectedLocs) {
  const entry = sitemapEntries.find((block) => block.includes(`<loc>${loc}</loc>`));
  if (!entry) {
    issues.push(`sitemap.xml: missing ${loc}`);
  } else if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(entry)) {
    issues.push(`sitemap.xml: ${loc} has no lastmod`);
  }
}

// Content pages must point at each other with hreflang and an English x-default.
for (const pair of Object.values(contentPages)) {
  for (const lang of ['en', 'es']) {
    const file = path.join(distDir, htmlFileForPath(pair[lang].path));
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf8');
    for (const [hreflang, target] of [['en', pair.en.path], ['es', pair.es.path], ['x-default', pair.en.path]]) {
      if (!html.includes(`hreflang="${hreflang}" href="${productionConfig.siteUrl}${target}"`)) {
        issues.push(`${pair[lang].path}: missing hreflang ${hreflang} -> ${target}`);
      }
    }
  }
}

if (!fs.existsSync(path.join(distDir, 'llms.txt'))) {
  issues.push('llms.txt: missing from dist');
}

if (issues.length > 0) {
  throw new Error(
    `Production artifact verification failed:\n${issues.map((issue) => `  - ${issue}`).join('\n')}`
  );
}

console.log(`Verified ${pages.length} pages, sitemap lastmod/hreflang and production metadata in dist/.`);
