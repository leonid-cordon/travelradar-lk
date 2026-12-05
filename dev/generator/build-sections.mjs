// Travel Radar LK — Content Hub v2 / Section Page Generator (Step 2, multilingual)
//
// Usage:  node build-sections.mjs <lang> <section>
//           lang    ∈ keys of LANGS (en, ru, …)
//           section ∈ all | destinations | stay | things-to-do | weather | planning | safety | news
//
// Reads:  assets/data/content-index.<code>.json   (the public runtime artifact from Step 1)
// Writes: <folder>/content/<section>/index.html    (pre-rendered static cards + progressive catalog search)
//
// Articles are NEVER modified. Cards are baked into HTML (visible without JS).
// Reuses existing conventions: body[data-page="content"] + content-index.css,
// #site-header / #site-footer partials via /js/load-header.js. No new CSS file.
// All display text, including localized geography, comes from i18n.mjs.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { LANGS, HUB, pluralGuides } from './i18n.mjs';
import { cardImageAlt } from './card-alt.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const SITE = 'https://travelradarlk.com';
const HERO_IMAGE = '/assets/images/hero/hero-desktop_2400x1350.jpg';


// Structural section metadata (language-invariant): slug + showcase flag.
// All display copy lives in i18n.mjs (LANGS[lang].sections[<key>]).
const STRUCT = {
  all: { slug: '', isShowcase: true },
  destinations: { slug: 'destinations' },
  stay: { slug: 'stay' },
  'things-to-do': { slug: 'things-to-do' },
  weather: { slug: 'weather' },
  planning: { slug: 'planning' },
  safety: { slug: 'safety' },
  news: { slug: 'news' },
};

// ── CLI args ──
const LANG = process.argv[2] || 'en';
const TARGET = process.argv[3] || 'weather';

const lang = LANGS[LANG];
if (!lang) {
  console.error(`FATAL: unknown language "${LANG}" (known: ${Object.keys(LANGS).join(', ')})`);
  process.exit(1);
}
const INDEX_PATH = join(REPO_ROOT, 'assets', 'data', `content-index.${lang.code}.json`);

// Section switcher — fixed order shared by All + every section; labels from i18n.
// For other languages only the labels and the /<folder>/ path prefix change, not
// the order or structure. `news` is part of the switcher like every other section.
const SWITCHER = lang.switcher;

const MONTHS = lang.months;

// ── helpers ──
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rootRel = (url) => url.replace(/^https?:\/\/[^/]+/, '');
const copy = HUB[lang.code];
const geo = (key) => (key && copy.geo[key]) || '';

function renderCard(r, showTopic) {
  const href = `/${lang.folder}/content/${r.slug}`;
  const img = rootRel(r.image);
  const c1 = geo(r.country);
  const c2 = geo(r.destination || r.region);
  const badges = [showTopic ? r.section_label : null, [c1, c2].filter(Boolean).join(' · ')].filter(Boolean)
    .map((b) => `                        <span class="content-category">${esc(b)}</span>`).join('\n');
  return `                <a href="${href}" class="content-card" data-slug="${esc(r.slug)}">
                    <div class="content-image">
                        <img src="${img}" width="1200" height="600" alt="${esc(cardImageAlt(r))}" loading="lazy">
                    </div>
                    <div class="content-body">
${badges}
                        <h3 class="content-title">${esc(r.title)}</h3>
                        <p class="content-excerpt">${esc(r.description)}</p>
                    </div>
                </a>`;
}

// Section switcher markup (same `quick-nav` component as legacy, new v2 items).
// `activeSlug` = cfg.slug ('' for the All showcase) → marks the current tab.
function renderSwitcher(activeSlug) {
  const items = SWITCHER.map((s) => {
    const href = s.slug ? `/${lang.folder}/content/${s.slug}/` : `/${lang.folder}/content/`;
    const isActive = s.slug === activeSlug;
    const cls = `quick-nav-item${isActive ? ' active' : ''}`;
    const cur = isActive ? ' aria-current="page"' : '';
    return `                <a href="${href}" class="${cls}" data-hub-link${cur}>${esc(s.label)}</a>`;
  }).join('\n');
  return `    <!-- Section switcher -->
    <section class="quick-nav">
        <div class="container">
            <nav class="quick-nav-list" aria-label="${esc(lang.ui.sectionsAria)}">
${items}
            </nav>
            <p class="hub-scroll-hint">${esc(copy.scroll)}</p>
        </div>
    </section>

`;
}


