import { TAAL0201_TEST, JAAR27_TEST, JAAR27_DAG } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { TAAL31_TEST, ZOEK26_TEST, PB11_TEST, PB9_TEST, OFFERTEKNOP_TEST, AUTEUR_TEST } from './nuchter-datums-helper.mjs';
// Techronde 19-11 (SC): inlinks naar /blog/huis-isoleren-kosten/ en /blog/warmtepomp-of-isolatie-eerst/, push 25-11.
const html = (pad) => readFileSync('dist' + pad + 'index.html', 'utf8');
test('techronde 19-11: inlinks in bestaande zinnen, één per bronpagina', () => {
  assert.match(html('/blog/isolatie-offertes-vergelijken/'), /de een noemt een <a href="\/blog\/huis-isoleren-kosten\/">totaalbedrag<\/a>, de ander/);
  assert.match(html('/spouwmuurisolatie-kosten/'), /geldt voor één maatregel; wat meerdere maatregelen samen kosten, zie je bij <a href="\/blog\/huis-isoleren-kosten\/">huis isoleren kosten<\/a>\. Laat je/);
  assert.match(html('/blog/huis-isoleren-kosten/'), /Combineer je isolatie binnen 24 maanden met <a href="\/blog\/warmtepomp-of-isolatie-eerst\/">een warmtepomp<\/a>, dan/);
});
test('techronde 19-11: bronpagina\'s dragen pushdatum 2026-11-25, /blog/ houdt zijn eigen datum', () => {
  const sm = readSitemap('dist');
  for (const pad of ['/blog/isolatie-offertes-vergelijken/', '/blog/huis-isoleren-kosten/', '/spouwmuurisolatie-kosten/']) {
    const f = dateFields(html(pad));
    // Golf 1 (push 2-12) geeft spouw een eigen bodywijziging; laagongevoelig: minstens 25-11 en overal gelijk.
    const dag = TAAL0201_TEST.has(pad) ? '2027-01-02' /* taalronde 2-1 */ : JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL31_TEST.has(pad) ? '2026-12-31' /* taalronde 31-12 */ : ZOEK26_TEST.has(pad) ? '2026-12-26' /* zoekronde 26-12 */ : pad === '/spouwmuurisolatie-kosten/' ? f.visible : pad === '/blog/isolatie-offertes-vergelijken/' ? '2026-12-22' /* bronlink vernieuwd 22-12 */ : PB11_TEST.has(pad) ? '2026-12-11' /* partnerblog Huisassist 11-12 */ : PB9_TEST.has(pad) ? '2026-12-09' /* partnerblog Essent 9-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : AUTEUR_TEST.has(pad) ? '2026-12-06' /* auteursnamen 6-12 */ : '2026-11-25';
    assert.ok(dag >= '2026-11-25', pad + ': ' + dag);
    assert.equal(f.visible, dag, pad + ': zichtbaar');
    assert.equal(sm.get(pad), dag, pad + ': sitemap');
    for (const d of [...f.ld, ...f.og]) assert.equal(d, dag, pad + ': dateModified');
  }
  // /blog/ volgt de eigen kaarttekst, niet een bronpagina-update. Nieuwste publicatie blijft 26-11; de kaarttitels/meta's
  // zijn op 30-11 eigen body (huis-verduurzamen en zonneboiler), dus de hubdatum is die pushdatum.
  assert.equal(sm.get('/blog/'), JAAR27_DAG, '/blog/: lastmod'); // nieuwste post subsidie-kozijnen 25-12 (was zonnestroomboiler 21-12) (was 18-12) (was kaarttekst 6-12)
  assert.equal(dateFields(html('/blog/')).visible, JAAR27_DAG, '/blog/: zichtbaar');
  assert.equal(dateFields(html('/blog/')).ld[0], JAAR27_DAG, '/blog/: dateModified');
  assert.equal(sm.get('/gidsen/'), JAAR27_DAG, '/gidsen/: lastmod (bodyOnlyHub, spouw-update tilt hem niet)');
  assert.equal(dateFields(html('/gidsen/')).visible, JAAR27_DAG, '/gidsen/: zichtbaar');
});
