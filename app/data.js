// Auralia in numbers: one illustrative dataset for the whole site.
// Every figure on every page comes from this file, so the site cannot
// contradict itself. Auralia is fictional; the numbers are invented to be
// coherent (region populations add up to the national total, region GDP
// adds up to national GDP, and per-person figures are GDP divided by
// population), and every page labels them "illustrative".

export const COUNTRY = {
  name: "Auralia",
  capital: "Meridian",
  currency: "Auralian crown",
  currencyCode: "AC",
  areaKm2: 89280,
  referenceYear: 2026,
  source: "National Statistics Office of Auralia",
};

export const YEARS = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

// Mid-year population, millions.
export const POPULATION_SERIES = [11.62, 11.74, 11.86, 11.95, 12.04, 12.13, 12.22, 12.31, 12.40, 12.48];

// GDP at current prices, billion crowns.
export const GDP_SERIES = [348.5, 362.1, 378.4, 371.2, 398.7, 428.9, 449.6, 467.3, 476.8, 486.2];

// Consumer price inflation, percent per year.
export const INFLATION_SERIES = [1.8, 2.2, 1.9, 0.9, 2.6, 5.4, 3.1, 2.4, 2.2, 2.1];

// Unemployment rate, percent of the labour force.
export const UNEMPLOYMENT_SERIES = [5.8, 5.5, 5.2, 6.9, 6.1, 5.4, 5.0, 4.8, 4.7, 4.6];

export const HEADLINE = {
  population: 12480000,
  populationGrowth: 0.6,
  gdpBillion: 486.2,
  gdpPerPerson: 38957,
  realGrowth: 2.4,
  unemployment: 4.6,
  inflation: 2.1,
  lifeExpectancy: 81.4,
  lifeExpectancyMale: 79.2,
  lifeExpectancyFemale: 83.7,
  medianAge: 39.8,
  medianHouseholdIncome: 61400,
  povertyRate: 11.8,
};

// The 2026 population change: births minus deaths plus net migration
// equals the rise from 12.40m to 12.48m (80,000 people).
export const VITAL = {
  births: 138400,
  deaths: 104200,
  birthRate: 11.1,
  deathRate: 8.3,
  naturalChange: 34200,
  netMigration: 45800,
  totalChange: 80000,
  fertilityRate: 1.72,
  infantMortality: 3.2,
};

// Age bands in thousands of people, 2026. Male plus female across all
// bands is 12,480 thousand, the national total.
export const AGE_BANDS = [
  { band: "0–4", male: 375, female: 358 },
  { band: "5–9", male: 388, female: 371 },
  { band: "10–14", male: 402, female: 384 },
  { band: "15–19", male: 418, female: 400 },
  { band: "20–24", male: 442, female: 425 },
  { band: "25–29", male: 466, female: 450 },
  { band: "30–34", male: 470, female: 458 },
  { band: "35–39", male: 462, female: 448 },
  { band: "40–44", male: 440, female: 428 },
  { band: "45–49", male: 415, female: 406 },
  { band: "50–54", male: 392, female: 388 },
  { band: "55–59", male: 368, female: 366 },
  { band: "60–64", male: 338, female: 342 },
  { band: "65–69", male: 296, female: 306 },
  { band: "70–74", male: 238, female: 256 },
  { band: "75–79", male: 172, female: 198 },
  { band: "80–84", male: 108, female: 138 },
  { band: "85+", male: 62, female: 106 },
];

export const AGE_SHARES = [
  { group: "Children, 0–14", share: 18.3, people: 2278000 },
  { group: "Working age, 15–64", share: 66.7, people: 8322000 },
  { group: "Older people, 65+", share: 15.1, people: 1880000 },
];

