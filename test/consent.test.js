import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import {
  createConsent, readConsent, saveConsent, clearGaCookies, cleanUrl, cleanParams, CONSENT_KEY, CONSENT_VERSION,
} from '../src/lib/consent.js';

const ID = 'G-TEST12345';
const memStore = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), m }; };
/** Nep-document met een simpele cookiejar: een cookie met expires in het verleden wordt verwijderd. */
function fakeDoc(cookies = {}) {
  const jar = new Map(Object.entries(cookies));
  const writes = [];
  return {
    referrer: 'https://boekhoudmatch.nl/zzp-netto-inkomen/?omzet=85000',
    jar,
    writes,
    get cookie() { return [...jar].map(([k, v]) => `${k}=${v}`).join('; '); },
    set cookie(s) {
      writes.push(s);
      const [nv, ...attrs] = s.split(';');
      const i = nv.indexOf('=');
      const n = (i < 0 ? nv : nv.slice(0, i)).trim();
      const v = i < 0 ? '' : nv.slice(i + 1);
      if (attrs.some((a) => /expires=Thu, 01 Jan 1970/.test(a))) jar.delete(n); else jar.set(n, v);
    },
  };
}
function setup({ gaId = ID, store = memStore(), cookies = {}, now = new Date('2026-10-09T12:00:00Z') } = {}) {
  const loads = [];
  const atLoad = [];
  const win = { location: { href: 'https://boekhoudmatch.nl/zzp-uurtarief/?omzet=85000&kosten=5000#x' } };
  const doc = fakeDoc(cookies);
  const c = createConsent({
    gaId, storage: store, doc, win, hostname: 'boekhoudmatch.nl', now: () => now,
    load: (src) => { atLoad.push([...win.dataLayer].map((a) => [...a])); loads.push(src); },
  });
  return { c, loads, atLoad, win, doc, store };
}
const cookieOf = (doc) => doc.writes.find((s) => s.startsWith(`${CONSENT_KEY}=`));
const GA_COOKIES = { _ga: 'GA1.1.123.456', _ga_TEST12345: 'GS1.1.789', other: 'keep' };

test('zonder keuze: melding tonen, gtag.js niet laden, geen events', () => {
  const { c, loads, win } = setup();
  assert.equal(c.init(), true);
  assert.equal(loads.length, 0);
  assert.equal(c.loaded, false);
  assert.equal(c.track('quiz_start', {}), false);
  assert.equal(win.dataLayer, undefined);
});

test('accepteren: gtag.js wordt pas dan geladen, met privacy-instellingen en zonder invoer uit de URL', () => {
  const { c, loads, atLoad, win, store } = setup();
  c.init();
  c.accept();
  assert.deepEqual(loads, [`https://www.googletagmanager.com/gtag/js?id=${ID}`]);
  const saved = JSON.parse(store.getItem(CONSENT_KEY));
  assert.equal(saved.v, CONSENT_VERSION);
  assert.equal(saved.choice, 'granted');
  assert.equal(saved.date, '2026-10-09T12:00:00.000Z');
  const cfg = win.dataLayer.map((a) => [...a]).find((a) => a[0] === 'config');
  assert.equal(cfg[1], ID);
  assert.equal(cfg[2].allow_google_signals, false);
  assert.equal(cfg[2].allow_ad_personalization_signals, false);
  assert.equal(cfg[2].page_location, 'https://boekhoudmatch.nl/zzp-uurtarief/');
  assert.equal(cfg[2].page_referrer, 'https://boekhoudmatch.nl/zzp-netto-inkomen/');
  assert.ok(win.dataLayer.some((a) => a[0] === 'set' && a[1] === 'ads_data_redaction' && a[2] === true));
  const def = win.dataLayer.find((a) => a[0] === 'consent' && a[1] === 'default');
  assert.equal(def[2].analytics_storage, 'denied');
  assert.equal(def[2].ad_storage, 'denied');
  assert.equal(def[2].ad_user_data, 'denied');
  assert.equal(def[2].ad_personalization, 'denied');
  const upd = [...win.dataLayer].find((a) => a[0] === 'consent' && a[1] === 'update');
  assert.equal(upd[2].analytics_storage, 'granted');
  const snap = atLoad[0];
  const sDef = snap.find((a) => a[0] === 'consent' && a[1] === 'default');
  const sUpd = snap.find((a) => a[0] === 'consent' && a[1] === 'update');
  assert.ok(snap.indexOf(sDef) < snap.indexOf(sUpd), 'update staat vóór het laden van gtag.js');
  assert.equal(sDef[2].analytics_storage, 'denied');
  assert.equal(c.track('vendor_click', { vendor: 'Moneybird', page: '/x/', omzet: 85000 }), true);
  const ev = win.dataLayer.at(-1);
  assert.deepEqual([...ev], ['event', 'vendor_click', { vendor: 'Moneybird', page: '/x/' }]);
  c.accept();
  assert.equal(loads.length, 1, 'script maar één keer laden');
});

