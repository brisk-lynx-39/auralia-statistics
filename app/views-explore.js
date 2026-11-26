// The indicator explorer — every headline figure, searchable and filterable
// — and the About & methods page, which says where the numbers come from and
// how to read them.

import { INDICATORS } from './data.js';
import { pageHead, section, sourceNote } from './layout.js';
import { esc } from './format.js';

const CATEGORIES = [...new Set(INDICATORS.map((i) => i.cat))];

function indicatorRows(list) {
  return list
    .map(
      (i) => `<tr><td>${esc(i.name)}</td><td><strong>${esc(i.value)}</strong></td><td>${esc(i.year)}</td><td class="hide-sm">${esc(i.unit)}</td><td>${esc(i.cat)}</td><td class="hide-sm">${esc(i.source)}</td></tr>`,
    )
    .join('');
}

export function indicators(params) {
  const q = (params.get('q') || '').trim().toLowerCase();
  const cat = params.get('cat') || 'All';
  const filtered = INDICATORS.filter(
    (i) =>
      (cat === 'All' || i.cat === cat) &&
      (!q || i.name.toLowerCase().includes(q) || i.source.toLowerCase().includes(q)),
  );
  const options = ['All', ...CATEGORIES]
    .map((c) => `<option${c === cat ? ' selected' : ''}>${c}</option>`)
    .join('');
  return `
  ${pageHead('Find a figure', 'Every headline indicator in one place. Type to search by name or source, or narrow it to one topic — the table updates as you type.')}
  ${section('Search the indicators', `<form id="indicator-form" class="filter-bar" action="#/indicators" method="get">
    <label>Search <input id="indicator-q" name="q" type="search" value="${esc(params.get('q') || '')}" placeholder="e.g. unemployment, GDP, forest"></label>
    <label>Topic <select id="indicator-cat" name="cat">${options}</select></label>
    <button type="submit">Search</button>
  </form>
  <p id="indicator-count">Showing ${filtered.length} of ${INDICATORS.length} indicators.</p>
  <div class="table-scroll"><table class="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th class="hide-sm">Unit</th><th>Topic</th><th class="hide-sm">Source</th></tr></thead><tbody id="indicator-rows">${indicatorRows(filtered)}</tbody></table></div>` + sourceNote('Auralia Statistical Yearbook 2025 and the surveys named in each row.'))}
  <p><a href="#/methodology">How these figures are compiled →</a></p>`;
}

// Live filtering while typing, without waiting for the form to be sent.
export function bindIndicators() {
  const q = document.getElementById('indicator-q');
  const cat = document.getElementById('indicator-cat');
  const rows = document.getElementById('indicator-rows');
  const count = document.getElementById('indicator-count');
  if (!q || !rows || !count) return;
  const apply = () => {
    const needle = q.value.trim().toLowerCase();
    const topic = cat.value;
    const list = INDICATORS.filter(
      (i) =>
        (topic === 'All' || i.cat === topic) &&
        (!needle || i.name.toLowerCase().includes(needle) || i.source.toLowerCase().includes(needle)),
    );
    rows.innerHTML = indicatorRows(list);
    count.textContent = `Showing ${list.length} of ${INDICATORS.length} indicators.`;
  };
  q.addEventListener('input', apply);
  cat.addEventListener('change', apply);
  document.getElementById('indicator-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.value.trim()) params.set('q', q.value.trim());
    if (cat.value !== 'All') params.set('cat', cat.value);
    location.hash = '#/indicators' + (params.toString() ? '?' + params.toString() : '');
  });
}

export function methodology() {
  return `
  ${pageHead('About & methods', 'How to read this site, where its figures come from, and what they are not.')}
  ${section('What this site is', `<p>The Auralia Statistics Office publishes the country’s official statistics. This site is its front door: the headline figures, the tables behind them, and the release calendar — written so that anyone, not only statisticians, can find the number they need and see where it came from.</p>
  <p><strong>A note on the figures.</strong> Auralia is a fictional country and the figures on this site are an illustrative dataset, compiled to be internally consistent: the regions add up to the country, and the population change for 2025 equals births minus deaths plus net migration. They are not the official statistics of any real country, and no real person or place is described here.</p>`)}
  ${section('Where the figures come from', `<table class="data-table"><thead><tr><th>Figures</th><th>Source</th><th>How often</th></tr></thead><tbody>
    <tr><td>Population, age, regions</td><td>Population estimates; Census 2021</td><td>Yearly; census every ten years</td></tr>
    <tr><td>GDP, sectors, trade</td><td>National Accounts; Trade in goods</td><td>Quarterly; yearly</td></tr>
    <tr><td>Jobs and wages</td><td>Labour Force Survey; Earnings survey</td><td>Monthly; quarterly</td></tr>
    <tr><td>Prices</td><td>Consumer Price Index</td><td>Monthly</td></tr>
    <tr><td>Health</td><td>Life tables; Health accounts</td><td>Yearly</td></tr>
    <tr><td>Education</td><td>Education statistics</td><td>Yearly</td></tr>
    <tr><td>Environment</td><td>Emissions inventory; Energy statistics</td><td>Yearly</td></tr>
    </tbody></table>`)}
  ${section('Revisions', `<p>Figures are revised when better data arrives: GDP for the latest quarter is revised twice, population estimates once a year, and the census replaces estimates for its year. Every revised figure on this site carries the year it refers to, and the release calendar on the <a href="#/releases">releases page</a> says when the next revision lands.</p>`)}
  ${section('Using the figures', `<p>You may quote any figure on this site with its source and year — for example, “Auralia’s population was 8.42 million in mid-2025 (Population estimates)”. Figures are rounded for reading: populations to the nearest thousand, money to the nearest $100 million. Small differences between a rounded total and its parts are rounding, not error.</p>`)}
  <p><a href="#/">← Back to the home page</a></p>`;
}
