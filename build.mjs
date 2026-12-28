import { nuchterDatum } from './src/nuchter-datums.mjs';
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { vulAuteur, tilAuteur } from './src/auteurs.mjs';
import { kleedAan } from './src/aankleding.mjs';
import { tilPartnerblog } from './src/partnerblog-lift.mjs';
import { tilTaal } from './src/taalronde-lift.mjs';
import { layout, SITE } from './src/layout.mjs';
import * as P from './src/pages.mjs';
import { blogHub, blogPages } from './src/blog.mjs';
import { toolPages } from './src/tools.mjs';
import { offertePages } from './src/offerte.mjs';
import { gemeenteHub, gemeentePages } from './src/gemeenten.mjs';
import { LEADS, ROUTING, LEADS_PREVIEW } from './src/leads.config.mjs';
import { GEMEENTEN_KORT } from './src/home.mjs';
import { tilOfferteknop, offerteknopHtml } from './src/offerteknop-top.mjs';
const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, p.endsWith('.html') ? kleedAan(vulAuteur(p, s), p.slice(OUT.length).replace(/\\/g, '/').replace(/index\.html$/, '')) : vulAuteur(p, s)); };
export const pages = [P.home, P.quiz, P.subsidie, gemeenteHub, ...gemeentePages, P.isde2027, P.glasisolatie, P.gidsHub, ...P.gidsPages, blogHub, ...blogPages, ...toolPages, ...offertePages, P.over, P.bronnen, P.privacy, P.disclaimer, P.notfound].map(nuchterDatum).map(tilAuteur).map(tilOfferteknop).map(tilPartnerblog).map(tilTaal);
// GitHub Pages kent geen server-side 301: oude URL's krijgen een doorverwijspagina (meta refresh 0 + canonical), buiten de sitemap.
// Geen noindex meer (audit 6-12, keuze Dave): zo leest Google de directe doorverwijzing als 301 en gaan de signalen mee.
export const REDIRECTS = [
  ['/thuisbatterij-terugverdienen/', 'https://thuisaccumatch.nl/thuisaccu-terugverdientijd/', 'Thuisaccu terugverdientijd op ThuisaccuMatch'],
  ['/hybride-warmtepomp-kosten/', 'https://warmtepompenmatch.nl/hybride-warmtepomp-kosten/', 'Hybride warmtepomp kosten op WarmtepompenMatch'],
];
const redirectHtml = (to, label) => `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${to}">
<link rel="canonical" href="${to}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Verhuisd: ${label}</title>
</head>
<body>
<p>Deze pagina is verhuisd. Ga naar <a href="${to}">${label}</a>.</p>
</body>
</html>
`;
for (const [from, to, label] of REDIRECTS) write(join(OUT, from, 'index.html'), redirectHtml(to, label));
for (const p of pages) write(p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html'), offerteknopHtml(p.path, layout(p)));
// Offertemodule uit (geen offertepagina's): offerte.js en offerte-bedankt.js niet publiceren (geen slapende scripts).
const OFFERTE_AAN = offertePages.length > 0;
cpSync('src/assets/js', join(OUT, 'js'), { recursive: true, filter: (p) => OFFERTE_AAN || !/[\\/]offerte(-bedankt)?\.js$/.test(p) });
cpSync('src/lib', join(OUT, 'js/lib'), { recursive: true, filter: (p) => OFFERTE_AAN || !/[\\/]leads\.js$/.test(p) });
// Offertepartners voor de browser (leeg = geen offerteknoppen). Alleen velden die de browser nodig heeft.
if (OFFERTE_AAN) {
  const pub = Object.fromEntries(Object.entries(LEADS).map(([id, x]) => [id, { naam: x.naam, type: x.type, url: x.url, origin: x.origin, privacy: x.privacy, max: x.max, prefill: x.prefill, subidParam: x.subidParam, klaar: x.klaar, script: x.script, product: x.product, producten: x.producten }]));
  write(join(OUT, 'js/lib/leads.config.js'), `// Gegenereerd door build.mjs${LEADS_PREVIEW ? ' (LEADS_PREVIEW)' : ''}. Niet bewerken.\nexport const LEADS = ${JSON.stringify(pub)};\nexport const ROUTING = ${JSON.stringify(ROUTING)};\n`);
}
write(join(OUT, 'js/lib/gemeenten-kort.js'), `// Gegenereerd door build.mjs uit src/gemeenten-data.mjs. Niet bewerken.\nexport const GEMEENTEN = ${JSON.stringify(GEMEENTEN_KORT)};\n`);
cpSync('src/assets/img', join(OUT, 'img'), { recursive: true });
cpSync('src/assets/og', join(OUT, 'og'), { recursive: true });
cpSync('src/assets/icons', OUT, { recursive: true });
cpSync('src/assets/fonts', join(OUT, 'fonts'), { recursive: true });
cpSync('src/root', OUT, { recursive: true });
write(join(OUT, 'CNAME'), 'verduurzaammatch.nl\n');
write(join(OUT, 'google5be727237a44c762.html'), 'google-site-verification: google5be727237a44c762.html');
write(join(OUT, '.nojekyll'), '');
write(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\n# AI-zoekmachines en antwoordmachines zijn welkom\nUser-agent: GPTBot\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: PerplexityBot\nUser-agent: Perplexity-User\nUser-agent: ClaudeBot\nUser-agent: Claude-SearchBot\nUser-agent: Google-Extended\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
write(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `<url><loc>${SITE.domain}${p.path}</loc><lastmod>${p.lastmod || SITE.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${pages.length} pages → ${OUT}/`);