test('alleen essentieel: niets laden, keuze bewaard, geen melding meer bij volgende pagina', () => {
  const { c, loads, store, doc } = setup({ cookies: GA_COOKIES });
  c.init();
  c.reject();
  assert.equal(loads.length, 0);
  assert.equal(JSON.parse(store.getItem(CONSENT_KEY)).choice, 'denied');
  const set = cookieOf(doc);
  assert.match(set, /Path=\//);
  assert.match(set, /Max-Age=31536000/);
  assert.match(set, /SameSite=Lax/);
  assert.match(set, /Secure/);
  assert.equal(JSON.parse(decodeURIComponent(set.split(';')[0].slice(CONSENT_KEY.length + 1))).choice, 'denied');
  const next = setup({ store, cookies: GA_COOKIES });
  assert.equal(next.c.init(), false);
  assert.equal(next.loads.length, 0);
  assert.deepEqual([...next.doc.jar.keys()].sort(), [CONSENT_KEY, 'other'].sort(), 'oude _ga-cookies worden gewist, de keuze-cookie blijft');
});

test('eerdere toestemming: volgende pagina laadt GA direct, zonder melding', () => {
  const store = memStore();
  saveConsent(store, 'granted', new Date('2026-09-01T00:00:00Z'));
  const { c, loads } = setup({ store });
  assert.equal(c.init(), false);
  assert.equal(loads.length, 1);
});

test('intrekken: GA stopt, _ga-cookies weg, geen events meer', () => {
  const { c, win, doc } = setup({ cookies: GA_COOKIES });
  c.init();
  c.accept();
  c.reject();
  assert.equal(win[`ga-disable-${ID}`], true);
  assert.deepEqual([...doc.jar.keys()].sort(), [CONSENT_KEY, 'other'].sort());
  assert.equal(JSON.parse(decodeURIComponent(doc.jar.get(CONSENT_KEY))).choice, 'denied');
  assert.ok(win.dataLayer.some((a) => a[0] === 'consent' && a[1] === 'update' && a[2].analytics_storage === 'denied'));
  const n = win.dataLayer.length;
  assert.equal(c.track('quiz_start', {}), false);
  assert.equal(win.dataLayer.length, n);
  c.accept();
  assert.equal(win[`ga-disable-${ID}`], false, 'opnieuw toestaan werkt weer');
  assert.equal(c.track('quiz_start', {}), true);
});

test('keuze verloopt na 12 maanden en bij een nieuwe versie', () => {
  const now = new Date('2026-10-09T12:00:00Z');
  const s1 = memStore();
  saveConsent(s1, 'granted', new Date('2025-10-01T00:00:00Z'));
  assert.equal(readConsent(s1, now), null);
  const s2 = memStore({ [CONSENT_KEY]: JSON.stringify({ v: CONSENT_VERSION - 1, choice: 'granted', date: '2026-10-01T00:00:00Z' }) });
  assert.equal(readConsent(s2, now), null);
  const s3 = memStore({ [CONSENT_KEY]: 'kapot{' });
  assert.equal(readConsent(s3, now), null);
  const s4 = memStore({ [CONSENT_KEY]: JSON.stringify({ v: CONSENT_VERSION, choice: 'ja', date: '2026-10-01T00:00:00Z' }) });
  assert.equal(readConsent(s4, now), null);
  const expired = setup({ store: s1 });
  assert.equal(expired.c.init(), true, 'verlopen: opnieuw vragen');
  assert.equal(expired.loads.length, 0, 'verlopen: niet laden');
});

test('zonder GA_ID: geen melding, niets laden, ook niet na accept', () => {
  for (const gaId of ['', 'UA-123', 'G-']) {
    const { c, loads } = setup({ gaId });
    assert.equal(c.enabled, false);
    assert.equal(c.init(), false);
    c.accept();
    assert.equal(loads.length, 0);
    assert.equal(c.track('quiz_start'), false);
  }
});

test('localStorage geblokkeerd: geen crash, niet laden zonder klik, cookie wel gezet', () => {
  const store = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  const { c, loads, doc } = setup({ store });
  assert.equal(c.init(), true);
  assert.equal(loads.length, 0);
  c.accept();
  assert.equal(loads.length, 1);
  assert.match(cookieOf(doc), /SameSite=Lax/);
});

test('keuze uit localStorage of cookie; de ander mag ontbreken', () => {
  const now = new Date('2026-10-09T12:00:00Z');
  const granted = JSON.stringify({ v: CONSENT_VERSION, choice: 'granted', date: '2026-10-01T00:00:00.000Z' });
  const denied = JSON.stringify({ v: CONSENT_VERSION, choice: 'denied', date: '2026-10-02T00:00:00.000Z' });
  const old = JSON.stringify({ v: CONSENT_VERSION - 1, choice: 'granted', date: '2026-10-01T00:00:00.000Z' });
  assert.equal(readConsent(memStore({ [CONSENT_KEY]: granted }), now, '').choice, 'granted');
  assert.equal(readConsent(memStore(), now, `${CONSENT_KEY}=${encodeURIComponent(denied)}`).choice, 'denied');
  assert.equal(readConsent(memStore({ [CONSENT_KEY]: granted }), now, `${CONSENT_KEY}=${encodeURIComponent(denied)}`).choice, 'granted');
  assert.equal(readConsent(memStore({ [CONSENT_KEY]: old }), now, `${CONSENT_KEY}=${encodeURIComponent(denied)}`).choice, 'denied');
  assert.equal(readConsent(memStore({ [CONSENT_KEY]: old }), now, ''), null);
});

test('geldige cookie zonder localStorage geldt, en vult localStorage aan', () => {
  const raw = encodeURIComponent(JSON.stringify({ v: CONSENT_VERSION, choice: 'denied', date: '2026-09-01T00:00:00.000Z' }));
  const store = memStore();
  const { c, loads } = setup({ store, cookies: { [CONSENT_KEY]: raw } });
  assert.equal(c.init(), false);
  assert.equal(loads.length, 0);
  assert.equal(JSON.parse(store.getItem(CONSENT_KEY)).choice, 'denied');
  const granted = encodeURIComponent(JSON.stringify({ v: CONSENT_VERSION, choice: 'granted', date: '2026-09-01T00:00:00.000Z' }));
  const g = setup({ cookies: { [CONSENT_KEY]: granted } });
  assert.equal(g.c.init(), false);
  assert.equal(g.loads.length, 1);
});

test('head-stub met consent default denied wordt niet overschreven door een granted default', () => {
  const { c, win, loads } = setup();
  win.dataLayer = [];
  function gtag() { win.dataLayer.push(arguments); }
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  c.accept();
  const defaults = [...win.dataLayer].filter((a) => a[0] === 'consent' && a[1] === 'default');
  assert.equal(defaults.length, 1);
  assert.equal(defaults[0][2].analytics_storage, 'denied');
  assert.equal([...win.dataLayer].find((a) => a[0] === 'consent' && a[1] === 'update')[2].analytics_storage, 'granted');
  assert.equal(loads.length, 1);
});

test('hulpfuncties: cookies wissen op subdomein, URL en parameters opschonen', () => {
  const doc = fakeDoc({ _ga: '1', _gid: '2', _gat_x: '3', _ga_ABC: '4', bm: '5' });
  const writes = [];
  const spy = { get cookie() { return doc.cookie; }, set cookie(v) { writes.push(v); doc.cookie = v; } };
  assert.deepEqual(clearGaCookies(spy, 'www.boekhoudmatch.nl').sort(), ['_ga', '_ga_ABC', '_gat_x', '_gid']);
  assert.ok(writes.some((w) => w.includes('domain=.boekhoudmatch.nl')));
  assert.ok(writes.some((w) => w.includes('domain=.www.boekhoudmatch.nl')));
  assert.deepEqual([...doc.jar.keys()], ['bm']);
  assert.equal(cleanUrl('https://boekhoudmatch.nl/a/?omzet=1#b'), 'https://boekhoudmatch.nl/a/');
  assert.equal(cleanUrl(''), '');
  assert.deepEqual(cleanParams({ vendor: 'x'.repeat(150), inkomen: 50000, leeg: '' }), { vendor: 'x'.repeat(100) });
});

// Gebouwde HTML: met lege GA_ID geen spoor van Google; met ID de muur en de consent-stub, geen gtag.js.
const render = (gaId) => execFileSync(process.execPath, ['--input-type=module', '-e', `
  const { layout } = await import('./src/layout.mjs');
  const S = await import('./src/pages.mjs');
  process.stdout.write(layout(S.home) + '\\n@@@\\n' + layout(S.privacy));
`], { env: { ...process.env, GA_ID: gaId }, cwd: new URL('..', import.meta.url) }).toString();

test('cookiemuur in de layout: dialoog, twee knoppen, consent default denied, geen gtag.js', () => {
  const [home, privacy] = render(ID).split('\n@@@\n');
  assert.match(home, /class="needs-consent"/);
  assert.match(home, /id="site" inert/);
  assert.match(home, /role="dialog"/);
  assert.match(home, /aria-modal="true"/);
  assert.match(home, /aria-labelledby="consent-brand consent-title"/);
  const dialog = home.slice(home.indexOf('id="consent"'), home.indexOf('class="consent-status"'));
  const headerLogo = home.slice(home.indexOf('<header'), home.indexOf('</header>')).match(/<svg viewBox="0 0 40 40"[\s\S]*?<\/svg>/)[0];
  assert.ok(dialog.includes(headerLogo), 'dialoog toont het headerlogo');
  assert.match(dialog, /id="consent-brand"[\s\S]*Verduurzaam<b>Match<\/b>/);
  assert.match(home, /<button type="button" class="consent-btn" data-c="yes">Accepteren<\/button>/);
  assert.match(home, /<button type="button" class="consent-btn essential" data-c="no">Alleen essentieel<\/button>/);
  assert.match(home, /href="\/privacy\/#cookies"/);
  assert.doesNotMatch(home, /Weigeren/);
  assert.doesNotMatch(home, /gtag\/js/);
  assert.match(home, /analytics_storage:'denied'/);
  assert.match(home, /ad_storage:'denied'/);
  assert.match(home, /ad_user_data:'denied'/);
  assert.match(home, /ad_personalization:'denied'/);
  assert.doesNotMatch(home, /analytics_storage:'granted'/);
  assert.match(home, /\.consent-btn\{[^}]*min-height:48px[^}]*min-width:140px/);
  assert.doesNotMatch(home, /consent-btn\[data-c=no\]\{background/);
  assert.doesNotMatch(home, /body\.has-consent\{[^}]*padding/);
  for (const body of home.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const hash = createHash('sha256').update(body[1]).digest('base64');
    assert.ok(home.includes(`'sha256-${hash}'`), 'CSP-hash ontbreekt');
  }
  assert.match(privacy, /"dateModified":"2026-11-30"/);
  assert.match(privacy, /datetime="2026-11-30"/);
  assert.match(privacy, /Alleen essentieel/);
  assert.match(privacy, /\(cookie\)/);
  assert.doesNotMatch(privacy, /geen cookie/);
  assert.doesNotMatch(privacy, /geweigerd/);
});

test('zonder GA_ID: geen muur, geen consent-stub, geen Google', () => {
  const [home] = render('').split('\n@@@\n');
  assert.doesNotMatch(home, /role="dialog"/);
  assert.doesNotMatch(home, /class="needs-consent"/);
  assert.doesNotMatch(home, /id="site" inert/);
  assert.doesNotMatch(home, /googletagmanager/);
  assert.doesNotMatch(home, /analytics_storage/);
  assert.doesNotMatch(home, /<script>/);
});

test('schone URL ook via gtag set, zodat latere hits geen invoer meesturen', () => {
  const { c, win } = setup();
  c.init();
  c.accept();
  const set = win.dataLayer.map((a) => [...a]).find((a) => a[0] === 'set' && typeof a[1] === 'object');
  assert.equal(set[1].page_location, 'https://boekhoudmatch.nl/zzp-uurtarief/');
  assert.equal(set[1].page_referrer, 'https://boekhoudmatch.nl/zzp-netto-inkomen/');
});

