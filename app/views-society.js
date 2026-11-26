// Health, education and environment: how long and how well people live,
// what they learn, and the country they live in.

import { SERIES, HEALTH, EDUCATION, ENVIRONMENT } from './data.js';
import { lineChart, barChart, donutChart } from './charts.js';
import { pageHead, statCard, section, sourceNote } from './layout.js';
import { esc } from './format.js';

export function health() {
  const cards = [
    statCard('Life expectancy', '81.4 years', 'men 79.2, women 83.7'),
    statCard('Health spending', '9.8% of GDP', '$30.6bn in 2025'),
    statCard('Physicians', '3.8 per 1,000', 'nurses 9.1 per 1,000'),
    statCard('Hospital beds', '4.2 per 1,000', '2025'),
  ].join('');
  const causeRows = HEALTH.causes.map((c) => `<tr><td>${esc(c.name)}</td><td>${c.share}%</td></tr>`).join('');
  return `
  ${pageHead('Health', 'A child born in Auralia in 2025 can expect to live 81.4 years — 79.2 for a boy, 83.7 for a girl. Life expectancy has risen 1.6 years since 2015.')}
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section('Life expectancy, 2015–2025', lineChart({ title: 'Life expectancy at birth, 2015 to 2025', years: SERIES.years, values: SERIES.lifeExpectancy, unit: ' yrs', ymin: 'auto' }) + '<p>The rise paused in 2020 and resumed after it; women have lived about four and a half years longer than men throughout.</p>' + sourceNote('Life tables, 2015–2025.'))}
    ${section('What people die of, 2025', donutChart({ title: 'Causes of death, 2025', items: HEALTH.causes.map((c) => ({ label: c.name, value: c.share })) }) + `<table class="data-table"><thead><tr><th>Cause</th><th>Share of deaths</th></tr></thead><tbody>${causeRows}</tbody></table>` + sourceNote('Causes of death, 2025.'))}
  </div>
  <p>Health spending of 9.8% of GDP covers a public system free at the point of use, funded from general taxation. <a href="#/indicators">Find a health figure →</a></p>`;
}

export function education() {
  const cards = [
    statCard('Adult literacy', '99.1%', 'age 15 and over'),
    statCard('Tertiary attainment', '46.2%', 'of people aged 25–64'),
    statCard('Education spending', '5.4% of GDP', '2025'),
    statCard('Pupils per teacher', '14.6', 'primary schools'),
  ].join('');
  const rows = EDUCATION.attainment.map((a) => `<tr><td>${esc(a.name)}</td><td>${a.share}%</td></tr>`).join('');
  return `
  ${pageHead('Education', 'Nearly everyone in Auralia can read and write, and almost half of working-age adults hold a degree. School is free and compulsory from age 6 to 16.')}
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section('Highest qualification, ages 25–64', barChart({ title: 'Highest qualification of people aged 25 to 64, 2025', items: EDUCATION.attainment.map((a) => ({ label: a.name, value: a.share, short: a.name.split(' ')[0] })) }) + `<table class="data-table"><thead><tr><th>Highest qualification</th><th>Share</th></tr></thead><tbody>${rows}</tbody></table><p>The share with a degree has risen from 31% in 2015 to 46% in 2025.</p>` + sourceNote('Education statistics, 2025.'))}
    ${section('Enrolment and schooling', `<table class="data-table"><tbody>
      <tr><th>Primary enrolment</th><td>99.4%</td><td>of children aged 6–11</td></tr>
      <tr><th>Secondary enrolment</th><td>96.8%</td><td>of young people aged 12–17</td></tr>
      <tr><th>Tertiary enrolment</th><td>58.3%</td><td>gross, of the 18–24 age group</td></tr>
      <tr><th>Average years of schooling</th><td>12.9 years</td><td>adults aged 25 and over</td></tr>
      <tr><th>Pupils per teacher, primary</th><td>14.6</td><td>national average</td></tr>
      <tr><th>Spending</th><td>5.4% of GDP</td><td>public spending on education</td></tr>
      </tbody></table><p>Enrolment is counted on the first school day of October each year.</p>` + sourceNote('Education statistics, 2025.'))}
  </div>
  <p><a href="#/indicators">Find an education figure →</a></p>`;
}

export function environment() {
  const cards = [
    statCard('CO₂ per person', '4.1 tonnes', '34.5 million tonnes in all'),
    statCard('Renewable electricity', '58%', 'hydro, wind and solar'),
    statCard('Forest cover', '41% of land', 'protected areas 18%'),
    statCard('Recycling rate', '52%', 'of household waste'),
  ].join('');
  const mixRows = ENVIRONMENT.energyMix.map((e) => `<tr><td>${esc(e.name)}</td><td>${e.share}%</td><td>${e.renewable ? 'Renewable' : 'Not renewable'}</td></tr>`).join('');
  return `
  ${pageHead('Environment', 'Auralia emits 4.1 tonnes of CO₂ per person a year — down from 5.6 in 2015 — and more than half its electricity now comes from water, wind and sun.')}
  <div class="stat-grid">${cards}</div>
  <div class="grid-2">
    ${section('Where electricity comes from, 2025', barChart({ title: 'Electricity generation by source, 2025', items: ENVIRONMENT.energyMix.map((e) => ({ label: e.name, value: e.share, short: e.name })) }) + `<table class="data-table"><thead><tr><th>Source</th><th>Share</th><th>Type</th></tr></thead><tbody>${mixRows}</tbody></table><p>Hydro, wind and solar together make 58% of generation; gas is the largest single fossil source at 27%.</p>` + sourceNote('Energy statistics, 2025.'))}
    ${section('Air, land and waste', `<table class="data-table"><tbody>
      <tr><th>CO₂ emissions</th><td>34.5 million tonnes</td><td>4.1 tonnes per person</td></tr>
      <tr><th>Fine particles (PM2.5)</th><td>9.8 µg/m³</td><td>annual average, urban areas</td></tr>
      <tr><th>Forest cover</th><td>41% of land</td><td>33,600 km²</td></tr>
      <tr><th>Protected areas</th><td>18% of land</td><td>national parks and reserves</td></tr>
      <tr><th>Household recycling</th><td>52%</td><td>of household waste by weight</td></tr>
      </tbody></table><p>Emissions are counted where the fuel is burned, following the national inventory method.</p>` + sourceNote('Emissions inventory; land use survey; waste statistics, 2025.'))}
  </div>
  <p><a href="#/indicators">Find an environment figure →</a></p>`;
}
