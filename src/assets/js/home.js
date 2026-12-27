// Homepage: de match in vijf schermen, het warmtebeeld, terugverdientijd per woningtype en de gemeentezoeker.
// Zelfde vragen, regels en cijfers als /verduurzaam-match/. De antwoorden blijven in de browser.
import { match, VRAGEN } from './lib/match.js';
import { MAATREGELEN } from './lib/maatregelen.js';
import { geld, jaarBereik, jarenHtml } from './lib/jaren.js';
import { gemeenteTegels, gemeenteTreffers } from './lib/gemeente-tegels.js';
import { PARTNERLINKS, SLIMSTER_OFFERTE, metNoot, uitgaand } from './lib/partnerlinks.js';
import { track } from './consent.js';

const $ = (id) => document.getElementById(id);
const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const druk = (knoppen, aan) => knoppen.forEach((k) => k.setAttribute('aria-pressed', String(k === aan)));

// ---- De match ----
const vak = $('vraag');
const begin = vak.innerHTML;
const IDS = Object.keys(VRAGEN);
let a = {}; let stap = 0;
let gestart = false; let geteld = false;

function vraag() {
  if (!stap) { vak.innerHTML = begin; return; }
  const v = VRAGEN[IDS[stap]];
  vak.innerHTML = `<p class="hero-q-step">Vraag ${stap + 1} van ${IDS.length}</p><div class="hq-balk"><i style="width:${(stap + 1) / IDS.length * 100}%"></i></div>`
    + `<div class="hq-in"><h2 tabindex="-1">${v.label}</h2><div class="hero-q-opts">${(v.volgorde || Object.keys(v.opties)).map((k) => `<button type="button" class="choice" data-v="${k}" aria-pressed="${a[IDS[stap]] === k}"><span class="choice-lbl">${v.opties[k]}</span></button>`).join('')}</div></div>`
    + '<div class="hq-onder"><button type="button" class="linkbtn" data-terug>Vorige vraag</button></div>';
}

/** Offerteknop bij de eerste stap: isolatie en glas via onze offertepagina, warmtepompen via WarmtepompenMatch, zonnepanelen via energiedirect. */
function offerteKnop(id) {
  const cat = SLIMSTER_OFFERTE[id];
  if (cat) return `<a class="btn" href="/offerte/?m=${cat}" data-lead="${cat}" data-pos="home_match">Ontvang offertes</a>`;
  if (MAATREGELEN[id].soort === 'warmtepomp') return '<a class="btn" href="https://warmtepompenmatch.nl/offerte/" data-lead="warmtepomp" data-pos="home_match">Ontvang offertes</a>';
  if (id !== 'zon') return '';
  const l = uitgaand('energiedirect', PARTNERLINKS, 'zon');
  return `<a class="btn" href="${l.href}" rel="${l.rel}" data-vendor="energiedirect" data-pos="home_match">Offerte bij ${l.naam}</a>`;
}

function uitslag() {
  const [r, ...rest] = match(a);
  const noot = r.hoek ? 'Cijfers voor een hoekwoning.' : r.app ? 'Cijfers voor een tussenwoning. Overleg met je VvE.' : '';
  vak.innerHTML = `<div class="hq-in"><p class="hero-q-step">Begin hiermee</p><h2 tabindex="-1">${r.naam}</h2><p class="hq-groot">${geld(r.besparing)}</p><p class="intro">${r.besparingMax ? `tot ${geld(r.besparingMax)} per jaar besparen, bij enkel glas` : 'per jaar besparen, gemiddeld'}</p>`
    + metNoot(`<p class="actions">${offerteKnop(r.id)}<a class="meer" href="${r.gids}">Lees de gids</a></p>`)
    + `<dl class="hq-cijfers"><div><dt>Kosten</dt><dd>${geld(r.kosten)}</dd></div><div><dt>ISDE-subsidie</dt><dd>${r.subsidie ? geld(r.subsidie) : 'Geen'}</dd></div><div><dt>Terugverdiend</dt><dd>${jaarBereik(r.terugverdien)}</dd></div></dl>`
    + (rest.length ? `<p class="hq-kop">Daarna</p><ul class="hq-daarna">${rest.map((x) => `<li><a href="${x.gids}"><b>${x.naam}</b><span>${x.kosten ? `${geld(x.besparing)} per jaar, terug in ${jaarBereik(x.terugverdien)}` : x.kort}</span></a></li>`).join('')}</ul>` : '')
    + (noot ? `<p class="hs-bron">${noot}</p>` : '')
    + `<p><a class="meer" href="/verduurzaam-match/?${new URLSearchParams(a).toString().replace(/&/g, '&amp;')}" rel="nofollow">Bekijk of bewaar het hele advies</a></p>`
    + '<div class="hq-onder"><button type="button" class="linkbtn" data-terug>Vorige vraag</button><button type="button" class="linkbtn" data-opnieuw>Opnieuw beginnen</button></div></div>';
  if (gestart && !geteld) { geteld = true; track('quiz_complete', { maatregel: r.id }); }
}

