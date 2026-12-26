// Post-build prerender: one HTML file per React route with full metadata
// (title, description, Open Graph, Twitter, JSON-LD) plus crawlable fallback
// content inside #root. The SPA bundle then takes over in the browser.
//
// Exported legacy story pages under public/myth/<slug>/ and
// public/modern-india/ramanujan-legacy/ are copied by Vite untouched and are
// deliberately NOT in this route list, so prerender never overwrites them.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const shell = readFileSync(join(dist, 'index.html'), 'utf8');

const scriptMatch = shell.match(/<script type="module"[^>]*src="([^"]+)"/);
const cssMatch = shell.match(/<link rel="stylesheet"[^>]*href="([^"]+)"/);
const scriptTag = scriptMatch ? `<script type="module" src="${scriptMatch[1]}"></script>` : '';
const cssTag = cssMatch ? `<link rel="stylesheet" href="${cssMatch[1]}" />` : '';

// Canonical origin: set SITE_URL in Netlify once the domain is known.
const SITE = (process.env.SITE_URL || 'https://characterlab.net').replace(/\/$/, '');
const OG_IMAGE = `${SITE}/images/ramanujan/character-design.webp`;

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Private /jobs/ + /contests/ boards: same JSON the React pages render,
// baked into the prerendered HTML as fallback so the content is present
// before JS runs. Leads only on /jobs/, contests only on /contests/.
const jobsData = JSON.parse(readFileSync(join(root, 'src/jobs-data.json'), 'utf8'));
const jobsFallback = `
<h2>Job leads</h2>
<ul>
${jobsData.jobLeads.map((l) => `<li><a href="${esc(l.url)}">${esc(l.title)} — ${esc(l.company)}</a> · ${esc(l.location)}${l.pay ? ` · ${esc(l.pay)}` : ''}${l.deadlineLabel ? ` · Deadline: ${esc(l.deadlineLabel)}` : ''}<br />${esc(l.why)}</li>`).join('\n')}
</ul>
<p><a href="/contests/">Art contests</a> · Last updated ${esc(jobsData.lastUpdated)}.</p>`;
const contestsFallback = `
<h2>Art deadlines</h2>
<ul>
${[...jobsData.artDeadlines].sort((a, b) => a.deadline.localeCompare(b.deadline)).map((d) => `<li><a href="${esc(d.url)}">${esc(d.name)}</a> · Deadline: ${esc(d.deadlineLabel)}<br />${esc(d.detail)}</li>`).join('\n')}
</ul>
<p><a href="/jobs/">Job leads</a> · Last updated ${esc(jobsData.lastUpdated)}.</p>`;

const modern = [
  ['ramanujan', 'Ramanujan, after the slate', 'Do not draw a genius. Draw the cost of seeing: seated triangle, slate rectangle, chalk-blackened elbow. Story, character sheet and Draw This Week outcomes.'],
  ['sawai-jai-singh-ii', 'Sawai Jai Singh II, the city as calculator', 'Giant stone observatory instruments that measure the sky by shadow — Character Lab, Modern India: Science & Research.'],
  ['jagadish-chandra-bose', 'Jagadish Chandra Bose, instruments that listen', 'Plant pulse, wireless signals and a leaf wired to a needle — Character Lab, Modern India: Science & Research.'],
  ['prafulla-chandra-ray', 'Prafulla Chandra Ray, the teacher who built an industry', 'Chemistry, students and Bengal Chemicals: a founder silhouette — Character Lab, Modern India: Science & Research.'],
  ['satyendra-nath-bose', 'Satyendra Nath Bose, counting light together', 'Bose-Einstein statistics and photons in chorus — Character Lab, Modern India: Science & Research.'],
  ['c-v-raman', 'C. V. Raman, why the sea is blue', 'Scattered light and the Raman effect — Character Lab, Modern India: Science & Research.'],
  ['kamala-sohonie', 'Kamala Sohonie, the door that opened a crack', 'Biochemistry, nutrition and the first Indian woman PhD in science — Character Lab, Modern India: Science & Research.'],
  ['vikram-sarabhai', 'Vikram Sarabhai, institutions that launch', 'Space, ISRO and institution-building — Character Lab, Modern India: Science & Research.'],
];

