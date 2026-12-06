import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
execSync('node build.mjs', { stdio: 'ignore' });
const r = (p) => readFileSync('dist' + p, 'utf8');
test('geen noindex behalve 404, canonicals aanwezig', () => {
  const h = r('/index.html'); assert.ok(!h.includes('noindex')); assert.ok(h.includes('<link rel="canonical" href="https://verduurzaammatch.nl/">'));
  assert.ok(r('/404.html').includes('noindex'));
});
test('H1 home = tagline, logo geen H1', () => { const h = r('/index.html'); assert.match(h, /<p class="brand">Verduurzaam<b>Match<\/b>\.nl<\/p><h1 class="tagline">Verduurzamen\? Begin bij de juiste stap\.<\/h1>/); assert.equal((h.match(/<h1[\s>]/g) || []).length, 1); });
test('titels < 60 tekens', () => { for (const p of ['/index.html', '/verduurzaam-match/index.html', '/subsidie-isde/index.html', '/spouwmuurisolatie-kosten/index.html', '/dakisolatie-kosten/index.html', '/vloerisolatie-kosten/index.html', '/hybride-warmtepomp-kosten/index.html', '/zonnepanelen-na-2027/index.html']) { const t = r(p).match(/<title>(.*?)<\/title>/)[1]; assert.ok(t.length < 60, `${p}: ${t}`); } });
test('sitemap, robots, CNAME', () => { assert.ok(r('/sitemap.xml').includes('/spouwmuurisolatie-kosten/')); assert.ok(r('/robots.txt').includes('Sitemap:')); assert.equal(r('/CNAME').trim(), 'verduurzaammatch.nl'); });
test('netwerkfooter: alle zustersites, niet deze site, geen goodfellas of vanlangenart', () => {
  const h = r('/index.html');
  const net = h.slice(h.indexOf('<div class="net">'), h.indexOf('</footer>'));
  const want = [
    ['https://boekhoudmatch.nl/', 'Boekhoud<b>Match</b>.nl', 'Boekhoudprogramma kiezen'],
    ['https://shopmatch.nl/', 'Shop<b>Match</b>.nl', 'Webshopplatform kiezen'],
    ['https://warmtepompenmatch.nl/', 'Warmtepompen<b>Match</b>.nl', 'Warmtepomp kiezen'],
    ['https://thuisaccumatch.nl/', 'Thuisaccu<b>Match</b>.nl', 'Thuisaccu kiezen'],
    ['https://kassamatch.nl/', 'Kassa<b>Match</b>.nl', 'Kassasysteem kiezen'],
    ['https://toolmatch.nl/', 'Tool<b>Match</b>.nl', 'AI-tools kiezen'],
    ['https://simracingmatch.com/', 'Simracing<b>Match</b>.com', 'Simrace-setup kiezen'],
  ];
  assert.ok(net.startsWith('<div class="net"><p class="fh">Ook van ons</p>'));
  for (const [url, logo, wat] of want) assert.ok(net.includes(`<li><a href="${url}">${logo}</a> <span>· ${wat}</span></li>`), url);
  assert.equal((net.match(/<li>/g) || []).length, want.length);
  assert.ok(!net.includes('verduurzaammatch.nl'));
  assert.ok(!/rel=/.test(net));
  assert.ok(!/goodfellas/i.test(h));
  assert.ok(!/vanlangenart/i.test(h));
  const deep = r('/spouwmuurisolatie-kosten/index.html');
  assert.ok(deep.includes(net.slice(0, net.indexOf('</div>') + 6)));
});
test('geen GA zonder ID, en og-afbeeldingen bestaan', () => { assert.ok(!r('/index.html').includes('gtag/js')); assert.ok(r('/index.html').includes('data-ga="G-RE5YBMSK4D"')); for (const s of ['home', 'match', 'subsidie-isde', 'spouwmuurisolatie-kosten']) assert.ok(existsSync(`dist/og/${s}.png`)); });
test('met GA_ID: consent-script en CSP, geen gtag.js in HTML', () => {
  const h = execSync(`node --input-type=module -e "const {layout}=await import('./src/layout.mjs');const P=await import('./src/pages.mjs');process.stdout.write(layout(P.home))"`, { env: { ...process.env, GA_ID: 'G-TEST1234' } }).toString();
  assert.ok(h.includes('/js/consent.js')); assert.ok(h.includes('data-ga="G-TEST1234"')); assert.ok(!h.includes('gtag/js'));
});
test('blog: index bestaat, posts in sitemap, hub alleen geïndexeerd met posts', async () => {
  const { POSTS } = await import('../src/blog.mjs');
  const hub = r('/blog/index.html'); const sm = r('/sitemap.xml');
  if (POSTS.length) { assert.ok(!hub.includes('noindex')); assert.ok(sm.includes('/blog/</loc>')); for (const b of POSTS) { assert.ok(sm.includes(`/blog/${b.slug}/`)); assert.ok(b.title.length < 60, b.title); assert.ok(existsSync(`dist/blog/${b.slug}/index.html`)); } }
  else { assert.ok(hub.includes('noindex')); assert.ok(!sm.includes('/blog/')); }
});
test('nergens Dave West in de build', () => { const out = execSync('grep -rli "dave west" dist || true').toString().trim(); assert.equal(out, ''); });
test('thuisbatterij-terugverdienen: doorverwijzing naar ThuisaccuMatch, niet in sitemap, geen interne links', () => {
  const to = 'https://thuisaccumatch.nl/thuisaccu-terugverdientijd/';
  const h = r('/thuisbatterij-terugverdienen/index.html');
  assert.ok(h.includes(`<meta http-equiv="refresh" content="0; url=${to}">`));
  assert.ok(h.includes(`<link rel="canonical" href="${to}">`));
  assert.ok(!h.includes('<meta name="robots" content="noindex">')); // audit 6-12: geen noindex, Google leest refresh 0 als 301
  assert.ok(h.includes(`<a href="${to}">`));
  assert.ok(!r('/sitemap.xml').includes('thuisbatterij-terugverdienen'));
  for (const p of ['/index.html', '/gidsen/index.html', '/vergelijken/index.html', '/blog/huis-verduurzamen-waar-beginnen/index.html']) assert.ok(!r(p).includes('href="/thuisbatterij-terugverdienen/"'), p);
});
test('hybride-warmtepomp-kosten: verhuisd naar WarmtepompenMatch, niet in sitemap, geen interne links', () => {
  const to = 'https://warmtepompenmatch.nl/hybride-warmtepomp-kosten/';
  const h = r('/hybride-warmtepomp-kosten/index.html');
  assert.ok(h.includes(`<meta http-equiv="refresh" content="0; url=${to}">`));
  assert.ok(h.includes(`<link rel="canonical" href="${to}">`));
  assert.ok(!h.includes('<meta name="robots" content="noindex">')); // audit 6-12: geen noindex, Google leest refresh 0 als 301
  assert.ok(!r('/sitemap.xml').includes('hybride-warmtepomp-kosten'));
  for (const p of ['/index.html', '/gidsen/index.html', '/isde-2027/index.html', '/rekentools/index.html', '/blog/huis-verduurzamen-waar-beginnen/index.html', '/blog/energiebespaarlening-warmtefonds/index.html']) assert.ok(!r(p).includes('href="/hybride-warmtepomp-kosten/"'), p);
});
