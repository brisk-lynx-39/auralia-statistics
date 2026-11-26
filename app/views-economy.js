// Economy page: output, prices and jobs, the sectors that make the
// economy, and trade in goods.

import { GDP_SERIES, HEADLINE, INFLATION_SERIES, SECTORS, TRADE, UNEMPLOYMENT_SERIES, YEARS, gdpPerPersonAt } from "./data.js";
import { crowns, crownsBillion, percent, thousands, esc } from "./format.js";
import { barChart, columnChart, donutChart, lineChart } from "./charts.js";

function sectorRows() {
  return SECTORS.map(
    (s) => `<tr><td>${esc(s.name)}</td><td class="num">${percent(s.share)}</td><td class="num">${crownsBillion(s.value)}</td><td class="num">${percent(s.jobsShare)}</td></tr>`,
  ).join("");
}

function tradeRows(items) {
  return items
    .map((t) => `<tr><td>${esc(t.name)}</td><td class="num">${percent(t.share)}</td></tr>`)
    .join("");
}

export function renderEconomy() {
  const gdpPerPersonSeries = YEARS.map((_, i) => gdpPerPersonAt(i));
  return `
<h1>Economy</h1>
<p class="lede">Auralia's economy is worth <strong>${crownsBillion(HEADLINE.gdpBillion)}</strong>
in 2026 — ${crowns(HEADLINE.gdpPerPerson)} per person — and grew ${percent(HEADLINE.realGrowth)}
in real terms. Prices rose ${percent(HEADLINE.inflation)}, and ${percent(HEADLINE.unemployment)}
of the labour force is out of work.</p>

<div class="kpis">
<div class="kpi"><div class="value">${crownsBillion(HEADLINE.gdpBillion)}</div><div class="label">GDP, 2026</div><div class="change">+${percent(HEADLINE.realGrowth)} real growth</div></div>
<div class="kpi"><div class="value">${crowns(HEADLINE.gdpPerPerson)}</div><div class="label">GDP per person, 2026</div><div class="change">${crowns(gdpPerPersonAt(8))} in 2025</div></div>
<div class="kpi"><div class="value">${percent(HEADLINE.unemployment)}</div><div class="label">Unemployment, 2026</div><div class="change">Lowest in a decade</div></div>
</div>

<div class="grid2">
<section class="card">
<h3>Ten years of output</h3>
<figure class="chart">${lineChart({ years: YEARS, values: GDP_SERIES, unit: "bn AC", label: "GDP at current prices, 2017 to 2026, billion crowns", decimals: 0 })}
<figcaption>GDP at current prices, billion crowns. The 2020 dip is the pandemic year;
output has grown every year since. Source: National accounts.</figcaption></figure>
</section>

<section class="card">
<h3>GDP per person is rising</h3>
<figure class="chart">${lineChart({ years: YEARS, values: gdpPerPersonSeries, unit: "AC", label: "GDP per person, 2017 to 2026, crowns", color: "#b45309", decimals: 0 })}
<figcaption>GDP per person, crowns, worked out from GDP and population each year.
Source: National accounts; Population estimates.</figcaption></figure>
</section>
</div>

<h2>Prices and jobs</h2>
<div class="grid2">
<section class="card">
<h3>Inflation is back near target</h3>
<figure class="chart">${columnChart({ items: YEARS.map((y, i) => ({ name: String(y), value: INFLATION_SERIES[i], color: "#0f766e" })), label: "Consumer price inflation, 2017 to 2026, percent", unit: "%" })}
<figcaption>Consumer price inflation, percent a year. The 2022 spike (5.4%) was energy
prices; the rate has fallen every year since. Source: Consumer prices.</figcaption></figure>
</section>
<section class="card">
<h3>Unemployment keeps falling</h3>
<figure class="chart">${lineChart({ years: YEARS, values: UNEMPLOYMENT_SERIES, unit: "%", label: "Unemployment rate, 2017 to 2026, percent", color: "#1d4ed8", decimals: 1 })}
<figcaption>Unemployment, percent of the labour force. The 2020 peak (6.9%) is the
pandemic year. Source: Labour force survey.</figcaption></figure>
<p>Long-term unemployment — out of work for a year or more — is 1.1% of the labour
force, and vacancies stand at 96,000, about two jobseekers per vacancy.</p>
</section>
</div>

<h2>What the economy makes</h2>
<div class="grid2">
<section class="card">
<h3>Sectors by share of GDP</h3>
${donutChart({ items: SECTORS.map((s) => ({ name: s.name, value: s.share })), label: "Shares of GDP by sector, 2026", centerTop: "AC 486.2bn", centerBottom: "GDP, 2026" })}
</section>
<section class="card">
<h3>Services dominate, manufacturing endures</h3>
<div class="table-wrap"><table>
<thead><tr><th>Sector</th><th class="num">Share of GDP</th><th class="num">Value</th><th class="num">Share of jobs</th></tr></thead>
<tbody>${sectorRows()}</tbody>
</table></div>
<p>Services earn more than seven crowns in ten, but manufacturing still produces
${crownsBillion(71.9)} of output and pays the highest average wages outside finance.</p>
</section>
</div>

<h2>Trade in goods</h2>
<p>Auralia sold ${crownsBillion(TRADE.exports)} of goods abroad in 2026 and bought
${crownsBillion(TRADE.imports)} — a surplus of ${crownsBillion(TRADE.balance)}.</p>
<div class="grid2">
<section class="card">
<h3>What we sell</h3>
<figure class="chart">${barChart({ items: TRADE.exportGoods.map((g) => ({ name: g.name, value: g.share })), label: "Exports by commodity, 2026, percent", unit: "%", decimals: 1 })}
<figcaption>Share of goods exports, 2026. Source: Trade in goods.</figcaption></figure>
</section>
<section class="card">
<h3>Who we sell to</h3>
<div class="table-wrap"><table>
<thead><tr><th>Partner</th><th class="num">Share of exports</th></tr></thead>
<tbody>${tradeRows(TRADE.partners)}</tbody>
</table></div>
<p>Four partners take more than half of all exports. Nordmark alone buys
${percent(18.2)} — mostly machinery and food.</p>
</section>
</div>
`;
}
