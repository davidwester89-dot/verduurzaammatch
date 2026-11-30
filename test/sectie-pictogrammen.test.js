// Pictogram in elke tweekoloms-sectie (.wrap.narrow): onderwerp via de slug/trefwoord-tabel, decoratief SVG, geen animatie bij reduced-motion.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pictogramId, pictogramSvg, metPictogrammen, leesSecties, PICTO_IDS } from '../src/sectie-pictogrammen.mjs';

const CSS = readFileSync(new URL('../src/assets/css/style.css', import.meta.url), 'utf8');

/** Inhoud van elk @media (prefers-reduced-motion: reduce)-blok, ook na de CSS-minifier. */
function reduceBlocks(css) {
  const out = [];
  const re = /@media[^{]*prefers-reduced-motion:\s*reduce[^{]*\{/g;
  let m;
  while ((m = re.exec(css))) {
    let depth = 1;
    let i = m.index + m[0].length;
    const start = i;
    while (i < css.length && depth) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') depth--;
      i++;
    }
    out.push(css.slice(start, i - 1));
  }
  return out;
}

test('trefwoord- en slug-tabel kiest het pictogram, anders het huis', () => {
  const cases = [
    ['Huis verduurzamen in 4 stappen', 'stappen'],
    ['stappenplan', 'stappen'],
    ['Wat kost verduurzamen en wat levert het op?', 'kosten'],
    ['kosten', 'kosten'],
    ['Subsidie: ISDE in 2026 en wat er in 2027 verandert', 'subsidie'],
    ['isde', 'subsidie'],
    ['Geen spaargeld? De Energiebespaarlening', 'lening'],
    ['warmtefonds', 'lening'],
    ['Zonnepanelen na de salderingsregeling', 'zon'],
    ['zonnepanelen', 'zon'],
    ['Hybride warmtepomp', 'warmtepomp'],
    ['Thuisaccu terugverdienen', 'accu'],
    ['thuisbatterij', 'accu'],
    ['Spouwmuurisolatie', 'isolatie'],
    ['zonneboiler', 'zonneboiler'],
    ['Ventilatie in huis', 'ventilatie'],
    ['Hr++ glas', 'glas'],
    ['Iets onbekends over de tuin', 'huis'],
  ];
  for (const [kop, id] of cases) assert.equal(pictogramId(kop), id, kop);
  for (const id of PICTO_IDS) assert.match(pictogramSvg(id), new RegExp(`sec-ico-${id}`));
});

test('elke h2 in .wrap.narrow krijgt een decoratief SVG, ook bij een geneste div', () => {
  const html = metPictogrammen(`<section><div class="wrap narrow">
<h2>Huis verduurzamen in 4 stappen</h2><p>Eerst kijken.</p>
<h2>Subsidie: ISDE</h2><p>Geld terug.</p><div class="tbl"><table><tr><td>1</td></tr></table></div>
<h2>Iets onbekends over de tuin</h2><p>Valt terug.</p>
</div></section><div class="wrap"><h2>Geen kolom</h2></div>`);
  const secs = leesSecties(html);
  assert.deepEqual(secs.map((s) => s.id), ['stappen', 'subsidie', 'huis']);
  assert.match(html, /<div class="wrap"><h2>Geen kolom<\/h2><\/div>/);
  assert.match(html, /<div class="tbl"><table><tr><td>1<\/td><\/tr><\/table><\/div>/);
  for (const s of secs) {
    assert.equal(s.svgs.length, 1, s.heading);
    assert.match(s.svgs[0], /aria-hidden="true"/);
    assert.match(s.svgs[0], /focusable="false"/);
    assert.match(s.svgs[0], /width="64"/);
    assert.match(s.svgs[0], /height="64"/);
    assert.equal(s.id, pictogramId(s.heading));
  }
  assert.equal(metPictogrammen(html), html, 'tweede keer verandert niets');
});

test('reduced-motion zet elke pictogram-animatie uit', () => {
  const blok = reduceBlocks(CSS).find((b) => b.includes('.sec-ico'));
  assert.ok(blok, 'reduced-motion-blok voor .sec-ico ontbreekt');
  assert.match(blok, /animation:\s*none/);
  const used = new Set();
  for (const id of PICTO_IDS) {
    for (const cls of pictogramSvg(id).matchAll(/class="([^"]+)"/g)) {
      for (const name of cls[1].split(/\s+/)) if (/^ani-(?!d)/.test(name)) used.add(name);
    }
  }
  assert.ok(used.size >= 4, [...used].join(','));
  for (const name of used) assert.match(blok, new RegExp(`\\.${name}\\b`), name);
});

execSync('node build.mjs', { stdio: 'ignore' });

function htmlFiles(dir, base = dir) {
  const out = [];
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory()) out.push(...htmlFiles(p, base));
    else if (name.name.endsWith('.html')) out.push(p.slice(base.length));
  }
  return out;
}

test('elke gebouwde tweekoloms-sectie heeft een pictogram bij de h2', () => {
  const pages = [];
  for (const file of htmlFiles('dist')) {
    const html = readFileSync('dist' + file, 'utf8');
    if (!html.includes('class="wrap narrow"')) continue;
    const foot = html.slice(html.lastIndexOf('<footer'));
    assert.equal(foot.includes('sec-ico'), false, file);
    const secs = leesSecties(html);
    assert.ok(secs.length > 0, file);
    for (const s of secs) {
      assert.equal(s.svgs.length, 1, `${file} ${s.heading}`);
      assert.match(s.svgs[0], /aria-hidden="true"/);
      assert.match(s.svgs[0], /focusable="false"/);
      assert.equal(s.id, pictogramId(s.heading), s.heading);
      assert.match(html, new RegExp(`data-picto="${s.id}"[\\s\\S]*?<h2[^>]*>${s.heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    }
    pages.push([file, secs.map((s) => `${s.id}: ${s.heading}`)]);
  }
  assert.deepEqual(pages, [[
    '/index.html',
    [
      'stappen: Huis verduurzamen in 4 stappen',
      'kosten: Wat kost verduurzamen en wat levert het op?',
      'subsidie: Subsidie: ISDE in 2026 en wat er in 2027 verandert',
      'lening: Geen spaargeld? De Energiebespaarlening',
      'zon: Zonnepanelen na de salderingsregeling',
    ],
  ]]);
  const home = readFileSync('dist/index.html', 'utf8');
  const style = home.match(/<style>([\s\S]*?)<\/style>/)[1];
  const blok = reduceBlocks(style).find((b) => b.includes('.sec-ico'));
  assert.ok(blok && /animation:\s*none/.test(blok), blok);
  assert.match(style, /@keyframes sec-float/);
  assert.match(style, /width:64px;height:64px/);
  assert.match(style, /width:160px;height:160px/);
});
