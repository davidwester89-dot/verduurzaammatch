// Rekentool op /isde-subsidie-berekenen/: keuze 2027 of 2026. Rekenregels: lib/isde-jaar.js.
import { isdeJaar, perM2 } from './lib/isde-jaar.js';
const form = document.querySelector('form.calc'), out = document.getElementById('out');
const eur = (n) => '€ ' + Math.round(n).toLocaleString('nl-NL');
const bedrag = (n) => '€ ' + (Number.isInteger(n) ? String(n) : n.toFixed(2)).replace('.', ',');
function reken() {
  const f = new FormData(form), jaar = f.get('jaar');
  form.querySelectorAll('[data-m2]').forEach((el) => { el.textContent = bedrag(perM2(el.dataset.m2, jaar)); });
  document.getElementById('slim-rij').style.display = jaar === '2027' ? '' : 'none';
  const m2 = {}; for (const [k, v] of f) if (!['jaar', 'kw', 'aplus', 'slim', 'samen'].includes(k)) m2[k] = v;
  const r = isdeJaar({ jaar, m2, wp: f.get('kw') ? { kw: f.get('kw'), aplus: f.has('aplus'), slim: f.has('slim') } : null, samen: f.has('samen') });
  const warn = r.regels.filter((x) => x.teKlein || x.afgetopt).map((x) => `<li>${x.naam}: ${x.teKlein ? 'onder het minimum, geen subsidie' : `boven het maximum, we rekenen met ${x.telt} m²`}</li>`).join('');
  out.innerHTML = `<div class="nums">${[[eur(r.isolatie), `isolatie${r.dubbel ? ' (verdubbeld)' : ''}`], [eur(r.warmtepomp), 'warmtepomp'], [eur(r.totaal), 'totaal ISDE']].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>${warn ? `<ul class="src">${warn}</ul>` : ''}`;
}
form.addEventListener('input', reken); form.addEventListener('change', reken);
form.addEventListener('submit', (e) => e.preventDefault());
reken();