const routes = [
  { path: '/', title: 'Character Lab — Stories after the famous moment', description: 'Character Lab for illustrators, concept and game artists: Indian myth and modern science figures redesigned after the famous moment — silhouette, motif, palette, ability kit, set piece and Draw This Week challenges. Myth complete, Science & Research current, Indian Film next.', heading: 'Stories after the famous moment.', type: 'WebSite' },
  { path: '/modern-india/', title: 'Modern India: Science & Research — Character Lab', description: 'Current phase: Ramanujan, Jai Singh II, Jagadish Chandra Bose, Prafulla Chandra Ray, Satyendra Nath Bose, C. V. Raman, Kamala Sohonie and Vikram Sarabhai. Indian Film is the next phase.', heading: 'Modern India: Science & Research', type: 'CollectionPage' },
  ...modern.map(([slug, title, description]) => ({
    path: `/modern-india/${slug}/`, title: `${title} — Character Lab`, description,
    heading: title, type: 'Article', image: slug === 'ramanujan' ? OG_IMAGE : undefined,
  })),
  { path: '/myth/', title: 'Myth archive — Character Lab', description: 'Nine myth figures after the climax: Prahlada, Ashwatthama, Parashurama, Hanuman, Mahabali, Markandeya, Jambavan, Nachiketa and Parikshit, with full story pages.', heading: 'Myth archive', type: 'CollectionPage' },
  { path: '/challenge/', title: 'Draw This Week: Thumbnail the elbow — Character Lab', description: 'Romi’s three Ramanujan challenge outcomes with honest critique, posting Dec 25 and 29, 2026 and Jan 2, 2027. Hemanth’s outcome slot is open.', heading: 'Beat Romi’s outcomes.', type: 'WebPage' },
  { path: '/upcoming/sent/', title: 'Pick sent — Character Lab', description: 'Your Character Lab pick was received.', heading: 'Pick sent — thank you.', type: 'WebPage' },
  { path: '/upcoming/', title: 'Upcoming figures — Character Lab', description: 'The proposed Modern India roster 02–08 plus alternates. Pick a favourite, suggest a swap.', heading: 'Upcoming figures', type: 'WebPage' },
  { path: '/about/', title: 'About — Character Lab', description: 'A public portfolio built for Hemanth to own: AI-assisted design studies, cited sources, and guardrails for real people and myth variants.', heading: 'A portfolio that grows one figure at a time.', type: 'AboutPage' },
  // Private/unlisted boards for Hemanth: noindex, excluded from sitemap,
  // disallowed in robots.txt, linked from nowhere on the public site
  // (only cross-linked to each other).
  { path: '/jobs/', title: 'Jobs board — Character Lab', description: 'Private board.', heading: 'Job leads.', type: 'WebPage', private: true, fallback: `<p>Private board — fresh job leads, updated weekly.</p>${jobsFallback}` },
  { path: '/contests/', title: 'Contests board — Character Lab', description: 'Private board.', heading: 'Art contests.', type: 'WebPage', private: true, fallback: `<p>Private board — art contests and deadlines, updated weekly.</p>${contestsFallback}` },
];

function page({ path, title, description, heading, type, image, private: isPrivate, fallback }) {
  const url = `${SITE}${path}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    headline: heading,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: 'Character Lab', url: `${SITE}/` },
    ...(image ? { image } : {}),
  };
  const headMeta = isPrivate
    ? `<meta name="robots" content="noindex, nofollow" />`
    : `<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${esc(url)}" />
<meta property="og:type" content="${type === 'Article' ? 'article' : 'website'}" />
<meta property="og:site_name" content="Character Lab" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(url)}" />
<meta property="og:image" content="${esc(image || OG_IMAGE)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${esc(image || OG_IMAGE)}" />
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  const fallbackBody = isPrivate
    ? fallback
    : `<p>${esc(description)}</p>
<p><a href="/">Home</a> · <a href="/modern-india/">Modern India</a> · <a href="/myth/">Myth archive</a> · <a href="/challenge/">Challenge</a></p>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
${headMeta}
<link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#26221a" />
${cssTag}
</head>
<body>
<div id="root"><main style="font-family:Georgia,serif;max-width:720px;margin:4rem auto;padding:0 1.5rem">
<p style="font-family:Arial;letter-spacing:.16em;text-transform:uppercase;color:#b33a2b;font-weight:700;font-size:12px">Character Lab</p>
<h1>${esc(heading)}</h1>
${fallbackBody}
</main></div>
<form name="character-lab-pick" method="POST" action="/upcoming/sent/" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
<input type="hidden" name="form-name" value="character-lab-pick" /><input name="bot-field" />
<input name="favourite-figure" /><input name="swap-suggestion" /><textarea name="message"></textarea>
</form>
${scriptTag}
</body>
</html>
`;
}

for (const route of routes) {
  const out = route.path === '/' ? join(dist, 'index.html') : join(dist, route.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(route));
}

const legacy = [
  '/myth/prahlada/', '/myth/ashwatthama/', '/myth/parashurama/', '/myth/hanuman/',
  '/myth/mahabali/', '/myth/markandeya/', '/myth/jambavan/', '/myth/nachiketa/',
  '/myth/parikshit/', '/modern-india/ramanujan-legacy/',
];
for (const p of legacy) {
  if (!existsSync(join(dist, p, 'index.html'))) {
    console.error(`prerender: MISSING exported legacy page ${p} — check public/ copy`);
    process.exitCode = 1;
  }
}

const urls = [...routes.filter((r) => !r.private).map((r) => r.path), ...legacy];
writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n') +
  `\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /jobs/\nDisallow: /contests/\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`prerender: wrote ${routes.length} routes + sitemap.xml (${urls.length} urls) + robots.txt`);
