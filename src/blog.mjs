import { readdirSync, existsSync } from 'node:fs';
import { AUTEUR } from './auteurs.mjs';
import { SITE, esc, ORG, AUTHOR } from './layout.mjs';
const DIR = new URL('../content/blog/', import.meta.url);
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.mjs')) : [];
export const POSTS = (await Promise.all(files.map(async (f) => (await import(new URL(f, DIR))).default)))
  .sort((a, b) => b.date.localeCompare(a.date));
const datum = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const cta = `<div class="offerte"><h3>Welke stap past bij jouw huis?</h3><p>Vijf vragen, direct advies met kosten en terugverdientijd.</p><a class="btn sun" href="/verduurzaam-match/">Doe de VerduurzaamMatch</a></div>`;
// Zichtbare vragen en FAQPage uit dezelfde lijst, zodat de tekst niet uit elkaar loopt.
const faqBlock = (faq) => (faq?.length ? `<h2>Veelgestelde vragen</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}` : '');
const withFaq = (body, faq) => {
  const block = faqBlock(faq);
  if (!block) return body;
  const marker = '<h2>Bronnen</h2>';
  const i = body.lastIndexOf(marker);
  return i >= 0 ? body.slice(0, i) + block + body.slice(i) : body + block;
};
const faqSchema = (faq) => (faq?.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []);
export const blogPages = POSTS.map((b) => ({
  path: `/blog/${b.slug}/`, title: b.title, h1: b.h1 || b.title, crumb: b.h1 || b.title, description: b.description, og: b.image || 'home',
  parents: [['/blog/', 'Blog']], navPath: '/blog/', ogType: 'article', lastmod: b.updated || b.date, article: { date: b.date, updated: b.updated || b.date },
  stamp: { checked: b.checked || null, updated: b.updated || b.date },
  schema: [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: b.title, description: b.description, mainEntityOfPage: `${SITE.domain}/blog/${b.slug}/`, image: `${SITE.domain}/og/${b.image || 'home'}.png`, datePublished: b.date, dateModified: b.updated || b.date, author: AUTHOR, publisher: ORG, inLanguage: 'nl' }, ...faqSchema(b.faq)],
  body: `<article><h1>${esc(b.h1 || b.title)}</h1>${b.image ? `<div class="hero-img"><img src="/img/${b.image}-1200.webp" srcset="/img/${b.image}-600.webp 600w, /img/${b.image}-1200.webp 1200w" sizes="(max-width:760px) 100vw, 740px" width="1200" height="630" alt="${esc(b.alt || b.title)}" fetchpriority="high"></div>` : ''}<p class="src">Door ${AUTEUR} · ${datum(b.date)}</p>${withFaq(b.body, b.faq)}${cta}</article>`,
}));
// Hubdatum volgt de eigen body (stijlbesluit 10-11). Kaarten tonen publicatiedatum, titel en meta:
// een latere post-body tilt /blog/ niet, gewijzigde kaarttekst wel. Laatste eigen kaarttekst: 2026-11-30
// (title/meta van huis-verduurzamen-waar-beginnen en zonneboiler-kosten). 6-12: meta energiebespaarlening-warmtefonds.
const nieuwstePublicatie = POSTS.length ? POSTS.map((b) => b.date).sort().at(-1) : undefined;
const HUB_TEKST = '2026-12-06';
const hubDatum = [nieuwstePublicatie, POSTS.length ? HUB_TEKST : undefined].filter(Boolean).sort().at(-1);
export const blogHub = {
  path: '/blog/', title: 'Verduurzamen nieuws en subsidie | VerduurzaamMatch', h1: 'Blog', crumb: 'Blog', og: 'home', lastmod: hubDatum, stamp: hubDatum ? { updated: hubDatum } : null, noindex: POSTS.length === 0,
  description: 'Wekelijks nieuws en uitleg over isoleren, warmtepompen, zonnepanelen, thuisbatterijen en subsidie zoals de ISDE.',
  // L7: dateModified = lastmod = zichtbare stempel. Eigen kaarttekst 30-11 is nieuwer dan de nieuwste publicatiedatum.
  schema: POSTS.length ? [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Blog', url: `${SITE.domain}/blog/`, dateModified: hubDatum, publisher: ORG, inLanguage: 'nl' }] : [],
  body: `<h1>Blog</h1>${POSTS.length ? `<div class="grid">${POSTS.map((b, i) => `<a class="card link" href="/blog/${b.slug}/">${b.image ? `<img src="/img/${b.image}-600.webp" width="600" height="315" alt="${esc(b.alt || b.title)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>` : ''}<h2 class="h3">${esc(b.title)}</h2><p>${datum(b.date)} · ${esc(b.description)}</p></a>`).join('')}</div>` : '<p>Binnenkort verschijnt hier elke week een nieuw artikel. Lees intussen de <a href="/gidsen/">gidsen</a>.</p>'}`,
};
