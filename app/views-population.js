// Population page: the age pyramid, the ten-year trend, births, deaths
// and migration, and where people live.

import { AGE_BANDS, AGE_SHARES, HEADLINE, POPULATION_SERIES, REGIONS, VITAL, YEARS } from "./data.js";
import { millions, percent, thousands, esc } from "./format.js";
import { lineChart, pyramidChart, barChart } from "./charts.js";

function ageShareRows() {
  return AGE_SHARES.map(
    (a) => `<tr><td>${esc(a.group)}</td><td class="num">${percent(a.share)}</td><td class="num">${thousands(a.people)}</td></tr>`,
  ).join("");
}

function regionPopulationRows() {
  return REGIONS.map(
    (r) => `<tr><td><a href="#/region/${r.slug}">${esc(r.name)}</a></td><td class="num">${thousands(r.population)}</td><td class="num">${percent((r.population / HEADLINE.population) * 100)}</td></tr>`,
  ).join("");
}

export function renderPopulation() {
  return `
<h1>Population</h1>
<p class="lede">Auralia is home to <strong>${millions(HEADLINE.population)}</strong> people
(mid-2026). The population is still growing — by ${percent(HEADLINE.populationGrowth)} a year —
and slowly ageing: the median age is ${HEADLINE.medianAge.toFixed(1)} years.</p>

<div class="kpis">
<div class="kpi"><div class="value">${millions(HEADLINE.population)}</div><div class="label">People, mid-2026</div><div class="change">+${thousands(VITAL.totalChange)} in the year</div></div>
<div class="kpi"><div class="value">${HEADLINE.medianAge.toFixed(1)}</div><div class="label">Median age, years</div><div class="change">39.1 in 2017</div></div>
<div class="kpi"><div class="value">${percent(VITAL.fertilityRate, 2)}</div><div class="label">Children per woman</div><div class="change">Below the 2.1 replacement level</div></div>
</div>

<h2>Who we are: the age pyramid</h2>
<figure class="chart">${pyramidChart({ bands: AGE_BANDS, label: "Population by five-year age band and sex, 2026" })}
<figcaption>Population by age and sex, thousands, 2026. The bulge at ages 25–39 is
the echo of the high birth years of the 1990s; the narrow base shows births falling
since. Source: Population estimates, 2026.</figcaption></figure>

<div class="grid2">
<section class="card">
<h3>Age structure</h3>
<div class="table-wrap"><table>
<thead><tr><th>Group</th><th class="num">Share</th><th class="num">People</th></tr></thead>
<tbody>${ageShareRows()}</tbody>
</table></div>
<p>For every 100 people of working age there are 50 children and older people
to support — the old-age dependency ratio, 50.0. <a href="#/indicators">All indicators →</a></p>
</section>

<section class="card">
<h3>Ten years of growth</h3>
<figure class="chart">${lineChart({ years: YEARS, values: POPULATION_SERIES, unit: "million", label: "Population, 2017 to 2026, millions", decimals: 2 })}
<figcaption>Mid-year population, millions. Source: Population estimates, 2017–2026.</figcaption></figure>
<p>Growth has slowed from about 1% a year in 2017–19 to ${percent(HEADLINE.populationGrowth)}
in 2026, as births level off and the population ages.</p>
</section>
</div>

<h2>Births, deaths and migration in 2026</h2>
<div class="grid2">
<section class="card">
<figure class="chart">${barChart({ items: [
  { name: "Births", value: VITAL.births / 1000, color: "#0f766e" },
  { name: "Deaths", value: VITAL.deaths / 1000, color: "#b45309" },
  { name: "Net migration", value: VITAL.netMigration / 1000, color: "#1d4ed8" },
], label: "Births, deaths and net migration, 2026, thousands", unit: "k", decimals: 1 })}
<figcaption>Thousands of people, 2026. Source: Vital statistics; Migration statistics.</figcaption></figure>
</section>
<section class="card">
<h3>The arithmetic of growth</h3>
<div class="table-wrap"><table>
<thead><tr><th>Flow</th><th class="num">People</th><th class="num">Per 1,000</th></tr></thead>
<tbody>
<tr><td>Births</td><td class="num">${thousands(VITAL.births)}</td><td class="num">${VITAL.birthRate.toFixed(1)}</td></tr>
<tr><td>Deaths</td><td class="num">${thousands(VITAL.deaths)}</td><td class="num">${VITAL.deathRate.toFixed(1)}</td></tr>
<tr><td>Natural change</td><td class="num">+${thousands(VITAL.naturalChange)}</td><td class="num">+2.7</td></tr>
<tr><td>Net migration</td><td class="num">+${thousands(VITAL.netMigration)}</td><td class="num">+3.7</td></tr>
<tr><td><strong>Total change</strong></td><td class="num"><strong>+${thousands(VITAL.totalChange)}</strong></td><td class="num"><strong>+6.4</strong></td></tr>
</tbody>
</table></div>
<p>Migration now adds more people than births minus deaths: ${percent((VITAL.netMigration / VITAL.totalChange) * 100, 0)}
of the year's growth came from net migration.</p>
</section>
</div>

<h2>Where people live</h2>
<p>One person in six lives in the capital region; the Far Isles hold fewer than one in ten.</p>
<div class="table-wrap"><table>
<thead><tr><th>Region</th><th class="num">Population</th><th class="num">Share of Auralia</th></tr></thead>
<tbody>${regionPopulationRows()}</tbody>
</table></div>
<p><a href="#/regions">Compare all regions →</a></p>
`;
}
