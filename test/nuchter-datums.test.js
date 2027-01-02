import { TAAL0201_TEST, JAAR27_TEST, JAAR27_DAG } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { TAAL31_TEST, TAAL29_TEST, TAAL30_TEST, ZOEK21_TEST, TAAL24_TEST, PB18_TEST, OFFERTEKNOP_TEST, STIJL_PADEN, AUTEUR_TEST } from './nuchter-datums-helper.mjs';
test('stijlrelease 13-11: exacte bijgewerkt-/lastmod-/dateModified-datums, uitsluitend op de vastgelegde pagina’s', () => {
  const out = 'dist';
  const sitemap = readSitemap(out);
  for (const pad of STIJL_PADEN) {
    const dag = TAAL0201_TEST.has(pad) ? '2027-01-02' /* taalronde 2-1 */ : JAAR27_TEST.has(pad) ? JAAR27_DAG : TAAL31_TEST.has(pad) ? '2026-12-31' : TAAL30_TEST.has(pad) ? '2026-12-30' /* taalronde 30-12 */ : TAAL29_TEST.has(pad) ? '2026-12-29' /* taalronde 29-12 */ : TAAL24_TEST.has(pad) ? '2026-12-24' /* taalronde 24-12 */ : ZOEK21_TEST.has(pad) ? '2026-12-21' /* ISDE-budget op 21-12 */ : PB18_TEST.has(pad) ? '2026-12-18' /* partnerblog energiedirect 18-12 */ : OFFERTEKNOP_TEST.has(pad) ? '2026-12-08' /* offerteknop 8-12 */ : AUTEUR_TEST.has(pad) ? '2026-12-06' /* auteursnamen 6-12 */ : '2026-11-17';
    const file = pad.endsWith('.html') ? out + pad : out + pad + 'index.html';
    const fields = dateFields(readFileSync(file, 'utf8'));
    assert.equal(fields.visible, dag, pad + ': zichtbaar');
    assert.equal(sitemap.get(pad), dag, pad + ': sitemap');
    for (const date of [...fields.ld, ...fields.og]) assert.equal(date, dag, pad + ': dateModified');
  }
});

import { nuchterDatum } from '../src/nuchter-datums.mjs';
// /verduurzaam-match/ verliet de stijlpin: quiz.js toont nieuwe partnerlinks. Squash naar main op 30-11.
// Woningpictogrammen (zelfde dag) voegen dateModified toe op het WebPage-schema; datePublished blijft afwezig.
test('verduurzaam-match: partnerlinks naar productpagina (3-12) dragen 2026-12-07 (knop Ontvang offerte), dateModified op WebPage', () => {
  assert.equal(STIJL_PADEN.has('/verduurzaam-match/'), false);
  const html = readFileSync('dist/verduurzaam-match/index.html', 'utf8');
  const fields = dateFields(html);
  assert.equal(fields.visible, '2026-12-07');
  assert.equal(readSitemap('dist').get('/verduurzaam-match/'), '2026-12-07');
  assert.deepEqual(fields.ld, ['2026-12-07']);
  assert.deepEqual(fields.og, []);
  const apps = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map((m) => JSON.parse(m[1])).filter((j) => j['@type'] === 'WebPage');
  assert.equal(apps.length, 1);
  assert.equal(apps[0].dateModified, '2026-12-07');
  assert.equal('datePublished' in apps[0], false);
});
test('stijl-datumvloer regresseert een latere inhoudelijke paginadatum niet', () => {
  const pad = [...STIJL_PADEN][0];
  const p = nuchterDatum({ path: pad, updated: '2027-01-02', lastmod: '2027-01-02', body: '<p>Updated <time datetime="2027-01-02">2 January 2027</time></p>', schema: [{ dateModified: '2027-01-02' }] });
  assert.equal(p.updated, '2027-01-02');
  assert.equal(p.lastmod, '2027-01-02');
  assert.equal(p.schema[0].dateModified, '2027-01-02');
  assert.match(p.body, /datetime="2027-01-02"/);
});