function renderControls(cfg) {
  const available = new Set(index.records.flatMap(r => r.catalog_directions));
  const options = Object.keys(copy.geo).filter(key => available.has(key))
    .map(key => '<option value="' + key + '">' + esc(copy.geo[key]) + '</option>').join('');
  const scope = cfg.isShowcase ? copy.allScope : copy.scope + ' «' + cfg.label + '»';
  return `<section class="content-section hub-top" data-content-hub data-lang="${lang.code}" data-section="${TARGET}" data-index="/assets/data/content-index.${lang.code}.json">
    <div class="container">
      <nav class="hub-guides" aria-label="${esc(copy.guides)}">${['mexico','dominican-republic','caribbean'].map((key,i) => '<a href="/' + lang.folder + '/' + key + '/">' + esc(copy.hubs[i]) + '</a>').join('')}</nav>
      <div class="hub-controls" hidden>
        <p id="hub-scope" class="hub-scope">${esc(scope)}</p>
        <form role="search" aria-labelledby="hub-scope" class="hub-form">
          <div class="hub-search"><label for="hub-query">${esc(copy.search)}</label><input id="hub-query" type="search" maxlength="200" autocomplete="off" placeholder="${esc(copy.placeholder)}" aria-describedby="hub-scope"></div>
          <button type="button" class="hub-filter-toggle" aria-expanded="false" aria-controls="hub-direction-panel">${esc(copy.filters)}</button>
          <div id="hub-direction-panel" class="hub-direction"><label for="hub-direction">${esc(copy.direction)}</label><select id="hub-direction"><option value="">${esc(copy.all)}</option>${options}</select></div>
        </form>
      </div>
      <p class="hub-fallback" hidden>${esc(copy.fallback)}</p>
    </div>
  </section>`;
}
function renderResults(cfg) {
  return `<div class="hub-results" hidden>
    <div class="hub-result-line"><p role="status" aria-live="polite" aria-atomic="true"></p><span class="hub-order"></span></div>
    <div class="hub-active-row"><div class="hub-active"></div><button type="button" class="hub-reset">${esc(copy.reset)}</button></div>
    <a class="hub-general" hidden href="#hub-direction=generic"></a>
  </div>
  <div class="hub-empty" hidden><h2>${esc(copy.empty)}</h2><p>${esc(copy.emptyHelp)}</p><div class="hub-empty-actions"><button type="button">${esc(copy.clearDirection)}</button>${cfg.isShowcase ? '' : '<a data-hub-link href="/' + lang.folder + '/content/">' + esc(copy.allContent) + '</a>'}</div></div>`;
}

