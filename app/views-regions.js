// Regions: a sortable table of all eight, a page for each region, and a
// side-by-side comparison. Sorting and comparing run through the address
// (hash) so a sorted view or a comparison can be bookmarked and shared.

import { REGIONS, COUNTRY } from './data.js';
import { barChart } from './charts.js';
import { pageHead, statCard, section, sourceNote } from './layout.js';
import { esc, thousands, dollars, pct, oneDecimal } from './format.js';

export function regionGdp(r) {
  return (r.pop * r.gdppc) / 1e6; // $bn: pop is in thousands of people
}

export function regionDensity(r) {
  return (r.pop * 1000) / r.area;
}

const SORTS = {
  pop: { label: 'People', get: (r) => r.pop },
  gdp: { label: 'GDP', get: (r) => regionGdp(r) },
  gdppc: { label: 'GDP per person', get: (r) => r.gdppc },
  unemp: { label: 'Unemployment', get: (r) => r.unemp },
  life: { label: 'Life expectancy', get: (r) => r.life },
  density: { label: 'Density', get: (r) => regionDensity(r) },
};

export function regions(params) {
  const sortKey = SORTS[params.get('sort')] ? params.get('sort') : 'pop';
  const dir = params.get('dir') === 'asc' ? 1 : -1;
  const rows = [...REGIONS].sort((a, b) => (SORTS[sortKey].get(a) - SORTS[sortKey].get(b)) * dir);
  const head = (key, label) => {
    const arrow = sortKey === key ? (dir === 1 ? ' ▲' : ' ▼') : '';
    const nextDir = sortKey === key && dir === -1 ? 'asc' : 'desc';
    return `<th><a href="#/regions?sort=${key}&dir=${nextDir}">${label}${arrow}</a></th>`;
  };
  const body = rows
    .map(
      (r) => `<tr><td><a href="#/region/${r.slug}">${esc(r.name)}</a></td>
      <td>${thousands(r.pop * 1000)}</td>
      <td>$${regionGdp(r).toFixed(1)}bn</td>
      <td>${dollars(r.gdppc)}</td>
      <td>${pct(r.unemp)}</td>
      <td>${oneDecimal(r.life)} yrs</td>
      <td>${thousands(regionDensity(r))} /km²</td></tr>`,
    )
    .join('');
  return `
  ${pageHead('Regions', 'Auralia has eight regions. Meridian Capital, home to the capital, holds a quarter of the country; Highfield is the largest by land and the emptiest. Click any column heading to sort the table.')}
  ${section('All regions, 2025', `<table class="data-table"><thead><tr><th>Region</th>${head('pop', 'People')}${head('gdp', 'GDP')}${head('gdppc', 'GDP per person')}${head('unemp', 'Unemployment')}${head('life', 'Life expectancy')}${head('density', 'Density')}</tr></thead><tbody>${body}</tbody></table><p>Sorted by ${SORTS[sortKey].label.toLowerCase()}, ${dir === 1 ? 'lowest first' : 'highest first'}. <a href="#/compare">Compare two regions side by side →</a></p>` + sourceNote('Population estimates and Regional GDP, 2025.'))}`;
}

