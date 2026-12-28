// Siteconfig voor scripts/l7check.mjs (L7-datumcheck, naamgrep, repo-root-404). Wijzigingen in exempt/BEKEND_* alleen met SC-OK.
import { execSync, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { rekentoolClientData } from './rekentool-client.mjs';
export const CFG = {
  stripCta: [
    /<!--a-->[\s\S]*?<!--\/a-->/g, // Aankleding 28-12 (src/aankleding.mjs): beeld in de kop, op kaarten en in het slotblok. Alleen vormgeving, de tekst van de pagina blijft gelijk.
    /<div class="hero-img">[\s\S]*?<\/div>/g, /<img src="\/img\/[a-z0-9-]+-600\.webp"[^>]*>/g, // De oude tekeningen in kop en kaarten zijn door dat beeld vervangen.
  ],
  // Bestaande L7-clientOutput-hook: ongebruikte batterij.kort is geen rekentoolwijziging.
  // Prijzen, opties, functies en echte render-/rekencode blijven onder de check vallen.
  clientOutput: Object.fromEntries(['/besparing-berekenen/', '/isde-subsidie-berekenen/', '/terugverdientijd-berekenen/']
    .map(path => [path, { covers: /^js\/lib\/maatregelen\.js$/, run: rekentoolClientData }])),
  // Geen datumlift door alleen een gewijzigd kind; bij eigen body geldt de gewone L7-plicht.
  bodyOnlyHubs: ["/blog/", "/gidsen/"],
  build: (dir, env) => { execSync('node build.mjs', { cwd: dir, env, stdio: 'ignore' }); return join(dir, 'dist'); },
  hubs: [{ hub: '/gidsen/', children: /^\/[^/]+\/$/ }],
  // Alleen ONTBREKENDE velden die de template van deze pagina niet heeft. Een aanwezig veld moet altijd kloppen.
  exempt: {},
};
export const ALLOW_NAME = [];
export const BEKEND_ORPHAN = [];
// Hub-audit: bestaande bevindingen op origin/main (30-10). Haal een regel weg zodra de hub is gefixt; dan bewaakt de test hem.
export const BEKEND_HUB = [];
// Datumcorrectie kindpagina's (31-10, SC-review c91465c): dak/vloer naar 2026-10-20 (laatste bodywijziging 73f688a, live 20-10 14:04),
// zonnepanelen-na-2027 naar 2026-10-22 (e20de42, live 22-10 09:14). Geen nieuwe bodywijziging, dus niet naar de pushdatum. VM heeft de
// D-regel nog niet; tot die per site is gesynchroniseerd alleen deze vier exacte meldingen, vervalt na 8-11 (SC beslist).
export const BEKEND_L7 = [];
