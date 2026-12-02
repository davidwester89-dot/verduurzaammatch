// Audit 20-10-2026 (snelheid-mobiel-ux + beveiliging-juridisch): regressietests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { a11yTabellen } from '../src/layout.mjs';

const pages = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? pages(p) : p.endsWith('.html') ? [p] : []; });

test('a11yTabellen: wrapper focusbaar met label, lege kopcel krijgt tekst', () => {
  const h = a11yTabellen('<div class="tbl"><table><thead><tr><th></th><th>2026</th></tr></thead><tbody><tr><td>a</td><td>b</td></tr></tbody></table></div>');
  assert.match(h, /tabindex="0" role="region" aria-label="Tabel: 2026"/);
  assert.ok(!h.includes('<th></th>'));
});

test('build: privacyblok, tabellen, menu-Escape, cookieknoppen', () => {
  execSync('node build.mjs', { stdio: 'ignore', env: { ...process.env, BASE: '', PREVIEW: '' } });
  const priv = readFileSync('dist/privacy/index.html', 'utf8');
  for (const t of ['Op welke grond?', 'artikel 6 lid 1 sub a AVG', '11.7a Telecommunicatiewet', 'Data Privacy Framework', '2023/1795', '_ga_RE5YBMSK4D', '365 dagen', 'Bewaartermijnen', 'overdraagbaarheid', 'Laatst bijgewerkt', 'Wie is verantwoordelijk?']) assert.ok(priv.includes(t), 'privacy mist: ' + t);
  for (const f of pages('dist')) {
    const s = readFileSync(f, 'utf8');
    if (f.endsWith('.html') && s.includes('<body')) assert.ok(s.includes('<script type="module" src="/js/menu.js"></script>') || /http-equiv="refresh"/.test(s), f + ': menu.js');
    for (const m of s.matchAll(/<div class="(table-wrap|tbl)"[^>]*>\s*<table/g)) assert.match(m[0], /tabindex="0" role="region" aria-label="[^"]+"/, f + ': tabel niet focusbaar');
    assert.ok(!/<th( scope="col")?><\/th>/.test(s), f + ': lege kopcel');
    assert.ok(!/consent-btn\[data-c=no\]\{background/.test(s), f + ': essentiële knop anders gestyled');
    assert.ok(!/body\.has-consent\{[^}]*padding/.test(s), f + ': consent mag de pagina niet omlaag duwen');
    if (s.includes('data-ga=')) {
      // Cookiebanner (2-12-2026), geen muur: geen dialoog, aria-modal of inert; beide knoppen dezelfde class en maat.
      assert.ok(!/role="dialog"|aria-modal|\binert\b/.test(s), f + ': muur-markup');
      assert.match(s, /<button type="button" class="consent-btn" data-c="no">Alleen essentieel<\/button><button type="button" class="consent-btn" data-c="yes">Accepteren<\/button>/, f);
      assert.match(s, /\.consent \.consent-btn\{[^}]*min-height:48px/, f + ': gelijke knopmaat');
      assert.ok(!/\.consent-btn\.essential\{[^}]*(?:min-height|min-width|font-size|padding|display)/.test(s), f + ': essentiële knop wijkt in maat af');
    }
  }
  assert.match(readFileSync('dist/js/menu.js', 'utf8'), /Escape/);
});

test('VM: menuknop, sorteerknoppen 44 px, partnerlinks nofollow', async () => {
  const h = readFileSync('dist/index.html', 'utf8');
  assert.match(h, /<details class="menu"><summary>/);
  assert.match(h, /table\.sort th button\{[^}]*min-height:44px/);
  const { uitgaand } = await import('../src/lib/partnerlinks.js');
  assert.equal(uitgaand('quatt', { quatt: 'https://x' }).rel, 'sponsored nofollow noopener');
});
