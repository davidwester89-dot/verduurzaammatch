// Pictogrammen voor de tweekoloms-sectie (.wrap.narrow): lijnicoon onder de h2.
// Zelfde lijnstijl als src/lib/iconen.js (round caps, currentColor, teal/sun/mint). Geen requests, geen tekstnodes.
const SUN = 'var(--sun)';
const MINT = 'var(--mint)';
const LEAF = 'var(--leaf)';

/** Exacte slug (hele kop of id) → pictogram. */
export const PICTO_SLUGS = {
  stappenplan: 'stappen',
  stappen: 'stappen',
  kosten: 'kosten',
  prijs: 'kosten',
  subsidie: 'subsidie',
  isde: 'subsidie',
  lening: 'lening',
  warmtefonds: 'lening',
  zonnepanelen: 'zon',
  zonnepaneel: 'zon',
  saldering: 'zon',
  warmtepomp: 'warmtepomp',
  thuisaccu: 'accu',
  thuisbatterij: 'accu',
  batterij: 'accu',
  accu: 'accu',
  isolatie: 'isolatie',
  isoleren: 'isolatie',
  spouw: 'isolatie',
  gevel: 'isolatie',
  zonneboiler: 'zonneboiler',
  ventilatie: 'ventilatie',
  glas: 'glas',
  dak: 'dak',
  vloer: 'vloer',
  huis: 'huis',
};

/** Eerste treffer in de kop wint. Specifiekere onderwerpen staan boven de algemene. */
export const PICTO_TREFFERS = [
  ['zon', /zonnepanelen|zonnepaneel|salder/],
  ['warmtepomp', /warmtepomp/],
  ['accu', /thuisaccu|thuisbatterij|\baccu\b|\bbatterij\b/],
  ['zonneboiler', /zonneboiler/],
  ['isolatie', /isolat|isoler|\bspouw\b|\bgevel\b/],
  ['ventilatie', /ventilat/],
  ['glas', /\bglas\b|triple|hr\+\+|kozijn/],
  ['dak', /\bdak\b/],
  ['vloer', /\bvloer\b/],
  ['subsidie', /subsid|\bisde\b/],
  ['lening', /lening|warmtefonds|spaargeld/],
  ['stappen', /stappenplan|\bstappen\b|\bstap\b/],
  ['kosten', /\bkosten\b|\bkost\b|\bprijs\b/],
];

export const PICTO_IDS = [...new Set([...Object.values(PICTO_SLUGS), ...PICTO_TREFFERS.map(([id]) => id), 'huis'])];