// Shares of GDP, 2026. Values in billion crowns add to 486.2.
export const SECTORS = [
  { name: "Services", share: 71.2, value: 346.2, jobsShare: 74.6 },
  { name: "Manufacturing", share: 14.8, value: 71.9, jobsShare: 13.9 },
  { name: "Construction", share: 5.6, value: 27.2, jobsShare: 6.2 },
  { name: "Agriculture, forestry and fishing", share: 3.1, value: 15.1, jobsShare: 3.4 },
  { name: "Mining and energy", share: 2.9, value: 14.1, jobsShare: 1.9 },
  { name: "Other", share: 2.4, value: 11.7, jobsShare: 0.0 },
];

// Trade in goods, 2026, billion crowns. Exports minus imports is +8.7.
export const TRADE = {
  exports: 168.4,
  imports: 159.7,
  balance: 8.7,
  exportGoods: [
    { name: "Machinery and transport equipment", share: 34.2 },
    { name: "Manufactured goods", share: 21.3 },
    { name: "Food and live animals", share: 18.6 },
    { name: "Chemicals", share: 12.4 },
    { name: "Fuels and energy", share: 6.8 },
    { name: "Other goods", share: 6.7 },
  ],
  partners: [
    { name: "Nordmark", share: 18.2 },
    { name: "Belvaria", share: 14.7 },
    { name: "Kestrel Union", share: 12.9 },
    { name: "Ostara", share: 9.4 },
    { name: "Rest of the world", share: 44.8 },
  ],
};

// Eight regions. Populations (thousands) sum to 12,480 and GDP
// (billion crowns) sums to 486.2, matching the national headlines.
// GDP per person is worked out from those two columns, never typed in.
export const REGIONS = [
  {
    slug: "meridian-capital",
    name: "Meridian Capital",
    short: "Meridian",
    population: 2140000,
    gdp: 118.4,
    unemployment: 3.1,
    lifeExpectancy: 82.6,
    areaKm2: 1240,
    town: "Meridian City",
    industry: "Finance, government and professional services",
    note: "The capital region holds the parliament, the central bank and the country's busiest port of ideas: one in six Auralian jobs in finance sits here.",
  },
  {
    slug: "highfield",
    name: "Highfield",
    short: "Highfield",
    population: 1860000,
    gdp: 84.6,
    unemployment: 3.8,
    lifeExpectancy: 81.9,
    areaKm2: 8940,
    town: "Aldergate",
    industry: "Advanced manufacturing and engineering",
    note: "Auralia's workshop: precision instruments, medical devices and the wind-turbine works at Aldergate employ a fifth of the region.",
  },
  {
    slug: "eastvale",
    name: "Eastvale",
    short: "Eastvale",
    population: 1720000,
    gdp: 71.9,
    unemployment: 4.2,
    lifeExpectancy: 81.5,
    areaKm2: 12300,
    town: "Dunmere",
    industry: "Food processing and logistics",
    note: "The breadbasket and the crossroads: grain from the Vale feeds the national mills, and Dunmere's rail yard moves a third of all freight.",
  },
  {
    slug: "northgate",
    name: "Northgate",
    short: "Northgate",
    population: 1540000,
    gdp: 58.3,
    unemployment: 4.6,
    lifeExpectancy: 80.8,
    areaKm2: 21400,
    town: "Kestrelford",
    industry: "Timber, paper and renewable energy",
    note: "Half of Auralia's forests stand in Northgate, and its rivers and ridges generate more hydro and wind power than any other region.",
  },
  {
    slug: "southport",
    name: "Southport",
    short: "Southport",
    population: 1480000,
    gdp: 55.1,
    unemployment: 5.0,
    lifeExpectancy: 81.2,
    areaKm2: 6780,
    town: "Southport",
    industry: "Shipping, fishing and tourism",
    note: "The deep-water harbour handles most of Auralia's seaborne trade, and the summer coast draws a million visitors a year.",
  },
  {
    slug: "westmoor",
    name: "Westmoor",
    short: "Westmoor",
    population: 1320000,
    gdp: 42.7,
    unemployment: 5.4,
    lifeExpectancy: 80.4,
    areaKm2: 18900,
    town: "Brackenham",
    industry: "Farming and food production",
    note: "Open moor and dairy country: Westmoor produces two-fifths of Auralia's milk and most of its wool, and its villages are the oldest in the land.",
  },
  {
    slug: "lakeshire",
    name: "Lakeshire",
    short: "Lakeshire",
    population: 1240000,
    gdp: 33.8,
    unemployment: 5.9,
    lifeExpectancy: 80.9,
    areaKm2: 15600,
    town: "Wendmere",
    industry: "Tourism and small manufacturing",
    note: "Lakes, fells and market towns: the region's visitor economy is the largest single employer, and its slate quarries still work.",
  },
  {
    slug: "far-isles",
    name: "Far Isles",
    short: "Far Isles",
    population: 1180000,
    gdp: 21.4,
    unemployment: 6.8,
    lifeExpectancy: 79.6,
    areaKm2: 4120,
    town: "Port Selkie",
    industry: "Fishing, ferries and offshore energy",
    note: "Forty inhabited islands, reached by ferry and causeway. Fishing and the new offshore wind farms anchor an economy far from the mainland.",
  },
];

