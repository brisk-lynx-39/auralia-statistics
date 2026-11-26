// Home page: the figures a visitor comes for at a glance, the population
// trend, the shape of the economy, the latest releases, and a way into
// every topic and every region.

import { HEADLINE, YEARS, POPULATION_SERIES, SECTORS, RELEASES, REGIONS, gdpPerPersonAt } from "./data.js";
import { crowns, crownsBillion, millions, percent, thousands, esc } from "./format.js";
import { lineChart, donutChart } from "./charts.js";

function kpi(value, label, change) {
  return `<div class="kpi"><div class="value">${value}</div><div class="label">${label}</div><div class="change">${change}</div></div>`;
}

function regionChips() {
  return REGIONS.map((r) => `<a class="chip" href="#/region/${r.slug}">${esc(r.name)}</a>`).join("");
}

function latestReleases() {
  return RELEASES.slice(0, 4)
    .map((r) => `<li><time>${esc(r.date)}</time> — <span class="title">${esc(r.title)}</span><br><span class="small">${esc(r.note)}</span></li>`)
    .join("");
}

export function renderHome() {
  return `
<h1>Auralia in figures</h1>
<p class="lede">Population, economy, regions, health, education and environment for the
country of Auralia — the official figures, explained in plain language, with
every number traced to its source and year.</p>

<section aria-label="Headline figures">
<div class="kpis">
${kpi(millions(HEADLINE.population), "People, mid-2026", "+" + percent(HEADLINE.populationGrowth) + " on 2025")}
${kpi(crownsBillion(HEADLINE.gdpBillion), "Economy (GDP), 2026", "+" + percent(HEADLINE.realGrowth) + " real growth")}
${kpi(crowns(HEADLINE.gdpPerPerson), "GDP per person, 2026", crowns(gdpPerPersonAt(8)) + " in 2025")}
${kpi(percent(HEADLINE.unemployment), "Unemployment, 2026", "Down from 4.7% in 2025")}
${kpi(percent(HEADLINE.inflation), "Inflation (CPI), 2026", "Down from 2.2% in 2025")}
${kpi(HEADLINE.lifeExpectancy.toFixed(1) + " years", "Life expectancy at birth", "79.2 for men, 83.7 for women")}
</div>
</section>

<div class="grid2">
<section class="card">
<h3>Ten years of population</h3>
<figure class="chart">${lineChart({ years: YEARS, values: POPULATION_SERIES, unit: "million", label: "Population of Auralia, 2017 to 2026, millions", decimals: 2 })}
<figcaption>Mid-year population, millions. Source: Population estimates, 2026.</figcaption></figure>
<p>Auralia grew by ${thousands(HEADLINE.population - 12400000)} people in the year to mid-2026:
${thousands(34200)} more births than deaths and ${thousands(45800)} net migrants.
<a href="#/population">Population in full →</a></p>
</section>

<section class="card">
<h3>The shape of the economy</h3>
${donutChart({ items: SECTORS.map((s) => ({ name: s.name, value: s.share })), label: "Shares of GDP by sector, 2026", centerTop: "AC 486.2bn", centerBottom: "GDP, 2026" })}
<p>Services earn nearly three-quarters of national income, while manufacturing
still employs one worker in seven. <a href="#/economy">Economy in full →</a></p>
</section>
</div>

<h2>Explore by topic</h2>
<ul class="topic-list">
<li><a href="#/population">Population</a> — who we are, how we age, where we live</li>
<li><a href="#/economy">Economy</a> — output, prices, jobs and trade</li>
<li><a href="#/regions">Regions</a> — all eight regions, side by side</li>
<li><a href="#/society">Society</a> — health, education and environment</li>
<li><a href="#/indicators">Find a figure</a> — every headline indicator, searchable</li>
<li><a href="#/releases">Latest releases</a> — what was published, and when</li>
</ul>

<h2>Regions of Auralia</h2>
<p>Eight regions, from the capital to the Far Isles. Pick one to see its own page.</p>
<div class="chips">${regionChips()}</div>

<h2>Latest releases</h2>
<ul class="releases">${latestReleases()}</ul>
<p><a href="#/releases">All releases →</a></p>

<p class="note"><strong>About these figures.</strong> Auralia is a fictional country and
every figure here is illustrative — invented to be internally consistent, so a
region's numbers add up to the national total. Each page says where its figures
come from; see <a href="#/methodology">About &amp; methods</a> for the full story.</p>
`;
}
