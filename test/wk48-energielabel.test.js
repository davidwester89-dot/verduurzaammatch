import { TAAL0201_TEST, JAAR27_TEST, JAAR27_DAG } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TAAL31_TEST, TAAL30_TEST, ZOEK26_TEST, BLOG25_TEST, ZOEK21_TEST, TAAL24_TEST, PB11_TEST, PB10_TEST, OFFERTEKNOP_TEST, AEO6_PADEN, AEO6_DAG, AUTEUR_TEST } from './nuchter-datums-helper.mjs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
// Wk48 (SEO-briefing 23-11): nieuwe post /blog/energielabel-verbeteren-kosten/, push 26-11; inlink vanaf /blog/huis-verduurzamen-waar-beginnen/.
const html = (pad) => readFileSync('dist' + pad + 'index.html', 'utf8');
const P = '/blog/energielabel-verbeteren-kosten/';
test('wk48 energielabel: title, meta, byline met auteursnaam (Person)', () => {
  const h = html(P);
  const title = h.match(/<title>([^<]*)<\/title>/)[1];
  assert.ok(title.startsWith('Energielabel verbeteren: kosten per maatregel en per stap'));
  const meta = h.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(meta.length >= 120 && meta.length <= 155, 'meta ' + meta.length);
  assert.match(h, /Door (Linda Smit|Ruud Mulder|Femke de Boer) /);
  assert.match(h, /"author":\{"@type":"Person"/);
  assert.doesNotMatch(h, /Redactie/);
  assert.doesNotMatch(h, /reddit/i);
  assert.match(h, /href="\/verduurzaam-match\/"/);
});
test('wk48 energielabel: L7 26-11 op de nieuwe post; bronpost en /blog/ later op 30-11', () => {
  const sm = readSitemap('dist');
  const f = dateFields(html(P));
  const dagP = TAAL0201_TEST.has(P) ? '2027-01-02' : JAAR27_TEST.has(P) ? JAAR27_DAG : AUTEUR_TEST.has(P) ? '2026-12-06' /* auteursnamen 6-12 */ : '2026-11-26';
  assert.equal(f.visible, dagP, P + ': zichtbaar');
  assert.equal(sm.get(P), dagP, P + ': sitemap');
  for (const d of [...f.ld, ...f.og]) assert.equal(d, dagP, P + ': dateModified');
  // Stijlronde 30-11 herschrijft de bronpost en de kaarttekst op /blog/; die eigen wijziging draagt de pushdatum.
  for (const pad of ['/blog/huis-verduurzamen-waar-beginnen/', '/blog/']) {
    const want = TAAL0201_TEST.has(pad) ? '2027-01-02' : JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL31_TEST.has(pad) ? '2026-12-31' : TAAL30_TEST.has(pad) ? '2026-12-30' /* taalronde 30-12 */ : ZOEK26_TEST.has(pad) ? '2026-12-26' /* zoekronde 26-12 */ : BLOG25_TEST.has(pad) ? '2026-12-29' /* blogronde 25-12 */ : TAAL24_TEST.has(pad) ? '2026-12-24' /* taalronde 24-12 */ : ZOEK21_TEST.has(pad) ? '2026-12-21' /* zoekronde 21-12 */ : PB11_TEST.has(pad) ? '2026-12-11' /* partnerblog Huisassist 11-12 */ : PB10_TEST.has(pad) ? '2026-12-10' /* partnerblog P1 10-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : pad === '/blog/' ? '2026-12-18' /* nieuwste post 18-12 */ : AEO6_PADEN.has(pad) ? AEO6_DAG : '2026-11-30';
    const g = dateFields(html(pad));
    assert.equal(g.visible, want, pad + ': zichtbaar');
    assert.equal(sm.get(pad), want, pad + ': sitemap');
    for (const d of [...g.ld, ...g.og]) assert.equal(d, want, pad + ': dateModified');
  }
  assert.match(html('/blog/huis-verduurzamen-waar-beginnen/'), /Wat een beter label kost, lees je in <a href="\/blog\/energielabel-verbeteren-kosten\/">energielabel verbeteren: kosten<\/a>\./);
});
test('wk48 energielabel: bedragen gelijk aan de eigen kostenpagina\'s', () => {
  const h = html(P).replace(/\u00a0/g, ' ');
  const pillar = html('/blog/huis-isoleren-kosten/').replace(/\u00a0/g, ' ');
  for (const b of ['€ 800 (subsidie € 200)', '€ 6.000 (subsidie € 850)', '€ 2.150 (subsidie € 260)', '€ 2.700 (subsidie € 700)', '€ 10.000 (subsidie € 1.500)', '€ 4.200 (subsidie € 500)', '€ 4.700']) {
    assert.ok(h.includes(b), 'post mist ' + b); assert.ok(pillar.includes(b), 'pillar mist ' + b);
  }
});
