// Population: the age pyramid, the ten-year trend, births and deaths, and
// how the population is spread across the regions.

import { SERIES, AGE_GROUPS, AGE_MEN, AGE_WOMEN, VITAL, REGIONS } from './data.js';
import { lineChart, pyramidChart } from './charts.js';
import { pageHead, statCard, section, sourceNote } from './layout.js';
import { esc, thousands } from './format.js';

export function population() {
  const cards = [
    statCard('Population', '8.42 million', 'mid-2025 estimate'),
    statCard('Median age', '41.6 years', 'up from 39.9 in 2015'),
    statCard('Births in 2025', '92,300', '11.0 per 1,000 people'),
    statCard('Net migration', '+18,900', 'arrivals minus departures'),
  ].join('');
  const vitalRows = VITAL.map((v) => `<tr><td>${esc(v.label)}</td><td><strong>${esc(v.value)}</strong></td><td>${esc(v.detail)}</td></tr>`).join('');
  const regionRows = REGIONS.map(
    (r) => `<tr><td><a href="#/region/${r.slug}">${esc(r.name)}</a></td><td>${thousands(r.pop * 1000)}</td><td>${((r.pop / 84.2)).toFixed(1)}%</td><td>${thousands(r.pop * 1000 / r.area)} per km²</td></tr>`,
  ).join('');
  return `
  ${pageHead('Population', '8.42 million people live in Auralia — 4.11 million men and 4.32 million women. The population grew by 40,000 in 2025: 21,100 more births than deaths, plus 18,900 net migrants.')}
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section('Age structure, 2025', pyramidChart({ title: 'Population by age and sex, 2025', groups: AGE_GROUPS, men: AGE_MEN, women: AGE_WOMEN }) + '<p>The bulge at ages 40–49 is the generation born in the late 1970s; the narrow base is the smaller families of the 2020s. Women outnumber men from age 60 on.</p>' + sourceNote('Population estimates by age and sex, 2025.'))}
    ${section('Population, 2015–2025', lineChart({ title: 'Population of Auralia, 2015 to 2025', years: SERIES.years, values: SERIES.population, unit: 'm', ymin: 'auto' }) + '<p>Growth slowed in 2020, when net migration nearly stopped, and has run at about 40,000 a year since.</p>' + sourceNote('Population estimates, mid-year.'))}
  </div>
  ${section('Births, deaths and migration, 2025', `<table class="data-table"><thead><tr><th>Measure</th><th>2025</th><th>Note</th></tr></thead><tbody>${vitalRows}</tbody></table><p>Births minus deaths (21,100) plus net migration (18,900) equals the year’s growth of 40,000.</p>` + sourceNote('Vital statistics and migration statistics, 2025.'))}
  ${section('Where people live', `<table class="data-table"><thead><tr><th>Region</th><th>People</th><th>Share</th><th>Density</th></tr></thead><tbody>${regionRows}</tbody></table><p>One person in four lives in Meridian Capital; Highfield, the largest region by land, holds fewer than one in eleven.</p>` + sourceNote('Population estimates by region, 2025.'))}
  <p><a href="#/regions">Compare the regions →</a> · <a href="#/indicators">Find a population figure →</a></p>`;
}
