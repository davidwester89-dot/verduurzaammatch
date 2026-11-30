// Cookiemuur en Google Analytics 4. Doet niets als er geen Metings-ID is (data-ga op <body> ontbreekt).
// gtag.js wordt pas geladen na "Accepteren". De muur staat in de layout; dit script bedient hem.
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
const site = document.getElementById('site');
let returnFocus = null;

function lockPage(on) {
  document.documentElement.classList.toggle('consent-known', !on);
  if (site) { if (on) site.setAttribute('inert', ''); else site.removeAttribute('inert'); }
  if (wall) wall.hidden = !on;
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

function focusables() {
  return [...wall.querySelectorAll('a[href], button:not([disabled])')];
}

function onKey(e) {
  if (!wall || wall.hidden) return;
  if (e.key === 'Escape') {
    // Eerste bezoek: niet sluiten zonder keuze. Na een keuze (opnieuw geopend) mag Escape wel.
    if (consent.choice()) { e.preventDefault(); close(); }
    return;
  }
  if (e.key !== 'Tab') return;
  const f = focusables();
  if (!f.length) return;
  const first = f[0];
  const last = f[f.length - 1];
  const active = document.activeElement;
  if (!wall.contains(active)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
  if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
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
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent-open], a[data-vendor], a[data-tool]');
    if (!t) return;
    if (t.matches('[data-consent-open]')) { e.preventDefault(); open(true); return; }
    if (t.dataset.vendor) track('vendor_click', { vendor: t.dataset.vendor, page: location.pathname, position: t.dataset.pos, cta_type: t.dataset.cta });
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
