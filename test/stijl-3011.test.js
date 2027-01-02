// Stijl + title/meta 30-11 (checkrapport): nuchtere opening en title=H1, ISDE-bedragen i.p.v. "zie hierboven", zonneboiler-snippet met prijs en subsidie.
import { TAAL0201_TEST, JAAR27_TEST, JAAR27_DAG } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { TAAL31_TEST, TAAL30_TEST, ZOEK26_TEST, BLOG25_TEST, ZOEK21_TEST, TAAL24_TEST, PB11_TEST, PB10_TEST, PB9_TEST, OFFERTEKNOP_TEST, STIJL_PADEN, AEO6_PADEN, AEO6_DAG } from './nuchter-datums-helper.mjs';

execSync('node build.mjs', { stdio: 'ignore' });
const html = (pad) => readFileSync('dist' + (pad === '/' ? '/index.html' : pad + 'index.html'), 'utf8');
const main = (pad) => { const h = html(pad); return h.slice(h.indexOf('<main'), h.indexOf('</main>')); };
const title = (pad) => html(pad).match(/<title>([^<]*)<\/title>/)[1];
const meta = (pad) => html(pad).match(/<meta name="description" content="([^"]*)"/)[1];

const DAG_3011 = '2026-11-30';
const BLOG_HUB = '2026-12-18'; // 18-12: /blog/ volgt de nieuwste post (partnerblog energiedirect). Was 2026-12-11 // 11-12: /blog/ volgt de nieuwste post (partnerblog Huisassist). Was 2026-12-10 // 10-12: /blog/ volgt de nieuwste post (partnerblog P1). Was 2026-12-09 // 9-12: /blog/ volgt de nieuwste post (partnerblog Essent). Was // 6-12: kaarttekst energiebespaarlening (SEO/AEO-ronde). Was 2026-12-05 // /blog/ volgt de nieuwste post (energiecontract-zonnepanelen-2027, 5-12)
// '/' is op 2-12 opnieuw herzien (homevolgorde zoals BoekhoudMatch); die datum test home-volgorde-0212.
const GEWIJZIGD = ['/blog/huis-verduurzamen-waar-beginnen/', '/blog/zonneboiler-kosten/', '/blog/'];

test('stijl 30-11: title en meta, zonder hype of een dode "hierboven"', () => {
  const hv = '/blog/huis-verduurzamen-waar-beginnen/';
  assert.equal(title(hv), 'Huis verduurzamen: waar beginnen? Welke maatregel eerst');
  assert.match(html(hv), /<h1>Huis verduurzamen: waar beginnen en welke maatregel eerst\?<\/h1>/);
  assert.equal(meta(hv), 'Eerst isoleren en ventileren, daarna een (hybride) warmtepomp, zonnepanelen als aanvulling. Volgens Milieu Centraal, met kosten en subsidie per stap.');
  assert.ok(meta(hv).length >= 120 && meta(hv).length <= 155, 'meta huis ' + meta(hv).length);
  assert.match(main(hv), /Eerst isoleren en ventileren, daarna een \(hybride\) warmtepomp, zonnepanelen als aanvulling\. Die volgorde volgt Milieu Centraal\. Hieronder staan de kosten en de subsidie per stap\./);
  assert.doesNotMatch(html(hv), /slimste\b|iedereen roept|Gelukkig is de basis/i);

  const zb = '/blog/zonneboiler-kosten/';
  assert.equal(title(zb), 'Wat kost een zonneboiler? Prijs 2027: € 4.100' /* zoekronde 21-12: GSC 'wat kost een zonneboiler' */);
  assert.ok(title(zb).length < 60, title(zb));
  assert.equal(meta(zb), 'Wat kost een zonneboiler in 2027? Voor 3 personen ongeveer € 4.100 inclusief installatie en ongeveer € 1.200 ISDE. Met subsidie terug in 13 tot 16 jaar.');
  assert.ok(meta(zb).length >= 120 && meta(zb).length <= 155, 'meta zonneboiler ' + meta(zb).length);
  assert.match(html(zb), /<h1>Wat kost een zonneboiler in 2027\? Prijs, subsidie en terugverdientijd<\/h1>/ /* zoekronde 21-12 */);
  assert.match(main(zb), /een zonneboiler voor 3 personen kost ongeveer € 4\.100 inclusief installatie, en je krijgt zo'n € 1\.200 subsidie/);

  const home = main('/').replace(/\u00a0/g, ' ');
  assert.match(home, /Voor lucht-waterwarmtepompen daalde het bedrag van € 225 naar € 120 per kW\. Er kwam een bonus van € 200 voor slimme warmtepompen bij/);
  assert.doesNotMatch(home, /hierboven/i);
  assert.match(home, /href="\/isde-2027\/"/);
  assert.equal(title('/'), 'Huis verduurzamen: wat eerst? | VerduurzaamMatch');
});

test('stijl 30-11: dateModified, zichtbare stempel en lastmod op gewijzigde pagina\'s; /gidsen/ niet gelift', () => {
  const sm = readSitemap('dist');
  for (const pad of GEWIJZIGD) {
    const DAG = TAAL0201_TEST.has(pad) ? '2027-01-02' /* taalronde 2-1 */ : JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL31_TEST.has(pad) ? '2026-12-31' : TAAL30_TEST.has(pad) ? '2026-12-30' /* taalronde 30-12 */ : ZOEK26_TEST.has(pad) ? '2026-12-26' /* zoekronde 26-12 */ : BLOG25_TEST.has(pad) ? '2026-12-29' /* blogronde 25-12 */ : TAAL24_TEST.has(pad) ? '2026-12-24' /* taalronde 24-12 */ : ZOEK21_TEST.has(pad) ? '2026-12-21' /* zoekronde 21-12 */ : PB11_TEST.has(pad) ? '2026-12-11' /* partnerblog Huisassist 11-12 */ : PB10_TEST.has(pad) ? '2026-12-10' /* partnerblog P1 10-12 */ : PB9_TEST.has(pad) ? '2026-12-09' /* partnerblog Essent 9-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : pad === '/blog/' ? BLOG_HUB : AEO6_PADEN.has(pad) ? AEO6_DAG : DAG_3011;
    assert.equal(STIJL_PADEN.has(pad), false, pad + ' blijft niet op de 17-11-pin');
    const f = dateFields(html(pad));
    assert.equal(f.visible, DAG, pad + ': zichtbaar');
    assert.equal(sm.get(pad), DAG, pad + ': sitemap');
    assert.ok(f.ld.includes(DAG), pad + ': dateModified ' + f.ld.join('/'));
    for (const d of [...f.ld, ...f.og]) assert.equal(d, DAG, pad + ': ' + d);
  }
  assert.equal(sm.get('/gidsen/'), JAAR27_DAG);
  assert.equal(dateFields(html('/gidsen/')).visible, JAAR27_DAG);
});