vak.addEventListener('click', (e) => {
  const b = e.target.closest('[data-v],[data-terug],[data-opnieuw]');
  if (!b || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  if (b.dataset.v) {
    if (e.isTrusted && !gestart) { gestart = true; track('quiz_start', {}); }
    a[IDS[stap]] = b.dataset.v; stap += 1;
  } else if ('terug' in b.dataset) stap -= 1;
  else { a = {}; stap = 0; }
  if (stap < IDS.length) vraag(); else uitslag();
  vak.querySelector('h2').focus({ preventScroll: true });
  if (vak.getBoundingClientRect().top < 56 || stap === IDS.length) $('match').scrollIntoView();
});

// ---- Warmtebeeld: tik op een onderdeel en het koelt af ----
const LAAG = { dak: 'dak', spouw: 'muur', vloer: 'vloer', glas: 'glas' };
const VLAK = [null, 'dak', 'spouw', 'vloer', 'glas']; // grijswaarden 60, 120, 180 en 240 in vlak.png
const beeld = $('beeld'); const stand = $('stand'); const leeg = stand.innerHTML;
const delen = [...$('delen').querySelectorAll('[data-m]')];
const gekozen = new Set();
let getoond = 0; let teller;

function toonWarmte() {
  delen.forEach((k) => k.setAttribute('aria-pressed', String(gekozen.has(k.dataset.m))));
  for (const [m, p] of Object.entries(LAAG)) beeld.querySelector(`[data-deel=${p}]`).classList.toggle('uit', gekozen.has(m));
  const cat = gekozen.size === 1 && gekozen.has('glas') ? 'glas' : 'isolatie';
  $('warmte-offerte').href = `/offerte/?m=${cat}`; $('warmte-offerte').dataset.lead = cat;
  cancelAnimationFrame(teller);
  if (!gekozen.size) { getoond = 0; stand.innerHTML = leeg; return; }
  const som = (veld) => [...gekozen].reduce((s, m) => s + MAATREGELEN[m][veld].hoek, 0);
  // ISDE: vanaf twee isolatiemaatregelen binnen 24 maanden verdubbelt het isolatiebedrag.
  const dubbel = gekozen.size > 1; const van = getoond; const naar = som('besparing');
  getoond = naar;
  stand.innerHTML = `<p class="hq-groot">${geld(naar)}</p><p>per jaar besparen</p><dl class="hq-cijfers twee"><div><dt>Kosten</dt><dd>${geld(som('kosten'))}</dd></div><div><dt>${dubbel ? 'Subsidie, verdubbeld' : 'ISDE-subsidie'}</dt><dd>${geld(som('subsidie') * (dubbel ? 2 : 1))}</dd></div></dl>`
    + (dubbel ? '<p>Vanaf twee maatregelen binnen 24 maanden verdubbelt de isolatiesubsidie.</p>' : '');
  if (rustig) return;
  const groot = stand.querySelector('.hq-groot'); const start = performance.now();
  const tik = (nu) => {
    const x = Math.min(1, (nu - start) / 900);
    groot.textContent = geld(x < 1 ? Math.round((van + (naar - van) * (1 - (1 - x) ** 3)) / 5) * 5 : naar);
    if (x < 1) teller = requestAnimationFrame(tik);
  };
  teller = requestAnimationFrame(tik);
}
const wissel = (m) => { if (!gekozen.delete(m)) gekozen.add(m); toonWarmte(); };
delen.forEach((k) => k.addEventListener('click', () => wissel(k.dataset.m)));

let pixels; const [KW, KH] = [300, 240];
const kaart = new Image();
kaart.onload = () => {
  const c = document.createElement('canvas'); c.width = KW; c.height = KH;
  const x = c.getContext('2d'); x.drawImage(kaart, 0, 0);
  try { pixels = x.getImageData(0, 0, KW, KH).data; } catch { pixels = null; }
};
kaart.src = '/img/home/vlak.png';
beeld.addEventListener('click', (e) => {
  if (!pixels) return;
  const r = beeld.getBoundingClientRect();
  const px = Math.floor((e.clientX - r.left) / r.width * KW); const py = Math.floor((e.clientY - r.top) / r.height * KH);
  // Kozijnen en goten horen nergens bij: kijk dan vlak ernaast.
  for (const [dx, dy] of [[0, 0], [0, 4], [0, -4], [4, 0], [-4, 0]]) {
    const m = VLAK[Math.round((pixels[((py + dy) * KW + px + dx) * 4] || 0) / 60)];
    if (m) { wissel(m); return; }
  }
});

// ---- Terugverdientijd per woningtype ----
const jaren = $('jaren'); const woningen = $('woningen').querySelectorAll('[data-w]');
$('woningen').addEventListener('click', (e) => {
  const k = e.target.closest('[data-w]');
  if (!k) return;
  druk(woningen, k);
  const vorige = Object.fromEntries([...jaren.children].map((li) => [li.dataset.id, [li.dataset.lo, li.dataset.hi]]));
  jaren.innerHTML = jarenHtml(k.dataset.w, vorige);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    for (const li of jaren.children) { li.querySelector('i').style.width = `${li.dataset.lo}%`; li.querySelector('u').style.width = `${li.dataset.hi}%`; }
  }));
});

// ---- Gemeentezoeker: de lijst laadt pas bij het eerste gebruik ----
const invoer = $('gem-in'); const wapens = $('wapens');
let gemeenten;
const laad = () => { gemeenten = gemeenten || import('./lib/gemeenten-kort.js').then((m) => m.GEMEENTEN); return gemeenten; };
invoer.addEventListener('focus', laad, { once: true });
invoer.addEventListener('input', async () => {
  const lijst = await laad();
  const n = gemeenteTreffers(lijst, invoer.value).length;
  wapens.classList.toggle('weinig', n > 1 && n < 4);
  wapens.innerHTML = gemeenteTegels(lijst, invoer.value);
});
$('gem-form').addEventListener('submit', (e) => { e.preventDefault(); wapens.querySelector('a')?.click(); });
$('gem-form').hidden = false;
