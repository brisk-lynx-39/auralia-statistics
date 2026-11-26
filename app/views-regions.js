// Regions pages: the sortable table of all eight regions, a page for each
// region, and a side-by-side comparison.

import { HEADLINE, REGIONS, regionBySlug, regionDensity, regionGdpPerPerson } from "./data.js";
import { crowns, percent, thousands, esc } from "./format.js";
import { barChart } from "./charts.js";

// The table's current sort, kept here so a click on a column heading
// re-renders the same page in the new order. Default: biggest first.
let sortKey = "population";
let sortDesc = true;

export function setRegionSort(key) {
  if (sortKey === key) {
    sortDesc = !sortDesc;
  } else {
    sortKey = key;
    sortDesc = true;
  }
}

function sortValue(region, key) {
  if (key === "gdp") return region.gdp;
  if (key === "gdpPerPerson") return regionGdpPerPerson(region);
  if (key === "unemployment") return region.unemployment;
  if (key === "lifeExpectancy") return region.lifeExpectancy;
  if (key === "density") return regionDensity(region);
  return region.population;
}

function sortedRegions() {
  return [...REGIONS].sort((a, b) => {
    const d = sortValue(a, sortKey) - sortValue(b, sortKey);
    return sortDesc ? -d : d;
  });
}

function sortHeader(key, label, numeric) {
  const arrow = sortKey === key ? (sortDesc ? " ▼" : " ▲") : "";
  return `<th class="${numeric ? "num" : ""}"><a href="#/regions" data-sort="${key}">${label}${arrow}</a></th>`;
}

function regionRows() {
  return sortedRegions()
    .map(
      (r) => `<tr><td><a href="#/region/${r.slug}">${esc(r.name)}</a></td>
<td class="num">${thousands(r.population)}</td>
<td class="num">${crownsBillion(r.gdp)}</td>
<td class="num">${crowns(regionGdpPerPerson(r))}</td>
<td class="num">${percent(r.unemployment)}</td>
<td class="num">${r.lifeExpectancy.toFixed(1)}</td>
<td class="num">${thousands(regionDensity(r))}</td></tr>`,
    )
    .join("");
}

export function renderRegions() {
  return `
<h1>Regions of Auralia</h1>
<p class="lede">Eight regions, from the capital's 2.14 million people to the Far Isles'
1.18 million. Click any column heading to sort the table — by population, output,
income per person, unemployment, life expectancy or density.</p>
<p><a href="#/compare">Compare two regions side by side →</a></p>
<div class="table-wrap"><table>
<thead><tr>
${sortHeader("name", "Region", false)}
${sortHeader("population", "Population", true)}
${sortHeader("gdp", "GDP", true)}
${sortHeader("gdpPerPerson", "GDP per person", true)}
${sortHeader("unemployment", "Unemployment", true)}
${sortHeader("lifeExpectancy", "Life expectancy", true)}
${sortHeader("density", "People per km²", true)}
</tr></thead>
<tbody>${regionRows()}</tbody>
</table></div>
<p class="small">GDP in billion crowns, 2026; GDP per person in crowns, worked out from each
region's GDP and population; unemployment as a percent of the labour force; life
expectancy in years. Sources: Regional accounts; Population estimates; Labour force survey.</p>

<h2>Reading the table</h2>
<p>The capital region earns the most per person (${crowns(regionGdpPerPerson(REGIONS[0]))}),
nearly three times the Far Isles (${crowns(regionGdpPerPerson(REGIONS[7]))}) — but the
Far Isles also have the smallest population and the highest unemployment, at
${percent(REGIONS[7].unemployment)}. Life expectancy differs by three years between the
healthiest region (Meridian Capital, ${REGIONS[0].lifeExpectancy.toFixed(1)}) and the lowest
(Far Isles, ${REGIONS[7].lifeExpectancy.toFixed(1)}).</p>
`;
}

