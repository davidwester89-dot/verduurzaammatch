import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
execSync('node build.mjs', { stdio: 'ignore' });
const h = readFileSync('dist/index.html', 'utf8');
const main = h.slice(h.indexOf('<main'), h.indexOf('</main>')).replace(/\u00a0/g, ' '); // bedragen staan met een vaste spatie
test('home: uitgebreid, ISDE 2027 definitief (RVO), FAQ zichtbaar + FAQPage, bronnen', () => {
  assert.ok(main.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length >= 600);
  assert.ok(main.includes('Voor 2027 staan de wijzigingen vast: ze zijn op 27 november 2026 in de Staatscourant gepubliceerd. Het bedrag voor lucht-waterwarmtepompen daalt dan van € 225 naar € 120 per kW.'));
  assert.ok(main.includes('Andere warmtepompen houden hetzelfde bedrag per kW.'));
  assert.ok(!main.includes('voorstel van RVO'));
  assert.ok(!main.includes('gaat waarschijnlijk omlaag'));
  assert.ok(main.includes('href="https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2027"'));
  const ld = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const faq = ld.find((x) => x['@type'] === 'FAQPage');
  assert.ok(faq && faq.mainEntity.length === 4);
  for (const q of faq.mainEntity) assert.ok(main.includes(q.name), q.name);
  for (const p of ['/blog/huis-verduurzamen-waar-beginnen/', '/subsidie-isde/', '/isde-2027/', '/blog/energiebespaarlening-warmtefonds/', '/zonnepanelen-na-2027/', '/besparing-berekenen/', '/terugverdientijd-berekenen/', '/verduurzaam-match/']) assert.ok(main.includes(`href="${p}"`), p);
  // 27-12: één blok met partnerknoppen (onder de terugverdientijden), met de partnerzin.
  assert.ok(!/partnerlink/.test(main.replace(/<p class="pnoot">[^<]*<\/p>/g, '')));
  assert.equal((main.match(/class="pnoot"/g) || []).length, 1);
});
