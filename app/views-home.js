// Home page and the releases page: the front door of the site, with the six
// headline figures, the population trend, the shape of the economy, the
// latest releases and a way into every topic.

import { KEY, SERIES, SECTORS, REGIONS, RELEASES } from './data.js';
import { lineChart, donutChart } from './charts.js';
import { pageHead, statCard, section, sourceNote } from './layout.js';
import { esc, thousands } from './format.js';

const TOPICS = [
  { href: '#/population', title: 'Population', text: 'How many of us there are, how old we are, and where we live.' },
  { href: '#/economy', title: 'Economy', text: 'GDP, prices, jobs and trade — what Auralia makes and earns.' },
  { href: '#/regions', title: 'Regions', text: 'All eight regions compared, and a page for each one.' },
  { href: '#/health', title: 'Health', text: 'How long we live, what we die of, and what health care costs.' },
  { href: '#/education', title: 'Education', text: 'Schooling, literacy and degrees, from age 5 to 64.' },
  { href: '#/environment', title: 'Environment', text: 'Emissions, energy, forests and the air we breathe.' },
  { href: '#/indicators', title: 'Find a figure', text: 'Search every headline indicator by name or topic.' },
  { href: '#/compare', title: 'Compare regions', text: 'Put any two regions side by side.' },
];

export function home() {
  const cards = KEY.map((k) => statCard(k.label, k.value, k.note, k.page)).join('');
  const topics = TOPICS.map(
    (t) => `<a class="topic-card" href="${t.href}"><span class="topic-title">${esc(t.title)}</span><span class="topic-text">${esc(t.text)}</span><span class="topic-more">Explore →</span></a>`,
  ).join('');
  const releases = RELEASES.slice(0, 4)
    .map((r) => `<li><span class="release-date">${r.date}</span><a href="#/releases">${esc(r.title)}</a><span class="badge">${r.status}</span></li>`)
    .join('');
  const chips = REGIONS.map((r) => `<a class="chip" href="#/region/${r.slug}">${esc(r.name)}</a>`).join('');
  return `
  <div class="hero">
    <p class="eyebrow">Auralia Statistics Office · Official statistics for Auralia</p>
    <h1>Statistics for Auralia</h1>
    <p class="lede">The numbers behind the country: 8.42 million people, eight regions, one
    economy. Every figure on this site comes from the Auralia Statistical
    Yearbook 2025 and the surveys behind it, and every page says where its
    figures came from.</p>
  </div>
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section('Population, 2015–2025', lineChart({ title: 'Population of Auralia, 2015 to 2025', years: SERIES.years, values: SERIES.population, unit: 'm', ymin: 'auto' }) + '<p>Auralia gained 510,000 people in ten years — births and migration together outpacing deaths. <a href="#/population">Population in detail →</a></p>' + sourceNote('Population estimates, mid-year; Auralia Statistical Yearbook 2025.'))}
    ${section('What the economy is made of', donutChart({ title: 'Shares of GDP by sector, 2025', items: SECTORS.map((s) => ({ label: s.name, value: s.gdpShare })) }) + '<p>Services are more than two-thirds of the economy; industry about a fifth. <a href="#/economy">Economy in detail →</a></p>' + sourceNote('National Accounts, 2025.'))}
  </div>
  ${section('Explore by topic', `<div class="topic-grid">${topics}</div>`)}
  ${section('Latest releases', `<ul class="release-list">${releases}</ul><p><a href="#/releases">All releases and the release calendar →</a></p>`)}
  ${section('The eight regions', `<p class="chips">${chips}</p><p>Meridian Capital holds a quarter of the country; the Far Isles, one in sixteen. <a href="#/regions">Compare all regions →</a></p>`)}
  <p class="fineprint">Figures on this site are an illustrative dataset for a fictional
  country, compiled to be internally consistent. They are not the official
  statistics of any real country. See <a href="#/methodology">About &amp; methods</a>.</p>`;
}

export function releases() {
  const rows = RELEASES.map(
    (r) => `<tr><td>${r.date}</td><td>${esc(r.title)}</td><td><span class="badge">${r.status}</span></td></tr>`,
  ).join('');
  return `
  ${pageHead('Releases', 'When each set of figures comes out. Published releases are the latest numbers on this site; upcoming ones are on the calendar.')}
  ${section('Release calendar', `<table class="data-table"><thead><tr><th>Date</th><th>Release</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>` + sourceNote('Release calendar, Auralia Statistics Office, November 2026.'))}
  <p><a href="#/">← Back to the home page</a></p>`;
}