function renderPage(cfg, recs) {
  // sort: featured desc, then date_published desc
  recs = [...recs].sort((a, b) =>
    (b.featured - a.featured) ||
    (a.date_published < b.date_published ? 1 : a.date_published > b.date_published ? -1 : 0));

  const count = recs.length;
  const maxMod = recs.reduce((m, r) => (r.date_modified > m ? r.date_modified : m), recs[0].date_modified);
  const [y, mo] = maxMod.split('-');
  const metaLine = `${count} ${pluralGuides(lang.code, count)} • ${lang.ui.updated} ${MONTHS[+mo - 1]} ${y}`;

  const url = cfg.isShowcase ? `${SITE}/${lang.folder}/content/` : `${SITE}/${lang.folder}/content/${cfg.slug}/`;
  const heroImageAbs = `${SITE}${cfg.heroImage}`;

  const collectionLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://travelradarlk.com#organization',
        name: 'Travel Radar LK',
        alternateName: 'TravelRadar LK',
        url: 'https://travelradarlk.com',
        email: 'contact@travelradarlk.com',
        foundingDate: '2025-11',
        founder: { '@id': 'https://travelradarlk.com#person-leonid-kadantsev' },
        logo: {
          '@type': 'ImageObject',
          '@id': 'https://travelradarlk.com#logo',
          url: 'https://travelradarlk.com/assets/images/brand/travel-radar-lk-logo-512.png',
          width: 512,
          height: 512,
          caption: 'Travel Radar LK Logo'
        },
        image: { '@id': 'https://travelradarlk.com#logo' },
        sameAs: [
          'https://www.pinterest.com/travelradarlk/',
          'https://www.youtube.com/@TravelRadar_LK',
          'https://www.instagram.com/travelradarlk/',
          'https://www.tiktok.com/@travelradarlk'
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'contact@travelradarlk.com',
          contactType: 'customer support',
          availableLanguage: ['English', 'Russian', 'Ukrainian']
        }
      },
      {
        '@type': 'Person',
        '@id': 'https://travelradarlk.com#person-leonid-kadantsev',
        name: 'Leonid Kadantsev',
        url: 'https://travelradarlk.com/en/about#person-leonid-kadantsev',
        image: {
          '@type': 'ImageObject',
          '@id': 'https://travelradarlk.com#person-leonid-image',
          url: 'https://travelradarlk.com/assets/images/about/lk_photo_800x800.jpg',
          width: 800,
          height: 800,
          caption: 'Leonid Kadantsev'
        },
        jobTitle: 'Founder & Lead Researcher',
        worksFor: { '@id': 'https://travelradarlk.com#organization' },
        sameAs: ['https://www.linkedin.com/in/leonid-kadantsev/', 'https://t.me/TravelRadar_LK']
      },
      {
        '@type': 'Person',
        '@id': 'https://travelradarlk.com#person-claire-bennett',
        name: 'Claire Bennett',
        url: 'https://travelradarlk.com/en/about#person-claire-bennett',
        image: {
          '@type': 'ImageObject',
          '@id': 'https://travelradarlk.com#person-claire-bennett-image',
          url: 'https://travelradarlk.com/assets/images/about/cb_photo_800x800.jpg',
          width: 800,
          height: 800,
          caption: 'Claire Bennett'
        },
        jobTitle: 'Regional Expert',
        worksFor: { '@id': 'https://travelradarlk.com#organization' },
        sameAs: ['https://t.me/SoulReaper1715']
      },
      {
        '@type': 'WebSite',
        '@id': 'https://travelradarlk.com#website',
        name: 'Travel Radar LK',
        url: 'https://travelradarlk.com',
        publisher: { '@id': 'https://travelradarlk.com#organization' }
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        name: cfg.ogTitle,
        headline: cfg.ogTitle,
        description: cfg.description,
        url: url,
        inLanguage: lang.inLanguage,
        isPartOf: { '@id': 'https://travelradarlk.com#website' },
        primaryImageOfPage: { '@id': `${url}#primaryimage` }
      },
      {
        '@type': 'ImageObject',
        '@id': `${url}#primaryimage`,
        url: heroImageAbs,
        width: 2400,
        height: 1350,
        caption: cfg.heroAlt || cfg.label
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: cfg.isShowcase
          ? [
              { '@type': 'ListItem', position: 1, name: lang.ui.home, item: `${SITE}/${lang.folder}/` },
              { '@type': 'ListItem', position: 2, name: lang.ui.contentRoot, item: url }
            ]
          : [
              { '@type': 'ListItem', position: 1, name: lang.ui.home, item: `${SITE}/${lang.folder}/` },
              { '@type': 'ListItem', position: 2, name: lang.ui.contentRoot, item: `${SITE}/${lang.folder}/content/` },
              { '@type': 'ListItem', position: 3, name: cfg.label }
            ]
      }
    ]
  };

  // hreflang block (showcase only); empty string keeps thematic sections byte-identical.
  const hreflang = cfg.hreflang
    ? Object.entries(cfg.hreflang).map(([k, v]) => `    <link rel="alternate" hreflang="${k}" href="${v}">`).join('\n') + '\n'
    : '';

  // Breadcrumb trail (premium capsule): showcase is 2-level (Home › Content); sections are 3-level.
  const breadcrumbNav = cfg.isShowcase
    ? `<div class="premium-breadcrumb-wrapper" style="top: calc(var(--header-height) + clamp(12px, 2vw, 18px)); z-index: 10;">
                <nav aria-label="Breadcrumb">
                    <ol class="premium-breadcrumb">
                        <li>
                            <a href="/${lang.folder}/">
                                <svg class="breadcrumb-icon" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"></path></svg>
                                ${esc(lang.ui.home)}
                            </a>
                        </li>
                        <li class="separator" aria-hidden="true"></li>
                        <li class="active" aria-current="page">${esc(cfg.label)}</li>
                    </ol>
                </nav>
            </div>`
    : `<div class="premium-breadcrumb-wrapper" style="top: calc(var(--header-height) + clamp(12px, 2vw, 18px)); z-index: 10;">
                <nav aria-label="Breadcrumb">
                    <ol class="premium-breadcrumb">
                        <li>
                            <a href="/${lang.folder}/">
                                <svg class="breadcrumb-icon" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"></path></svg>
                                ${esc(lang.ui.home)}
                            </a>
                        </li>
                        <li class="separator" aria-hidden="true"></li>
                        <li>
                            <a href="/${lang.folder}/content/">${esc(lang.ui.contentRoot)}</a>
                        </li>
                        <li class="separator" aria-hidden="true"></li>
                        <li class="active" aria-current="page">${esc(cfg.label)}</li>
                    </ol>
                </nav>
            </div>`;

  // back-link is omitted on the showcase (it is the all-content page).
  const backLink = cfg.isShowcase ? '' : `

            <p style="margin:1.8rem 0 0;">
                <a href="/${lang.folder}/content/" data-hub-link style="color:var(--ci-accent);text-decoration:none;font-weight:500;">${esc(lang.ui.backAll)}</a>
            </p>`;

  const switcher = renderSwitcher(cfg.slug);

  const cards = recs.map(r => renderCard(r, cfg.isShowcase)).join('\n\n');

  return `<!DOCTYPE html>
<html lang="${lang.htmlLang}">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- TP-DRIVE:START -->
<script nowprocket data-noptimize="1" data-cfasync="false" data-wpfc-render="false" seraph-accel-crit="1" data-no-defer="1" data-cmp-ab="2">
  (function () {
      var script = document.createElement("script");
      script.async = 1;
      script.setAttribute("data-cmp-ab","2");
      script.src = 'https://emrldtp.cc/NTAxMjcx.js?t=501271';
      document.head.appendChild(script);
  })();
</script>
    <!-- TP-DRIVE:END -->
    <meta name="robots" content="index, follow">
    <meta name="site-base" content="">

    <title>${esc(cfg.titleTag)}</title>
    <meta name="description" content="${esc(cfg.description)}">
    <link rel="canonical" href="${url}">

    <meta property="og:title" content="${esc(cfg.ogTitle)}">
    <meta property="og:description" content="${esc(cfg.description)}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${heroImageAbs}">
    <meta property="og:site_name" content="Travel Radar LK">
    <meta property="og:locale" content="${lang.ogLocale}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(cfg.ogTitle)}">
    <meta name="twitter:description" content="${esc(cfg.description)}">
    <meta name="twitter:image" content="${heroImageAbs}">

    <script type="application/ld+json">
${JSON.stringify(collectionLdGraph, null, 4)}
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400&family=Inter:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap"
        rel="stylesheet">

    <link rel="icon" type="image/x-icon" href="/favicon.ico?v=3">

    <link rel="stylesheet" href="/theme.css">
    <link rel="stylesheet" href="/assets/css/base.css">
    <link rel="stylesheet" href="/assets/css/header.css">
    <link rel="stylesheet" href="/assets/css/footer.css">
    <link rel="stylesheet" href="/assets/css/pages/content-index.css">

    <script>
        (function () {
            let theme = 'dark';
            try { theme = localStorage.getItem('theme') || theme; } catch {}
            document.documentElement.setAttribute('data-theme', theme);
        })();
    </script>
${hreflang}</head>

<body data-page="content">

    <div id="site-header"></div>

    <!-- Hero -->
    <section class="content-hero">
        <div class="hero-image-container">
${breadcrumbNav}
            <img src="${cfg.heroImage}" width="2400" height="1350" alt="${esc(cfg.heroAlt)}" class="hero-image">
            <div class="hero-overlay"></div>

            <div class="container hero-content-wrapper">
                <div class="hero-content">
                    <h1 class="hero-title">${esc(cfg.h1)}</h1>
                    <p class="hero-subtitle">${esc(cfg.subtitle)}</p>
                    <p class="hero-meta" style="margin:.6rem 0 0;font-size:.82rem;font-weight:500;letter-spacing:.03em;color:rgba(255,255,255,.74);">${esc(metaLine)}</p>
                </div>
            </div>
        </div>
    </section>

${renderControls(cfg)}

${switcher}

    <!-- Cards -->
    <section class="content-section">
        <div class="container">
            ${renderResults(cfg)}
            <div class="destinations-grid">
${cards}
            </div>${backLink}
        </div>
    </section>

    <div id="site-footer"></div>

    <script id="hub-copy" type="application/json">${JSON.stringify(copy).replace(/</g, '\\u003c')}</script>
    <script type="module" src="/assets/js/pages/content-hub.js"></script>
    <script src="/js/load-header.js"></script>
</body>

</html>
`;
}