export const HEALTH = {
  lifeExpectancy: 81.4,
  infantMortality: 3.2,
  hospitalBeds: 4.6,
  doctors: 3.8,
  healthSpending: 9.4,
  smoking: 14.2,
  obesity: 21.7,
};

export const EDUCATION = {
  literacy: 99.2,
  tertiary: 42.6,
  spending: 5.1,
  schoolingYears: 12.9,
  primaryEnrolment: 99.8,
  secondaryEnrolment: 97.4,
};

export const ENVIRONMENT = {
  forestCover: 38.4,
  renewableElectricity: 46.8,
  co2PerPerson: 5.9,
  recycling: 54.3,
  protectedLand: 17.2,
  goodAirDays: 81.0,
};

// Every headline indicator, for the Find a figure page. Value is the
// number to display, unit its label, year the reference year, topic the
// filter group, source where the figure comes from.
export const INDICATORS = [
  { name: "Total population", value: "12.48 million", topic: "Population", year: 2026, source: "Population estimates" },
  { name: "Population growth", value: "0.6% a year", topic: "Population", year: 2026, source: "Population estimates" },
  { name: "Median age", value: "39.8 years", topic: "Population", year: 2026, source: "Population estimates" },
  { name: "Births", value: "138,400", topic: "Population", year: 2026, source: "Vital statistics" },
  { name: "Deaths", value: "104,200", topic: "Population", year: 2026, source: "Vital statistics" },
  { name: "Net migration", value: "+45,800", topic: "Population", year: 2026, source: "Migration statistics" },
  { name: "Fertility rate", value: "1.72 children per woman", topic: "Population", year: 2026, source: "Vital statistics" },
  { name: "Share of children aged 0–14", value: "18.3%", topic: "Population", year: 2026, source: "Population estimates" },
  { name: "Share of people aged 65 and over", value: "15.1%", topic: "Population", year: 2026, source: "Population estimates" },
  { name: "Old-age dependency ratio", value: "50.0 per 100 working-age people", topic: "Population", year: 2026, source: "Population estimates" },
  { name: "Gross domestic product (GDP)", value: "AC 486.2 billion", topic: "Economy", year: 2026, source: "National accounts" },
  { name: "GDP per person", value: "AC 38,957", topic: "Economy", year: 2026, source: "National accounts" },
  { name: "Real GDP growth", value: "2.4%", topic: "Economy", year: 2026, source: "National accounts" },
  { name: "Consumer price inflation", value: "2.1%", topic: "Economy", year: 2026, source: "Consumer prices" },
  { name: "Unemployment rate", value: "4.6%", topic: "Economy", year: 2026, source: "Labour force survey" },
  { name: "Exports of goods", value: "AC 168.4 billion", topic: "Economy", year: 2026, source: "Trade in goods" },
  { name: "Imports of goods", value: "AC 159.7 billion", topic: "Economy", year: 2026, source: "Trade in goods" },
  { name: "Trade balance in goods", value: "+AC 8.7 billion", topic: "Economy", year: 2026, source: "Trade in goods" },
  { name: "Services share of GDP", value: "71.2%", topic: "Economy", year: 2026, source: "National accounts" },
  { name: "Median household income", value: "AC 61,400 a year", topic: "Economy", year: 2026, source: "Income and living conditions" },
  { name: "Poverty rate", value: "11.8%", topic: "Economy", year: 2026, source: "Income and living conditions" },
  { name: "Life expectancy at birth", value: "81.4 years", topic: "Health", year: 2026, source: "Vital statistics" },
  { name: "Infant mortality", value: "3.2 per 1,000 live births", topic: "Health", year: 2026, source: "Vital statistics" },
  { name: "Hospital beds", value: "4.6 per 1,000 people", topic: "Health", year: 2025, source: "Health resources" },
  { name: "Doctors", value: "3.8 per 1,000 people", topic: "Health", year: 2025, source: "Health resources" },
  { name: "Health spending", value: "9.4% of GDP", topic: "Health", year: 2025, source: "Health accounts" },
  { name: "Adult literacy", value: "99.2%", topic: "Education", year: 2025, source: "Education statistics" },
  { name: "Tertiary education, age 25–34", value: "42.6%", topic: "Education", year: 2026, source: "Education statistics" },
  { name: "Education spending", value: "5.1% of GDP", topic: "Education", year: 2025, source: "Education finance" },
  { name: "Average years of schooling", value: "12.9 years", topic: "Education", year: 2025, source: "Education statistics" },
  { name: "Forest cover", value: "38.4% of land", topic: "Environment", year: 2025, source: "Land use survey" },
  { name: "Renewable share of electricity", value: "46.8%", topic: "Environment", year: 2026, source: "Energy statistics" },
  { name: "Carbon dioxide per person", value: "5.9 tonnes", topic: "Environment", year: 2025, source: "Emissions inventory" },
  { name: "Household recycling rate", value: "54.3%", topic: "Environment", year: 2025, source: "Waste statistics" },
  { name: "Protected land", value: "17.2% of land", topic: "Environment", year: 2026, source: "Land use survey" },
];