export function renderRegion(slug) {
  const region = regionBySlug(slug);
  if (!region) return renderNotFound(slug);
  const gdpPerPerson = regionGdpPerPerson(region);
  const density = regionDensity(region);
  const share = (region.population / HEADLINE.population) * 100;
  const others = REGIONS.filter((r) => r.slug !== slug).slice(0, 3);
  return `
<h1>${esc(region.name)}</h1>
<p class="lede">${esc(region.note)}</p>

<div class="kpis">
<div class="kpi"><div class="value">${thousands(region.population)}</div><div class="label">People, mid-2026</div><div class="change">${percent(share)} of Auralia</div></div>
<div class="kpi"><div class="value">${crownsBillion(region.gdp)}</div><div class="label">GDP, 2026</div><div class="change">${percent((region.gdp / HEADLINE.gdpBillion) * 100)} of national GDP</div></div>
<div class="kpi"><div class="value">${crowns(gdpPerPerson)}</div><div class="label">GDP per person, 2026</div><div class="change">National: ${crowns(HEADLINE.gdpPerPerson)}</div></div>
<div class="kpi"><div class="value">${percent(region.unemployment)}</div><div class="label">Unemployment, 2026</div><div class="change">National: ${percent(HEADLINE.unemployment)}</div></div>
<div class="kpi"><div class="value">${region.lifeExpectancy.toFixed(1)} years</div><div class="label">Life expectancy</div><div class="change">National: ${HEADLINE.lifeExpectancy.toFixed(1)}</div></div>
<div class="kpi"><div class="value">${thousands(density)} / km²</div><div class="label">Population density</div><div class="change">${thousands(region.areaKm2)} km² of land</div></div>
</div>

<div class="grid2">
<section class="card">
<h3>How ${esc(region.short)} compares</h3>
<figure class="chart">${barChart({ items: [
  { name: region.name, value: gdpPerPerson, color: "#0f766e" },
  { name: "Auralia", value: HEADLINE.gdpPerPerson, color: "#b45309" },
  { name: "Richest region", value: regionGdpPerPerson(REGIONS[0]), color: "#1d4ed8" },
  { name: "Poorest region", value: regionGdpPerPerson(REGIONS[7]), color: "#7c3aed" },
], label: `GDP per person, ${region.name} against Auralia and the extremes`, unit: "", decimals: 0 })}
<figcaption>GDP per person, crowns, 2026. Source: Regional accounts.</figcaption></figure>
</section>
<section class="card">
<h3>About the region</h3>
<p><strong>Largest town:</strong> ${esc(region.town)}.</p>
<p><strong>Main industries:</strong> ${esc(region.industry)}.</p>
<p><strong>Area:</strong> ${thousands(region.areaKm2)} km² — ${percent((region.areaKm2 / 89280) * 100)} of the country.</p>
<p><a href="#/compare/${region.slug}/${others[0].slug}">Compare ${esc(region.short)} with ${esc(others[0].name)} →</a></p>
<p><a href="#/regions">← Back to all regions</a></p>
</section>
</div>
`;
}

function regionOption(region, selected) {
  return `<option value="${region.slug}"${region.slug === selected ? " selected" : ""}>${esc(region.name)}</option>`;
}

export function renderCompare(aSlug, bSlug) {
  const a = regionBySlug(aSlug) ?? REGIONS[0];
  const b = regionBySlug(bSlug) ?? REGIONS[1];
  const rows = [
    ["Population", thousands(a.population), thousands(b.population)],
    ["Share of Auralia", percent((a.population / HEADLINE.population) * 100), percent((b.population / HEADLINE.population) * 100)],
    ["GDP", crownsBillion(a.gdp), crownsBillion(b.gdp)],
    ["GDP per person", crowns(regionGdpPerPerson(a)), crowns(regionGdpPerPerson(b))],
    ["Unemployment", percent(a.unemployment), percent(b.unemployment)],
    ["Life expectancy", a.lifeExpectancy.toFixed(1) + " years", b.lifeExpectancy.toFixed(1) + " years"],
    ["Population density", thousands(regionDensity(a)) + " / km²", thousands(regionDensity(b)) + " / km²"],
    ["Area", thousands(a.areaKm2) + " km²", thousands(b.areaKm2) + " km²"],
    ["Largest town", esc(a.town), esc(b.town)],
    ["Main industries", esc(a.industry), esc(b.industry)],
  ];
  return `
<h1>Compare regions</h1>
<p class="lede">Pick two regions and see them side by side.</p>
<form id="compare-form">
<div class="filters">
<div><label for="compare-a">First region</label>
<select id="compare-a">${REGIONS.map((r) => regionOption(r, a.slug)).join("")}</select></div>
<div><label for="compare-b">Second region</label>
<select id="compare-b">${REGIONS.map((r) => regionOption(r, b.slug)).join("")}</select></div>
<div><button type="submit">Compare</button></div>
</div>
</form>

<h2>${esc(a.name)} against ${esc(b.name)}</h2>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead>
<tbody>
${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
</tbody>
</table></div>
<p>${esc(a.short)} earns ${crowns(regionGdpPerPerson(a))} per person against ${esc(b.short)}'s
${crowns(regionGdpPerPerson(b))} — a gap of ${crowns(Math.abs(regionGdpPerPerson(a) - regionGdpPerPerson(b)))}.
Unemployment is ${percent(a.unemployment)} in ${esc(a.short)} and ${percent(b.unemployment)} in ${esc(b.short)}.</p>
<p><a href="#/regions">← Back to all regions</a></p>
`;
}

export function renderNotFound(path) {
  return `
<h1>Page not found</h1>
<p class="lede">There is no page at <strong>#/${esc(path)}</strong> on Auralia Statistics.
The site's pages are listed below — or try the figure finder.</p>
<ul class="topic-list">
<li><a href="#/">Home</a></li>
<li><a href="#/population">Population</a></li>
<li><a href="#/economy">Economy</a></li>
<li><a href="#/regions">Regions</a></li>
<li><a href="#/society">Society</a></li>
<li><a href="#/indicators">Find a figure</a></li>
<li><a href="#/releases">Releases</a></li>
<li><a href="#/methodology">About &amp; methods</a></li>
</ul>
`;
}

function crownsBillion(n) {
  return "AC " + n.toFixed(1) + " billion";
}
