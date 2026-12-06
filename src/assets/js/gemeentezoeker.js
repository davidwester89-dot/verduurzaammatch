// Postcode → gemeente via PDOK Locatieserver (Kadaster/overheid). Alleen de postcode gaat naar PDOK.
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'").toLowerCase().replace(/[^a-z0-9]/g, '');
const ALIAS = { sgravenhage: 'den-haag' };
for (const form of document.querySelectorAll('form.pc-zoek')) {
  const map = JSON.parse(form.dataset.gemeenten);
  const bySlug = {};
  for (const [slug, naam] of Object.entries(map)) bySlug[norm(naam)] = slug;
  const out = form.querySelector('.pc-uit'), input = form.querySelector('input[name=pc]'), knop = form.querySelector('button');
  const meld = (html) => { out.innerHTML = html; };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pc = input.value.toUpperCase().replace(/\s+/g, '');
    if (!/^[1-9]\d{3}([A-Z]{2})?$/.test(pc)) { meld('Vul een postcode in, bijvoorbeeld 1234 AB.'); input.focus(); return; }
    knop.disabled = true; meld('Even zoeken…');
    try {
      const r = await fetch(`https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=${pc}&fq=type:postcode&fl=gemeentenaam&rows=1`);
      const naam = (await r.json()).response.docs[0]?.gemeentenaam;
      if (!naam) { meld('Deze postcode vonden we niet. Controleer de postcode of kies je gemeente in de lijst hieronder.'); return; }
      const slug = ALIAS[norm(naam)] || bySlug[norm(naam)];
      if (slug) { meld(`Je woont in de gemeente ${naam}. We sturen je door…`); location.href = `/subsidie-per-gemeente/${slug}/`; return; }
      const esc = naam.replace(/[<>&"]/g, '');
      meld(`Je woont in de gemeente <strong>${esc}</strong>. Daar hebben we nog geen eigen pagina. Je krijgt in elke gemeente de <a href="/subsidie-isde/">ISDE voor isolatie</a>, en lenen kan via het <a href="/blog/energiebespaarlening-warmtefonds/">Warmtefonds</a>. Kijk voor een lokale regeling op de site van je gemeente.`);
    } catch {
      meld('Het zoeken lukt nu niet. Kies je gemeente in de lijst hieronder.');
    } finally { knop.disabled = false; }
  });
}