// Een gewijzigde dependency zonder andere zichtbare rekentool-output is geen paginarevisie.
test('rekentools: zin over de energiebelasting 2027 gewijzigd op 30 december, alle datumvelden gelijk', () => {
  const sitemap = readSitemap('dist');
  // /isde-subsidie-berekenen/ kreeg in wk47 een eigen bodywijziging (L7 2026-11-24); zie test hieronder.
  for (const pad of ['/besparing-berekenen/', '/terugverdientijd-berekenen/']) {
    assert.equal(STIJL_PADEN.has(pad), false);
    const dag = JAAR27_TEST.has(pad) ? JAAR27_DAG : '2026-12-30';
    const fields = dateFields(readFileSync('dist' + pad + 'index.html', 'utf8'));
    assert.equal(fields.visible, dag, pad + ': zichtbaar');
    assert.equal(sitemap.get(pad), dag, pad + ': sitemap');
    assert.deepEqual(fields.ld, [], pad + ': net als parent geen eigen dateModified in dit template');
    for (const date of [...fields.ld, ...fields.og]) assert.equal(date, dag, pad + ': dateModified');
  }
});

// Wk47: H2 'Subsidie warmtepomp berekenen' op /isde-subsidie-berekenen/ = eigen bodywijziging, dus pushdatum 2026-11-24.
test('ISDE-rekenhulp: warmtepomp-H2 met RVO-bedragen, gelabeld rekenvoorbeeld en datum 2026-12-03 (ISDE 2027 definitief, prijzencheck 3-12)', () => {
  const html = readFileSync('dist/isde-subsidie-berekenen/index.html', 'utf8');
  const fields = dateFields(html);
  assert.equal(fields.visible, JAAR27_DAG); // offerteknop bovenaan 8-12 (daarvoor 3-12)
  assert.equal(readSitemap('dist').get('/isde-subsidie-berekenen/'), JAAR27_DAG);
  assert.deepEqual(fields.ld, [JAAR27_DAG]);
  const apps = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map((m) => JSON.parse(m[1])).filter((j) => j['@type'] === 'WebPage');
  assert.equal(apps.length, 1);
  assert.equal(apps[0].dateModified, JAAR27_DAG); // offerteknop 8-12
  assert.equal('datePublished' in apps[0], false);
  assert.match(html, /<h2>Subsidie warmtepomp berekenen<\/h2>/);
  assert.match(html, /Rekenvoorbeeld van VerduurzaamMatch/);
  assert.match(html, /€ 1\.025 \+ 5 × € 225 \+ € 200 = <strong>€ 2\.350<\/strong>/);
  assert.match(html, /€ 1\.025 \+ 5 × € 120 \+ € 250 = € 1\.875/);
  assert.match(html, /Het rekenvoorbeeld van RVO voor 2026: € 1\.025 \+ 4 × € 225 \+ € 200 = € 2\.125/);
  assert.match(html, /Koop je de warmtepomp vóór of op 31 december 2026 en laat je die in 2027 installeren, dan geldt het bedrag per kW van 2026/);
  assert.match(html, /De bonus voor slimme aansturing en de hogere A\+\+\+-bonus van 2027 krijg je dan niet/);
  assert.doesNotMatch(html, /Vraag je vóór of op 31 december 2026 aan/);
  assert.doesNotMatch(html, /\bvolgens\b|\baldus\b/i);
  for (const l of ['/subsidie-isde/', '/isde-2027/', '/blog/isde-isolatie-aanvragen/', '/rekentools/', '/verduurzaam-match/', 'https://warmtepompenmatch.nl/isde-subsidie-warmtepomp-2026/', 'https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2026']) assert.ok(html.includes(`href="${l}"`), l);
  assert.match(html, /RVO – ISDE: wat is er gewijzigd vanaf 2026\?/);
  assert.match(html, /<title>ISDE subsidie berekenen 2027: isolatie en warmtepomp/);
});
