#!/usr/bin/env node
// Offerteknop bovenaan (Dave 25-12-2026, "alle sites"): zelfde knop als src/offerteknop-top.mjs, nu ook op de pagina's waar de eerste
// offerteknop pas onderaan stond of helemaal ontbrak. Alleen de knop komt erbij, de inhoud blijft gelijk, dus geen datumlift.
// Niet: gevelisolatie (het formulier dekt spouwmuur, dak en vloer), zonneboiler en zonnepanelen (geen offertepartner).
// Meting: data-lead + data-pos top_<pagina>. Draait na de build: node scripts/offertetop.mjs dist. Idempotent.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTING } from '../src/leads.config.mjs';

export const OFFERTETOP = {
  '/blog/energielabel-verbeteren-kosten/': 'isolatie',
  '/blog/isde-isolatie-aanvragen/': 'isolatie',
  '/blog/isolatie-offertes-vergelijken/': 'isolatie',
  '/blog/warmtepomp-of-isolatie-eerst/': 'isolatie',
  '/isde-2027/': 'isolatie',
  '/terugverdientijd-berekenen/': 'isolatie',
  '/vergelijken/': 'isolatie',
  '/glasisolatie-kosten/': 'glas',
  '/blog/subsidie-kozijnen/': 'glas',
};
const TEKST = { isolatie: 'Ontvang isolatie-offertes', glas: 'Ontvang offertes voor glas' };
const posVan = (pad) => `top_${pad.replace(/^\/|\/$/g, '').replace(/\//g, '_')}`;

export function plaatsKnop(html, pad) {
  const m = OFFERTETOP[pad];
  if (html.includes('class="topofferte"') || !ROUTING[m]) return html;
  const knop = `<p class="topofferte"><a class="btn" href="/offerte/?m=${m}" data-lead="${m}" data-pos="${posVan(pad)}">${TEKST[m]}</a></p>`;
  const uit = html.replace(/(<p class="stamp">[\s\S]*?<\/p>)/, `$1${knop}`);
  if (uit === html) throw new Error(`offertetop: geen datumregel gevonden op ${pad}`);
  return uit;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = process.argv[2] || 'dist';
  for (const pad of Object.keys(OFFERTETOP)) {
    const f = join(dist, pad, 'index.html');
    if (!existsSync(f)) throw new Error(`offertetop: ${f} bestaat niet`);
    writeFileSync(f, plaatsKnop(readFileSync(f, 'utf8'), pad));
  }
  console.log(`Offerteknop bovenaan op ${Object.keys(OFFERTETOP).length} extra pagina's`);
}
