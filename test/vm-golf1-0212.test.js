import { JAAR27_TEST, JAAR27_DAG } from './nuchter-datums-helper.mjs';
import { OFFERTEKNOP_TEST, PB9_TEST, TAAL25_TEST, TAAL14_TEST } from './nuchter-datums-helper.mjs';
// AEO + CRO Golf 1 (push wo 2-12-2026): alleen spouw- en dakisolatie. Direct antwoord onder de H1 en een note-CTA ernaast.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';

execSync('node build.mjs', { stdio: 'ignore' });
const html = (pad) => readFileSync('dist' + pad + 'index.html', 'utf8');
const main = (pad) => { const h = html(pad).replace(/<!--a-->[\s\S]*?<!--\/a-->/g, ''); /* zonder het beeld van de aankleding (28-12) */ return h.slice(h.indexOf('<main'), h.indexOf('</main>')); };
const GOLF1 = '2026-12-02';
const OFFERTE_3_12 = '2026-12-06'; // 6-12: offerteblok korte route. // 4-12: offerteformulier Slimster actief op spouw, dak, vloer en glas

test('golf 1: spouw en dak hebben een direct antwoord van 40 tot 60 woorden en een note-CTA naar match en ISDE-rekenhulp', () => {
  for (const [pad, label] of [['/spouwmuurisolatie-kosten/', 'Direct checken'], ['/dakisolatie-kosten/', 'Direct rekenen of kiezen']]) {
    const m = main(pad);
    const lead = m.match(/<p class="lead">([^<]+)<\/p>/);
    assert.ok(lead, pad + ': lead');
    const n = lead[1].split(/\s+/).filter(Boolean).length;
    assert.ok(n >= 40 && n <= 60, pad + ': ' + n + ' woorden');
    const note = m.match(/<p class="lead">[^<]+<\/p>\n<p class="note"><strong>([^<]+):<\/strong>([\s\S]*?)<\/p>/);
    assert.ok(note, pad + ': note-CTA direct onder het lead');
    assert.equal(note[1], label);
    assert.match(note[2], /<a href="\/verduurzaam-match\/">/);
    assert.match(note[2], /<a href="\/isde-subsidie-berekenen\/">/);
    assert.doesNotMatch(note[2], /https?:\/\//, pad + ': geen externe of affiliate-link in de CTA');
  }
  assert.match(main('/spouwmuurisolatie-kosten/'), /€ 800 tot € 2\.700[\s\S]*€ 6 per m²[\s\S]*€ 240 tot € 800/);
  assert.match(main('/dakisolatie-kosten/'), /€ 6\.000 tot € 10\.000[\s\S]*€ 3\.100 tot € 5\.500[\s\S]*€ 17\.000 tot € 40\.000[\s\S]*€ 16,25 per m²/);
});

test('golf 1: alleen spouw en dak gaan naar 2026-12-02; vloer, glas, zonneboiler en hubs blijven staan', () => {
  const sm = readSitemap('dist');
  for (const pad of ['/spouwmuurisolatie-kosten/', '/dakisolatie-kosten/']) {
    const f = dateFields(html(pad));
    // 3-12 (optimalisatieronde): offerteblok op spouw, dak en vloer, datum naar 2026-12-03.
    const want = JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL25_TEST.has(pad) ? '2026-12-25' : TAAL14_TEST.has(pad) ? '2026-12-14' /* taalronde 14-12 */ : PB9_TEST.has(pad) ? '2026-12-09' /* partnerblog Essent 9-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : OFFERTE_3_12;
    assert.equal(f.visible, want, pad);
    assert.equal(sm.get(pad), want, pad);
    for (const d of [...f.ld, ...f.og]) assert.equal(d, want, pad + ' ' + d);
  }
  assert.equal(sm.get('/vloerisolatie-kosten/'), JAAR27_DAG); // zoekronde 26-12, eerder taalronde 23-12; eerder offerteknop 8-12
  assert.equal(sm.get('/glasisolatie-kosten/'), JAAR27_DAG); // 6-12: offerteblok korte route
  assert.equal(sm.get('/blog/zonneboiler-kosten/'), JAAR27_DAG); // zoekronde 21-12 (was 6-12 SEO/AEO-ronde)
  assert.equal(sm.get('/gidsen/'), JAAR27_DAG);
});