export const INDICATOR_TOPICS = ["Population", "Economy", "Health", "Education", "Environment"];

export const RELEASES = [
  { date: "26 November 2026", title: "Population estimates, mid-2026", note: "National and regional population, age and sex." },
  { date: "14 November 2026", title: "GDP, third quarter 2026", note: "Output, expenditure and income, with revisions to Q2." },
  { date: "7 November 2026", title: "Labour market, October 2026", note: "Employment, unemployment and vacancies by region." },
  { date: "31 October 2026", title: "Consumer prices, October 2026", note: "Inflation by division, with the annual rate at 2.1%." },
  { date: "17 October 2026", title: "Regional GDP, 2025 (revised)", note: "Revised regional output after the annual supply-use balancing." },
  { date: "3 October 2026", title: "Trade in goods, September 2026", note: "Exports and imports by commodity and partner country." },
  { date: "19 September 2026", title: "Health and wellbeing, 2025", note: "Life expectancy, hospital capacity and healthy life years." },
  { date: "5 September 2026", title: "Education outcomes, school year 2025/26", note: "Attainment, enrolment and spending per pupil." },
];

// GDP per person for a region, from its own two columns.
export function regionGdpPerPerson(region) {
  return Math.round((region.gdp * 1e9) / region.population);
}

// Population density, people per square kilometre.
export function regionDensity(region) {
  return Math.round(region.population / region.areaKm2);
}

// GDP per person for a year of the national series.
export function gdpPerPersonAt(index) {
  return Math.round((GDP_SERIES[index] * 1e9) / (POPULATION_SERIES[index] * 1e6));
}

export function regionBySlug(slug) {
  return REGIONS.find((r) => r.slug === slug);
}
