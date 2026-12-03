// Cookiebanner en Google Analytics 4. Doet niets als er geen Metings-ID is (data-ga op <body> ontbreekt).
// gtag.js wordt pas geladen na "Accepteren". De banner staat in de layout; dit script bedient hem.
// Logica: ./lib/consent.js (getest).
import { createConsent } from './lib/consent.js';

const body = document.body;
const gaId = body.dataset.ga || '';
let store;
try { store = window.localStorage; } catch { store = { getItem: () => null, setItem() {} }; }

const consent = createConsent({
  gaId, storage: store, doc: document, win: window, hostname: location.hostname,
  load(src) { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); },
});

/** Stuur een event naar Analytics, alleen als de bezoeker toestemming gaf. Geen persoonsgegevens of invoer meegeven. */
export const track = (name, params) => consent.track(name, params);

const TOOLS = { '/verduurzaam-match/': 'verduurzaam_match' };

const wall = document.getElementById('consent');
let returnFocus = null;

function lockPage(on) {
  document.documentElement.classList.toggle('consent-known', !on);
  // Banner, geen muur: niets wordt inert. Alleen ruimte onderaan zodat de footer bereikbaar blijft.
  if (wall) wall.hidden = !on;
  if (on && wall) document.documentElement.style.setProperty('--consent-h', `${wall.offsetHeight}px`);
}

function close() {
  if (!wall) return;
  const wasInside = wall.contains(document.activeElement) || document.activeElement === body;
  lockPage(false);
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  else if (wasInside) {
    const m = document.getElementById('inhoud');
    if (m) { if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); }
  }
  returnFocus = null;
}

function open(focus) {
  if (!wall) return;
  lockPage(true);
  const c = consent.choice();
  wall.querySelectorAll('button[data-c]').forEach((b) => {
    if (!c) b.removeAttribute('aria-pressed');
    else b.setAttribute('aria-pressed', String((b.dataset.c === 'yes' && c === 'granted') || (b.dataset.c === 'no' && c === 'denied')));
  });
  if (focus) {
    returnFocus = document.activeElement;
    const btn = wall.querySelector('button');
    if (btn) btn.focus();
  }
}

function choose(ok) {
  if (ok) consent.accept(); else consent.reject();
  const msg = document.querySelector('.consent-status');
  if (msg) msg.textContent = ok ? 'Bedankt, statistieken staan aan.' : 'Alleen essentiële cookies. Statistieken staan uit.';
  close();
}

function onKey(e) {
  if (!wall || wall.hidden || e.key !== 'Escape') return;
  // Opnieuw geopend (er is al een keuze): Escape sluit. Eerste bezoek: Escape doet niets; de banner blokkeert ook niets.
  if (consent.choice()) { e.preventDefault(); close(); }
}

if (consent.enabled) {
  const show = consent.init();
  if (wall) {
    if (show) open(false);
    else lockPage(false);
    wall.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-c]');
      if (b && wall.contains(b)) choose(b.dataset.c === 'yes');
    });
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', () => { if (!wall.hidden) document.documentElement.style.setProperty('--consent-h', `${wall.offsetHeight}px`); });
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent-open], a[data-vendor], a[data-tool]');
    if (!t) return;
    if (t.matches('[data-consent-open]')) { e.preventDefault(); open(true); return; }
    if (t.dataset.vendor) track('vendor_click', { vendor: t.dataset.vendor, page: location.pathname, position: t.dataset.pos, cta_type: t.dataset.cta });
    // anonieme klikteller (geen cookies/IP; telt ook zonder toestemming): alleen site, pagina en partner
    if (t.dataset.vendor) try { fetch('https://klikteller.matchteller.workers.dev/', { method: 'POST', body: JSON.stringify({ s: 'vm', p: location.pathname, l: t.dataset.vendor }), keepalive: true, credentials: 'omit', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }).catch(function () {}); } catch (err) {}
    if (t.dataset.tool) track('calculator_use', { tool_name: t.dataset.tool });
  });
  const tool = TOOLS[location.pathname];
  const form = document.getElementById('form');
  if (tool && form) {
    let used = false;
    const once = (e) => { if (used || !e.isTrusted) return; used = true; track('calculator_use', { tool_name: tool }); };
    form.addEventListener('input', once);
    form.addEventListener('change', once);
    form.addEventListener('click', (e) => { if (e.target.closest('button')) once(e); });
  }
}
