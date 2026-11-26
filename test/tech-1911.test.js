import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
// Techronde 19-11 (SC): inlinks naar /blog/huis-isoleren-kosten/ en /blog/warmtepomp-of-isolatie-eerst/, push 25-11.
const html = (pad) => readFileSync('dist' + pad + 'index.html', 'utf8');
test('techronde 19-11: inlinks in bestaande zinnen, één per bronpagina', () => {
  assert.match(html('/blog/isolatie-offertes-vergelijken/'), /de een noemt een <a href="\/blog\/huis-isoleren-kosten\/">totaalbedrag<\/a>, de ander/);
  assert.match(html('/spouwmuurisolatie-kosten/'), /geldt voor één maatregel; wat meerdere maatregelen samen kosten, zie je bij <a href="\/blog\/huis-isoleren-kosten\/">huis isoleren kosten<\/a>\. Laat je/);
  assert.match(html('/blog/huis-isoleren-kosten/'), /Combineer je isolatie binnen 24 maanden met <a href="\/blog\/warmtepomp-of-isolatie-eerst\/">een warmtepomp<\/a>, dan/);
});
test('techronde 19-11: bronpagina\'s dragen pushdatum 2026-11-25, /blog/ houdt zijn eigen datum', () => {
  const sm = readSitemap('dist');
  for (const [pad, exp] of [['/blog/isolatie-offertes-vergelijken/', '2026-11-25'], ['/blog/huis-isoleren-kosten/', '2026-11-25'], ['/spouwmuurisolatie-kosten/', '2026-12-08']]) {
    const f = dateFields(html(pad));
    assert.equal(f.visible, exp, pad + ': zichtbaar');
    assert.equal(sm.get(pad), exp, pad + ': sitemap');
    for (const d of [...f.ld, ...f.og]) assert.equal(d, exp, pad + ': dateModified');
  }
  // /blog/ volgt de eigen kaarttekst, niet een bronpagina-update. Nieuwste publicatie blijft 26-11; de kaarttitels/meta's
  // zijn op 30-11 eigen body (huis-verduurzamen en zonneboiler), dus de hubdatum is die pushdatum.
  assert.equal(sm.get('/blog/'), '2026-11-30', '/blog/: lastmod');
  assert.equal(dateFields(html('/blog/')).visible, '2026-11-30', '/blog/: zichtbaar');
  assert.equal(dateFields(html('/blog/')).ld[0], '2026-11-30', '/blog/: dateModified');
  assert.equal(sm.get('/gidsen/'), '2026-11-05', '/gidsen/: lastmod (bodyOnlyHub, spouw-update tilt hem niet)');
  assert.equal(dateFields(html('/gidsen/')).visible, '2026-11-05', '/gidsen/: zichtbaar');
});