export function pictogramId(tekst) {
  const s = String(tekst).toLowerCase().replace(/&[^;]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const slug = s.replace(/[^a-z0-9+]+/g, '-').replace(/^-|-$/g, '');
  if (PICTO_SLUGS[slug]) return PICTO_SLUGS[slug];
  if (PICTO_SLUGS[s]) return PICTO_SLUGS[s];
  for (const [id, re] of PICTO_TREFFERS) if (re.test(s)) return id;
  return 'huis';
}

const svg = (id, body) => `<svg class="sec-ico sec-ico-${id}" viewBox="0 0 120 120" width="64" height="64" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

const PICTO = {
  // Huis plus drie genummerde stappen.
  stappen: svg('stappen', `
<path d="M8 54 32 32 56 54"/>
<path d="M16 50 v40 h32 V50"/>
<path d="M26 90 V72 h12 v18"/>
<rect x="20" y="58" width="10" height="8" rx="1"/>
<g class="ani-float">
<circle cx="78" cy="34" r="9" fill="${MINT}"/>
<path d="M78 29 v10 M76 31.5 l2-2.5"/>
<path d="M92 34 h16"/>
</g>
<g class="ani-float ani-d1">
<circle cx="78" cy="60" r="9" fill="${MINT}"/>
<path d="M73 57 q5-7 9 0 q0 4-9 8 h9"/>
<path d="M92 60 h16"/>
</g>
<g class="ani-float ani-d2">
<circle cx="78" cy="86" r="9" fill="${MINT}"/>
<path d="M73 83 q5-6 9 1 q-3 2.5 0 4.5 q3.5 2-1 5.5 q-5 2.5-8-1"/>
<path d="M92 86 h16"/>
</g>`),
  // Euromedaille met twee munten die zachtjes vallen.
  kosten: svg('kosten', `
<circle cx="60" cy="72" r="30" fill="${MINT}"/>
<path d="M74 54 a16 16 0 1 0 0 36"/>
<path d="M42 66 h24 M42 78 h24"/>
<g class="ani-drop">
<circle cx="28" cy="30" r="13" fill="${SUN}" stroke="${SUN}"/>
<path d="M33 23.5 a7 7 0 1 0 .2 13 M22 28 h12 M22 34 h12" stroke="#0a4f49" stroke-width="2"/>
</g>
<g class="ani-drop ani-d2">
<circle cx="96" cy="26" r="11" fill="#fff"/>
<path d="M100 20.5 a6 6 0 1 0 .2 11 M90 24 h10 M90 29 h10" stroke-width="2"/>
</g>`),
  // Document met euro en een stempel.
  subsidie: svg('subsidie', `
<path d="M32 16 h38 l18 18 v68 H32 z" fill="#fff"/>
<path d="M70 16 v18 h18"/>
<path d="M44 48 h30 M44 58 h24 M44 68 h16"/>
<path d="M64 80 a8 8 0 1 0 0 16 M48 88 h14"/>
<g class="ani-pulse">
<circle cx="84" cy="84" r="16" fill="${MINT}" stroke="${SUN}" stroke-width="2.6"/>
<path d="M76 84 l5 6 12-14" stroke="${LEAF}" stroke-width="2.6"/>
</g>`),
  // Spaarvarken met een munt die in de gleuf valt.
  lening: svg('lening', `
<ellipse cx="40" cy="42" rx="8" ry="10" fill="${MINT}"/>
<ellipse cx="58" cy="68" rx="34" ry="26" fill="${MINT}"/>
<path d="M26 70 q-10 2-6 12"/>
<ellipse cx="92" cy="70" rx="12" ry="9" fill="#fff"/>
<circle cx="88" cy="68" r="1.5" fill="currentColor" stroke="none"/>
<circle cx="96" cy="68" r="1.5" fill="currentColor" stroke="none"/>
<circle cx="70" cy="58" r="2.2" fill="currentColor" stroke="none"/>
<path d="M48 46 h16"/>
<path d="M34 90 v8 M50 92 v8 M68 92 v8"/>
<g class="ani-drop">
<circle cx="56" cy="22" r="9" fill="${SUN}" stroke="${SUN}"/>
<path d="M59 17.5 a5 5 0 1 0 .1 9 M51 20.5 h8 M51 25 h8" stroke="#0a4f49" stroke-width="1.8"/>
</g>`),
  // Zon (stralen draaien) boven een paneel.
  zon: svg('zon', `
<g class="ani-spin">
<path d="M86 12 v8 M86 44 v8 M66 32 h8 M98 32 h8 M73 19 l5 5 M99 19 l-5 5 M73 45 l5-5 M99 45 l-5-5"/>
</g>
<circle cx="86" cy="32" r="10" fill="${SUN}" stroke="${SUN}"/>
<path d="M22 100 h64"/>
<path d="M54 100 V80"/>
<rect x="16" y="58" width="68" height="38" rx="3" fill="${MINT}"/>
<path d="M16 71 h68 M16 84 h68 M33 58 v38 M50 58 v38 M67 58 v38"/>`),
  // Buitenunit met ventilator en warmtegolf.
  warmtepomp: svg('warmtepomp', `
<rect x="16" y="26" width="76" height="68" rx="8" fill="#fff"/>
<circle cx="46" cy="60" r="18"/>
<g class="ani-spin">
<path d="M46 44 v10 M46 66 v10 M30 60 h10 M52 60 h10"/>
</g>
<circle cx="46" cy="60" r="3.5" fill="currentColor" stroke="none"/>
<path d="M74 44 h8 M74 54 h8 M74 64 h8 M74 74 h8"/>
<path class="ani-wave" d="M102 46 q8 8 0 16" stroke="${SUN}"/>
<path class="ani-wave ani-d2" d="M110 40 q10 12 0 24" stroke="${SUN}"/>
<path d="M28 94 v6 M72 94 v6"/>`),
  // Batterij waarvan het niveau zachtjes oploopt.
  accu: svg('accu', `
<path d="M46 18 h28"/>
<rect x="34" y="26" width="52" height="76" rx="8" fill="#fff"/>
<rect class="ani-fill" x="42" y="48" width="36" height="46" rx="4" fill="${LEAF}" stroke="none"/>
<path d="M60 50 l-8 14 h12 l-8 16" stroke="${SUN}" stroke-width="2.6"/>`),
  // Huis met isolatielagen in de gevel.
  isolatie: svg('isolatie', `
<path d="M14 56 60 20 106 56"/>
<path d="M28 52 v50 h64 V52" fill="#fff"/>
<path d="M32 56 60 34 88 56" stroke="${LEAF}"/>
<rect class="ani-wave" x="36" y="60" width="48" height="34" fill="${SUN}" stroke="${SUN}" opacity=".55"/>
<rect class="ani-wave ani-d2" x="42" y="66" width="36" height="28" fill="${MINT}"/>
<path d="M54 94 V74 h14 v20" fill="#fff"/>`),
  zonneboiler: svg('zonneboiler', `
<g class="ani-spin">
<path d="M26 12 v6 M26 34 v6 M12 26 h6 M34 26 h6 M16 16 l4 4 M36 16 l-4 4 M16 36 l4-4 M36 36 l-4-4"/>
</g>
<circle cx="26" cy="26" r="6" fill="${SUN}" stroke="${SUN}"/>
<path d="M8 78 46 48 84 78"/>
<rect x="24" y="64" width="44" height="24" rx="2" fill="${MINT}"/>
<path d="M24 72 h44 M24 80 h44 M36 64 v24 M50 64 v24"/>
<path d="M68 76 h16"/>
<rect x="84" y="52" width="24" height="50" rx="8" fill="#fff"/>
<path d="M90 66 h12 M90 78 h12"/>`),
  ventilatie: svg('ventilatie', `
<rect x="18" y="18" width="84" height="84" rx="10" fill="#fff"/>
<circle cx="60" cy="60" r="24"/>
<g class="ani-spin">
<path d="M60 38 v14 M60 68 v14 M38 60 h14 M68 60 h14"/>
</g>
<circle cx="60" cy="60" r="4" fill="currentColor" stroke="none"/>`),
  glas: svg('glas', `
<rect x="26" y="14" width="68" height="92" rx="3" fill="#fff"/>
<path d="M60 14 v92 M26 60 h68"/>
<circle class="ani-float" cx="42" cy="36" r="7" fill="${SUN}" stroke="${SUN}"/>`),
  dak: svg('dak', `
<path d="M10 64 60 18 110 64"/>
<path d="M26 58 v44 h68 V58" fill="#fff"/>
<path class="ani-wave" d="M30 60 60 34 90 60" stroke="${LEAF}"/>
<path class="ani-wave ani-d2" d="M36 64 60 42 84 64" stroke="${SUN}"/>
<path d="M52 102 V76 h16 v26"/>`),
  vloer: svg('vloer', `
<path d="M34 36 h52"/>
<path d="M42 36 v-10 h36 v10"/>
<path d="M16 48 h88"/>
<rect class="ani-wave" x="18" y="54" width="84" height="16" fill="${SUN}" stroke="${SUN}" opacity=".7"/>
<rect x="18" y="74" width="84" height="18" fill="${MINT}"/>
<path d="M18 92 h84 M30 74 v18 M48 74 v18 M66 74 v18 M84 74 v18 M102 74 v18"/>`),
  huis: svg('huis', `
<g class="ani-float">
<path d="M16 58 60 22 104 58"/>
<path d="M28 54 v48 h64 V54" fill="#fff"/>
<rect x="40" y="66" width="14" height="12" rx="1"/>
<path d="M52 102 V78 h16 v24"/>
<path d="M78 80 c0-12 10-16 18-13 -2 12-9 18-18 13z" fill="${LEAF}" stroke="${LEAF}"/>
</g>`),
};

export function pictogramSvg(id) {
  return PICTO[id] || PICTO.huis;
}

function tagEnd(html, i) {
  let q = '';
  for (let j = i + 1; j < html.length; j++) {
    const c = html[j];
    if (q) { if (c === q) q = ''; continue; }
    if (c === '"' || c === "'") { q = c; continue; }
    if (c === '>') return j;
  }
  return html.length - 1;
}

function topLevel(html) {
  const parts = [];
  let i = 0;
  while (i < html.length) {
    if (html[i] !== '<') {
      const n = html.indexOf('<', i);
      const end = n < 0 ? html.length : n;
      if (html.slice(i, end).trim()) parts.push(html.slice(i, end));
      i = end;
      continue;
    }
    if (html.startsWith('<!--', i)) {
      const n = html.indexOf('-->', i);
      const end = n < 0 ? html.length : n + 3;
      parts.push(html.slice(i, end));
      i = end;
      continue;
    }
    const endTag = tagEnd(html, i);
    const raw = html.slice(i, endTag + 1);
    const m = raw.match(/^<\/?([a-zA-Z][\w:-]*)/);
    const name = m ? m[1] : '';
    const closing = raw.startsWith('</');
    const self = /\/\s*>$/.test(raw) || /^(br|hr|img|input|wbr|source|meta|link|col|area|base)$/i.test(name);
    if (closing || self || !name) {
      if (raw.trim()) parts.push(raw);
      i = endTag + 1;
      continue;
    }
    let depth = 1;
    let j = endTag + 1;
    while (depth > 0 && j < html.length) {
      const next = html.indexOf('<', j);
      if (next < 0) { j = html.length; break; }
      if (html.startsWith('<!--', next)) {
        const c = html.indexOf('-->', next);
        j = c < 0 ? html.length : c + 3;
        continue;
      }
      const tEnd = tagEnd(html, next);
      const t = html.slice(next, tEnd + 1);
      const nm = t.match(/^<\/?([a-zA-Z][\w:-]*)/);
      const tn = nm ? nm[1] : '';
      if (tn.toLowerCase() === name.toLowerCase()) {
        if (t.startsWith('</')) depth--;
        else if (!/\/\s*>$/.test(t)) depth++;
      }
      j = tEnd + 1;
    }
    parts.push(html.slice(i, j));
    i = j;
  }
  return parts;
}

/** Index van de </div> die hoort bij een al geopende div (depth 1 vanaf `from`). */
export function indexOfMatchingClose(html, from) {
  let depth = 1;
  let j = from;
  while (depth > 0 && j < html.length) {
    const next = html.indexOf('<', j);
    if (next < 0) return -1;
    if (html.startsWith('<!--', next)) {
      const c = html.indexOf('-->', next);
      j = c < 0 ? html.length : c + 3;
      continue;
    }
    const tEnd = tagEnd(html, next);
    const t = html.slice(next, tEnd + 1);
    if (/^<\/?div\b/i.test(t)) {
      if (t.startsWith('</')) depth--;
      else if (!/\/\s*>$/.test(t)) depth++;
    }
    j = tEnd + 1;
    if (depth === 0) return next;
  }
  return -1;
}

function vulNarrow(inner) {
  const parts = topLevel(inner).map((s) => s.trim()).filter(Boolean);
  if (!parts.some((p) => /^<h2\b/i.test(p))) return inner;
  let pre = '';
  const groups = [];
  let cur = null;
  for (const part of parts) {
    if (/^<h2\b/i.test(part)) {
      if (cur) groups.push(cur);
      cur = { h2: part, rest: [] };
    } else if (cur) cur.rest.push(part);
    else pre += part;
  }
  if (cur) groups.push(cur);
  const rendered = groups.map((g) => {
    const tekst = g.h2.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const id = pictogramId(tekst);
    return `<div class="sec-blok" data-picto="${id}"><div class="sec-kop"><div class="sec-pic">${pictogramSvg(id)}</div>${g.h2}</div><div class="sec-body">${g.rest.join('')}</div></div>`;
  }).join('');
  return pre + rendered;
}

const OPEN = '<div class="wrap narrow">';

/** Zet in elke .wrap.narrow een pictogram bij elke h2. Idempotent als de h2 al verpakt is. */
export function metPictogrammen(html) {
  let out = '';
  let i = 0;
  while (i < html.length) {
    const at = html.indexOf(OPEN, i);
    if (at < 0) { out += html.slice(i); break; }
    out += html.slice(i, at);
    const innerAt = at + OPEN.length;
    const closeAt = indexOfMatchingClose(html, innerAt);
    if (closeAt < 0) { out += html.slice(at); break; }
    out += OPEN + vulNarrow(html.slice(innerAt, closeAt)) + '</div>';
    i = closeAt + '</div>'.length;
  }
  return out;
}

/** Gevonden sectiepictogrammen in gerenderde HTML, voor de test. */
export function leesSecties(html) {
  const out = [];
  const re = /<div class="sec-blok" data-picto="([a-z0-9-]+)">/g;
  let m;
  while ((m = re.exec(html))) {
    const closeAt = indexOfMatchingClose(html, m.index + m[0].length);
    const chunk = html.slice(m.index, closeAt < 0 ? html.length : closeAt);
    const h2 = chunk.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/);
    const svgs = [...chunk.matchAll(/<svg\b[^>]*>/g)].map((x) => x[0]);
    out.push({
      id: m[1],
      heading: h2 ? h2[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '',
      svgs,
    });
  }
  return out;
}
