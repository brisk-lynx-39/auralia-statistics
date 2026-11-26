// Society pages: health, education and environment — one overview page
// with all three, and a page for each topic on its own.

import { EDUCATION, ENVIRONMENT, HEALTH, HEADLINE } from "./data.js";
import { percent, esc } from "./format.js";
import { barChart } from "./charts.js";

function healthSection() {
  return `
<h2 id="health">Health</h2>
<p>Auralian babies born in 2026 can expect to live <strong>${HEALTH.lifeExpectancy.toFixed(1)} years</strong>
— ${HEADLINE.lifeExpectancyFemale.toFixed(1)} for girls, ${HEADLINE.lifeExpectancyMale.toFixed(1)} for boys.
Infant mortality is ${HEALTH.infantMortality.toFixed(1)} deaths per 1,000 live births, and the health
service spends ${percent(HEALTH.healthSpending)} of GDP.</p>
<div class="grid2">
<section class="card">
<h3>Health in numbers</h3>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th class="num">Value</th><th class="num">Year</th></tr></thead>
<tbody>
<tr><td>Life expectancy at birth</td><td class="num">${HEALTH.lifeExpectancy.toFixed(1)} years</td><td class="num">2026</td></tr>
<tr><td>Infant mortality</td><td class="num">${HEALTH.infantMortality.toFixed(1)} per 1,000</td><td class="num">2026</td></tr>
<tr><td>Hospital beds</td><td class="num">${HEALTH.hospitalBeds.toFixed(1)} per 1,000 people</td><td class="num">2025</td></tr>
<tr><td>Doctors</td><td class="num">${HEALTH.doctors.toFixed(1)} per 1,000 people</td><td class="num">2025</td></tr>
<tr><td>Health spending</td><td class="num">${percent(HEALTH.healthSpending)}</td><td class="num">2025</td></tr>
<tr><td>Adults who smoke</td><td class="num">${percent(HEALTH.smoking)}</td><td class="num">2025</td></tr>
<tr><td>Adults living with obesity</td><td class="num">${percent(HEALTH.obesity)}</td><td class="num">2025</td></tr>
</tbody>
</table></div>
<p class="small">Sources: Vital statistics; Health resources; Health accounts.</p>
</section>
<section class="card">
<h3>Where health stands</h3>
<p>Life expectancy has risen by 2.3 years since 2017, driven by fewer deaths
from heart disease and stroke. The gap between the healthiest and least healthy
regions is three years — the same gap as in income per person, and the office
publishes both together so the link can be seen, not assumed.</p>
<p>Smoking has fallen by a third in a decade, to ${percent(HEALTH.smoking)} of adults,
while obesity has levelled off at about one adult in five.</p>
<p><a href="#/indicators">Health indicators →</a></p>
</section>
</div>
`;
}

function educationSection() {
  return `
<h2 id="education">Education</h2>
<p>Nearly every Auralian adult can read and write (${percent(EDUCATION.literacy)} literacy),
and ${percent(EDUCATION.tertiary)} of 25- to 34-year-olds hold a tertiary qualification.
The country spends ${percent(EDUCATION.spending)} of GDP on education, and children stay
in school for ${EDUCATION.schoolingYears.toFixed(1)} years on average.</p>
<div class="grid2">
<section class="card">
<h3>Education in numbers</h3>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th class="num">Value</th><th class="num">Year</th></tr></thead>
<tbody>
<tr><td>Adult literacy</td><td class="num">${percent(EDUCATION.literacy)}</td><td class="num">2025</td></tr>
<tr><td>Primary enrolment</td><td class="num">${percent(EDUCATION.primaryEnrolment)}</td><td class="num">2026</td></tr>
<tr><td>Secondary enrolment</td><td class="num">${percent(EDUCATION.secondaryEnrolment)}</td><td class="num">2026</td></tr>
<tr><td>Tertiary attainment, age 25–34</td><td class="num">${percent(EDUCATION.tertiary)}</td><td class="num">2026</td></tr>
<tr><td>Education spending</td><td class="num">${percent(EDUCATION.spending)} of GDP</td><td class="num">2025</td></tr>
<tr><td>Average years of schooling</td><td class="num">${EDUCATION.schoolingYears.toFixed(1)} years</td><td class="num">2025</td></tr>
</tbody>
</table></div>
<p class="small">Sources: Education statistics; Education finance.</p>
</section>
<section class="card">
<h3>Where education stands</h3>
<p>Tertiary attainment has risen from 31.8% in 2017 to ${percent(EDUCATION.tertiary)} in 2026,
but the rise is uneven: in Meridian Capital more than half of young adults hold a
degree, in the Far Isles fewer than a third. Primary enrolment is effectively
universal at ${percent(EDUCATION.primaryEnrolment)}.</p>
<p><a href="#/indicators">Education indicators →</a></p>
</section>
</div>
`;
}

