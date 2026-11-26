// Economy: GDP and its shape, prices and jobs, and trade with the world.

import { SERIES, SECTORS, TRADE } from './data.js';
import { lineChart, dualLineChart, barChart, donutChart } from './charts.js';
import { pageHead, statCard, section, sourceNote } from './layout.js';
import { esc } from './format.js';

export function economy() {
  const cards = [
    statCard('GDP', '$312.6bn', '2025, current prices'),
    statCard('GDP growth', '+2.5%', '2025 on 2024'),
    statCard('Unemployment', '4.1%', 'Oct 2025'),
    statCard('Trade surplus', '+$8.3bn', 'exports $96.4bn, imports $88.1bn'),
  ].join('');
  const sectorRows = SECTORS.map(
    (s) => `<tr><td>${esc(s.name)}</td><td>${s.gdpShare}%</td><td>${s.empShare}%</td></tr>`,
  ).join('');
  const partnerRows = TRADE.partners.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.share}%</td></tr>`).join('');
  const goodsRows = TRADE.goods.map((g) => `<tr><td>${esc(g.name)}</td><td>${g.share}%</td></tr>`).join('');
  return `
  ${pageHead('Economy', 'Auralia’s economy was worth $312.6 billion in 2025 — $37,120 per person — and grew 2.5% on the year. Services dominate; the country sells more goods abroad than it buys.')}
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section('GDP, 2015–2025', lineChart({ title: 'GDP of Auralia in $bn, 2015 to 2025', years: SERIES.years, values: SERIES.gdp, unit: '' }) + '<p>Output fell in 2020 and then grew every year since, passing $300bn for the first time in 2024.</p>' + sourceNote('National Accounts, current prices.'))}
    ${section('Prices and jobs', dualLineChart({ title: 'Consumer price inflation and unemployment, 2015 to 2025', years: SERIES.years, a: SERIES.inflation, b: SERIES.unemployment, aLabel: 'Inflation', bLabel: 'Unemployment' }) + '<p>Inflation peaked at 4.6% in 2022 and has fallen since; unemployment is at its lowest in the series, 4.1%.</p>' + sourceNote('Consumer Price Index; Labour Force Survey.'))}
  </div>
  <div class="grid-2">
    ${section('What the economy is made of', donutChart({ title: 'Shares of GDP by sector, 2025', items: SECTORS.map((s) => ({ label: s.name, value: s.gdpShare })) }) + `<table class="data-table"><thead><tr><th>Sector</th><th>Share of GDP</th><th>Share of jobs</th></tr></thead><tbody>${sectorRows}</tbody></table><p>Services employ an even larger share of people (74.1%) than their share of output — services are less capital-intensive than industry.</p>` + sourceNote('National Accounts; Labour Force Survey, 2025.'))}
    ${section('Trade in goods, 2025', barChart({ title: 'Exports by product group, 2025, % of goods exports', items: TRADE.goods.map((g) => ({ label: g.name, value: g.share, short: g.name.split(' ')[0] })) }) + `<table class="data-table"><thead><tr><th>Export partner</th><th>Share</th></tr></thead><tbody>${partnerRows}</tbody></table><p>Machinery is the biggest export; Nordmark takes nearly a fifth of everything sold abroad.</p>` + sourceNote('Trade in goods, 2025.'))}
  </div>
  <p><a href="#/regions">See which regions drive the economy →</a> · <a href="#/indicators">Find an economic figure →</a></p>`;
}