// ── main ──
console.log(`Travel Radar LK — section page generator (lang=${lang.code}, section=${TARGET})\n`);

const struct = STRUCT[TARGET];
const text = lang.sections[TARGET];
if (!struct || !text) { console.error(`FATAL: no section config for "${TARGET}" in lang "${lang.code}"`); process.exit(1); }
const cfg = { ...struct, ...text, heroImage: HERO_IMAGE };

let index;
try { index = JSON.parse(readFileSync(INDEX_PATH, 'utf8')); }
catch (e) { console.error(`FATAL: cannot read content-index.${lang.code}.json (run build-index ${lang.code} first): ${e.message}`); process.exit(1); }

const recs = cfg.isShowcase
  ? index.records.slice()
  : index.records.filter((r) => r.primary_section === TARGET);
if (!recs.length) { console.error(`FATAL: 0 records for section "${TARGET}" in index`); process.exit(1); }

const html = renderPage(cfg, recs);

const outDir = join(REPO_ROOT, lang.folder, 'content', cfg.slug);
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'index.html');
writeFileSync(outPath, html, { encoding: 'utf8' });

// ── self-check ──
const back = readFileSync(outPath, 'utf8');
const cardCount = (back.match(/class="content-card"/g) || []).length;
const expectCanonical = cfg.isShowcase ? `${SITE}/${lang.folder}/content/` : `${SITE}/${lang.folder}/content/${cfg.slug}/`;
const outRel = cfg.isShowcase ? `${lang.folder}/content/index.html` : `${lang.folder}/content/${cfg.slug}/index.html`;
const checks = [
  [cardCount === recs.length, `cards rendered: ${cardCount}/${recs.length}`],
  [back.includes(`<link rel="canonical" href="${expectCanonical}">`), 'canonical present'],
  [back.includes('id="site-header"') && back.includes('id="site-footer"'), 'header/footer placeholders present'],
  [back.includes('data-page="content"'), 'data-page="content" set'],
  [back.includes('/js/load-header.js'), 'partial loader linked'],
  [!cfg.hreflang || (back.match(/rel="alternate" hreflang=/g) || []).length === Object.keys(cfg.hreflang).length, 'hreflang alternates present'],
  [(back.match(/class="quick-nav-item/g) || []).length === SWITCHER.length, `section switcher: ${SWITCHER.length} items`],
  [(back.match(/quick-nav-item active"/g) || []).length === 1, 'section switcher: exactly one active'],
];
const failed = checks.filter(([ok]) => !ok);

console.log(`OK: wrote ${outRel}`);
console.log(`  section: ${cfg.label}`);
console.log(`  records: ${recs.length} (sorted featured→date)`);
for (const [ok, msg] of checks) console.log(`  ${ok ? '✓' : '✗'} ${msg}`);
if (failed.length) { console.error(`FATAL: ${failed.length} self-check(s) failed`); process.exit(1); }
