// Zoekronde 26-12: titels op gezochte woorden en vragen uit Search Console, met FAQPage gelijk aan de zichtbare tekst.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MAATREGELEN } from '../src/lib/maatregelen.js';
import { ISDE_ISOLATIE } from '../src/lib/rekenen.js';

const html = (pad) => readFileSync(`dist${pad}index.html`, 'utf8');
const faq = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).filter((j) => j['@type'] === 'FAQPage');
const eur = (n) => '€\u00a0' + n.toLocaleString('nl-NL');

test('zoekronde 26-12: elke pagina heeft één FAQPage en de gezochte vraag staat ook zichtbaar', () => {
  for (const [pad, vraag] of [
    ['/vloerisolatie-kosten/', 'Wat kost vloerisolatie per m²?'],
    ['/isde-subsidie-berekenen/', 'Hoeveel ISDE-subsidie kan ik krijgen?'],
    ['/blog/huis-isoleren-kosten/', 'Hoeveel kost het isoleren van een tussenwoning en hoeveel subsidie krijg ik?'],
    ['/blog/huis-verduurzamen-waar-beginnen/', 'Wat is de goedkoopste eerste stap om mijn woning te verduurzamen?'],
  ]) {
    const h = html(pad); const f = faq(h);
    assert.equal(f.length, 1, pad);
    assert.ok(f[0].mainEntity.some((q) => q.name === vraag), pad);
    const zichtbaar = h.replace(/<script[\s\S]*?<\/script>/g, '');
    for (const q of f[0].mainEntity) assert.ok(zichtbaar.includes(q.name.replaceAll("'", '&#39;')) || zichtbaar.includes(q.name), pad + ': ' + q.name);
  }
});

test('zoekronde 26-12: vloer per m² klopt met de bedragen in maatregelen.js en blijft rond € 45', () => {
  const h = html('/vloerisolatie-kosten/'); const m = MAATREGELEN.vloer;
  for (const w of Object.keys(m.kosten)) {
    if (!m.subsidie[w]) continue;
    const perM2 = Math.round(m.kosten[w] / (m.subsidie[w] / ISDE_ISOLATIE.vloer.perM2));
    assert.ok(Math.abs(perM2 - 45) <= 2, `${w}: ${perM2}`);
    assert.ok(h.includes(`<td>${eur(perM2)}</td>`), w);
  }
});

test('zoekronde 26-12: totaal per woning in huis isoleren kosten is de som van dak, spouw en vloer', () => {
  const h = html('/blog/huis-isoleren-kosten/');
  const { dak, spouw, vloer } = MAATREGELEN;
  for (const w of Object.keys(vloer.kosten)) {
    if (!vloer.subsidie[w]) continue;
    const kosten = dak.kosten[w] + spouw.kosten[w] + vloer.kosten[w];
    const isde = 2 * (dak.subsidie[w] + spouw.subsidie[w] + vloer.subsidie[w]);
    assert.ok(h.includes(`<td>${eur(kosten)}</td><td>${eur(isde)}</td><td>${eur(kosten - isde)}</td>`), `${w}: ${kosten} ${isde}`);
  }
});
