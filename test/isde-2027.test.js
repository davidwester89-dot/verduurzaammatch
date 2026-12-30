// 30-12: /isde-2027/ toont alle bedragen; ze moeten gelijk zijn aan de rekentool en aan RVO / Staatscourant 2026, 40906.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('/isde-2027/: alle bedragen, voorbeelden en vragen', () => {
  const h = readFileSync('dist/isde-2027/index.html', 'utf8').replace(/\u00a0/g, ' ');
  for (const [n, a, b] of [['Spouwmuur', '€ 5,25', '€ 6'], ['Dak', '€ 16,25', '€ 16,25'], ['Vloer', '€ 5,50', '€ 5,50'], ['Hr++-glas', '€ 25', '€ 30'], ['Triple- of vacuümglas in nieuwe kozijnen', '€ 111', '€ 55']]) assert.ok(h.includes(`<td>${n}</td><td>${a}</td><td>${b}</td>`), n);
  assert.ok(h.includes('<strong>€ 1.955</strong>')); // rekenvoorbeeld RVO
  assert.ok(h.includes('<strong>€ 1.095</strong>')); // 2 × (50 × 6 + 45 × 5,50)
  const faq = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1])).find((x) => x['@type'] === 'FAQPage');
  for (const q of faq.mainEntity) assert.ok(h.includes(`<h3>${q.name}</h3>`), q.name);
});