export function regionDetail(slug) {
  const r = REGIONS.find((x) => x.slug === slug);
  if (!r) return `<h1>Region not found</h1><p>No region with that address exists. <a href="#/regions">See all regions →</a></p>`;
  const national = { pop: 8420, gdppc: 37120, unemp: 4.1, life: 81.4, medianAge: 41.6 };
  const cards = [
    statCard('People', thousands(r.pop * 1000), `${((r.pop / 84.2)).toFixed(1)}% of Auralia`),
    statCard('GDP', `$${regionGdp(r).toFixed(1)}bn`, `${dollars(r.gdppc)} per person`),
    statCard('Unemployment', pct(r.unemp), 'national average 4.1%'),
    statCard('Life expectancy', `${oneDecimal(r.life)} years`, 'national average 81.4 years'),
  ].join('');
  const others = REGIONS.filter((x) => x.slug !== slug)
    .map((x) => `<a class="chip" href="#/region/${x.slug}">${esc(x.name)}</a>`)
    .join('');
  return `
  ${pageHead(r.name, r.note + ` Its largest town is ${r.town}. The region covers ${thousands(r.area)} km² — ${((r.area / COUNTRY.areaKm2) * 100).toFixed(1)}% of the country — with ${thousands(regionDensity(r))} people per km².`)}
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section(`${r.name} against the country`, barChart({ title: `${r.name} compared with the national average`, items: [
      { label: 'GDP per person ($000)', value: Math.round(r.gdppc / 1000), short: 'GDP/person' },
      { label: 'Unemployment (%)', value: r.unemp, short: 'Unemployment' },
      { label: 'Life expectancy (yrs)', value: r.life, short: 'Life exp.' },
      { label: 'Median age (yrs)', value: r.medianAge, short: 'Median age' },
    ] }) + '<p>GDP per person is shown in thousands of dollars; the other bars are in their own units, so read each bar against its label.</p>' + sourceNote('Regional GDP and population estimates, 2025.'))}
    ${section('In numbers', `<table class="data-table"><tbody>
      <tr><th>People</th><td>${thousands(r.pop * 1000)}</td><td>national: 8,420,000</td></tr>
      <tr><th>Land area</th><td>${thousands(r.area)} km²</td><td>national: ${thousands(COUNTRY.areaKm2)} km²</td></tr>
      <tr><th>Density</th><td>${thousands(regionDensity(r))} per km²</td><td>national: 103.9 per km²</td></tr>
      <tr><th>GDP</th><td>$${regionGdp(r).toFixed(1)}bn</td><td>national: $312.6bn</td></tr>
      <tr><th>GDP per person</th><td>${dollars(r.gdppc)}</td><td>national: ${dollars(national.gdppc)}</td></tr>
      <tr><th>Unemployment</th><td>${pct(r.unemp)}</td><td>national: ${pct(national.unemp)}</td></tr>
      <tr><th>Life expectancy</th><td>${oneDecimal(r.life)} years</td><td>national: ${oneDecimal(national.life)} years</td></tr>
      <tr><th>Median age</th><td>${oneDecimal(r.medianAge)} years</td><td>national: ${oneDecimal(national.medianAge)} years</td></tr>
      </tbody></table>` + sourceNote('Regional GDP, population estimates and life tables, 2025.'))}
  </div>
  ${section('Other regions', `<p class="chips">${others}</p>`)}
  <p><a href="#/regions">← All regions</a> · <a href="#/compare">Compare ${esc(r.name)} with another region →</a></p>`;
}

export function compare(params) {
  const aSlug = REGIONS.some((r) => r.slug === params.get('a')) ? params.get('a') : 'meridian-capital';
  const bSlug = REGIONS.some((r) => r.slug === params.get('b')) ? params.get('b') : 'highfield';
  const a = REGIONS.find((r) => r.slug === aSlug);
  const b = REGIONS.find((r) => r.slug === bSlug);
  const options = (selected) => REGIONS.map((r) => `<option value="${r.slug}"${r.slug === selected ? ' selected' : ''}>${esc(r.name)}</option>`).join('');
  const row = (label, va, vb, fmt) => `<tr><th>${label}</th><td>${fmt(va)}</td><td>${fmt(vb)}</td></tr>`;
  const diff = (label, va, vb, fmt) => {
    const d = va - vb;
    const word = d > 0 ? 'higher' : d < 0 ? 'lower' : 'the same';
    return `<p>${esc(a.name)} is ${fmt(Math.abs(d))} ${word} than ${esc(b.name)} on ${label.toLowerCase()}.</p>`;
  };
  return `
  ${pageHead('Compare regions', 'Pick any two regions and see them side by side. Changing a menu updates the comparison at once.')}
  ${section('Choose two regions', `<form id="compare-form" class="compare-form">
    <label>First region <select id="compare-a" name="a">${options(aSlug)}</select></label>
    <label>Second region <select id="compare-b" name="b">${options(bSlug)}</select></label>
    <button type="submit">Compare</button>
  </form>`)}
  ${section(`${a.name} vs ${b.name}`, `<table class="data-table"><thead><tr><th>Measure</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead><tbody>
    ${row('People', a.pop * 1000, b.pop * 1000, thousands)}
    ${row('Land area', a.area, b.area, (v) => thousands(v) + ' km²')}
    ${row('Density', regionDensity(a), regionDensity(b), (v) => thousands(v) + ' /km²')}
    ${row('GDP', regionGdp(a), regionGdp(b), (v) => '$' + v.toFixed(1) + 'bn')}
    ${row('GDP per person', a.gdppc, b.gdppc, dollars)}
    ${row('Unemployment', a.unemp, b.unemp, pct)}
    ${row('Life expectancy', a.life, b.life, (v) => oneDecimal(v) + ' years')}
    ${row('Median age', a.medianAge, b.medianAge, (v) => oneDecimal(v) + ' years')}
  </tbody></table>
  ${diff('GDP per person', a.gdppc, b.gdppc, dollars)}
  ${diff('unemployment', a.unemp, b.unemp, pct)}` + sourceNote('Regional GDP and population estimates, 2025.'))}
  <p><a href="#/regions">← All regions</a></p>`;
}

// After the compare page renders, keep its menus in step with the address.
export function bindCompare() {
  const form = document.getElementById('compare-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const a = document.getElementById('compare-a').value;
    const b = document.getElementById('compare-b').value;
    location.hash = `#/compare?a=${a}&b=${b}`;
  });
}
