// Nachtrun 29-12: rekensommen op zonnestroomboiler en Essent kloppen met hun uitgangspunten; rente Warmtefonds staat maar op één pagina.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GEMEENTEN } from '../src/gemeenten-data.mjs';
import { ISDE_ISOLATIE } from '../src/lib/rekenen.js';

const html = (pad) => readFileSync(`dist${pad}index.html`, 'utf8');
const eur = (n) => '€ ' + n.toLocaleString('nl-NL');

test('nacht 29-12: terugverdientijd zonnestroomboiler = prijs / (0,1 m³ gas x € 1,37 - 1,25 cent)', () => {
  const h = html('/blog/zonnestroomboiler/').replaceAll('\u00a0', ' ');
  for (const [kwh, label] of [[600, '€ 75'], [1000, '€ 125'], [1350, '€ 168']]) {
    const b = kwh * (0.1 * 1.37 - 0.0125);
    assert.ok(Math.abs(b - Number(label.slice(2))) <= 0.5, `${kwh}: ${b}`);
    assert.ok(h.includes(`<td>${label}</td><td>${Math.round(2895 / b)} jaar</td><td>${Math.round(3600 / b)} jaar</td>`), String(kwh));
  }
});

test('nacht 29-12: Essent per m² en ISDE kloppen', () => {
  const h = html('/blog/spouwmuurisolatie-essent/').replaceAll('\u00a0', ' ');
  for (const m2 of [40, 60, 100]) assert.ok(h.includes(`<td>${eur(m2 * 15)}</td><td>${eur(m2 * 30)}</td><td>${eur(m2 * ISDE_ISOLATIE.spouw.perM2)}</td>`), String(m2));
});

test('nacht 29-12: gemeentepagina\'s noemen geen rentepercentage van het Warmtefonds dat per maand wijzigt', () => {
  for (const g of GEMEENTEN) assert.doesNotMatch(html(`/subsidie-per-gemeente/${g.slug}/`), /4,32%|4,77%/, g.slug);
  assert.match(html('/blog/energiebespaarlening-warmtefonds/'), /4,16%[\s\S]*4,57%/);
});