function environmentSection() {
  return `
<h2 id="environment">Environment</h2>
<p>Forests cover ${percent(ENVIRONMENT.forestCover)} of Auralia, nearly half of all
electricity (${percent(ENVIRONMENT.renewableElectricity)}) comes from renewable sources,
and each person emits ${ENVIRONMENT.co2PerPerson.toFixed(1)} tonnes of carbon dioxide a year.</p>
<div class="grid2">
<section class="card">
<h3>Environment in numbers</h3>
<figure class="chart">${barChart({ items: [
  { name: "Forest cover", value: ENVIRONMENT.forestCover, color: "#15803d" },
  { name: "Renewable electricity", value: ENVIRONMENT.renewableElectricity, color: "#0e7490" },
  { name: "Recycling rate", value: ENVIRONMENT.recycling, color: "#b45309" },
  { name: "Protected land", value: ENVIRONMENT.protectedLand, color: "#7c3aed" },
], label: "Environment indicators, percent", unit: "%", decimals: 1 })}
<figcaption>Percent, latest year. Sources: Land use survey; Energy statistics; Waste statistics.</figcaption></figure>
</section>
<section class="card">
<h3>Environment in detail</h3>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th class="num">Value</th><th class="num">Year</th></tr></thead>
<tbody>
<tr><td>Forest cover</td><td class="num">${percent(ENVIRONMENT.forestCover)} of land</td><td class="num">2025</td></tr>
<tr><td>Renewable share of electricity</td><td class="num">${percent(ENVIRONMENT.renewableElectricity)}</td><td class="num">2026</td></tr>
<tr><td>CO₂ per person</td><td class="num">${ENVIRONMENT.co2PerPerson.toFixed(1)} tonnes</td><td class="num">2025</td></tr>
<tr><td>Household recycling rate</td><td class="num">${percent(ENVIRONMENT.recycling)}</td><td class="num">2025</td></tr>
<tr><td>Protected land</td><td class="num">${percent(ENVIRONMENT.protectedLand)} of land</td><td class="num">2026</td></tr>
<tr><td>Days with good air quality</td><td class="num">${percent(ENVIRONMENT.goodAirDays)} of days</td><td class="num">2025</td></tr>
</tbody>
</table></div>
<p class="small">Sources: Emissions inventory; Land use survey; Air quality monitoring.</p>
</section>
</div>
`;
}

export function renderSociety() {
  return `
<h1>Society</h1>
<p class="lede">How Auralia lives: how long we live and how healthy we are, what we
learn, and the land and air around us.</p>
<div class="kpis">
<div class="kpi"><div class="value">${HEALTH.lifeExpectancy.toFixed(1)} years</div><div class="label">Life expectancy</div><div class="change"><a href="#/health">Health →</a></div></div>
<div class="kpi"><div class="value">${percent(EDUCATION.tertiary)}</div><div class="label">Young adults with a degree</div><div class="change"><a href="#/education">Education →</a></div></div>
<div class="kpi"><div class="value">${percent(ENVIRONMENT.renewableElectricity)}</div><div class="label">Renewable electricity</div><div class="change"><a href="#/environment">Environment →</a></div></div>
</div>
${healthSection()}
${educationSection()}
${environmentSection()}
`;
}

export function renderHealth() {
  return `<h1>Health</h1>
<p class="lede">How long Auralian people live, how healthy they are, and what the health service provides.</p>
${healthSection()}
<p><a href="#/society">← Back to Society</a></p>`;
}

export function renderEducation() {
  return `<h1>Education</h1>
<p class="lede">What Auralia learns: literacy, enrolment, attainment and spending on schools and universities.</p>
${educationSection()}
<p><a href="#/society">← Back to Society</a></p>`;
}

export function renderEnvironment() {
  return `<h1>Environment</h1>
<p class="lede">The land, air and energy of Auralia: forests, renewables, emissions and waste.</p>
${environmentSection()}
<p><a href="#/society">← Back to Society</a></p>`;
}
