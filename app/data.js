// The Auralia dataset: every figure on the site comes from here, so the pages
// always agree with each other. Auralia is a fictional country and these are
// illustrative figures, compiled to be internally consistent: the eight
// regions sum to the national population, their GDP adds up to national GDP,
// and the 2025 population change equals births minus deaths plus net migration.
// Sources are the (fictional) Auralia Statistical Yearbook 2025, National
// Accounts, Labour Force Survey and Census 2021.

export const COUNTRY = {
  name: 'Auralia',
  capital: 'Port Meridian',
  areaKm2: 81030,
  currency: 'aural (A₳)',
  population2025: 8420000,
  year: 2025,
};

export const KEY = [
  { label: 'Population', value: '8.42m', note: 'mid-2025 estimate', page: '#/population' },
  { label: 'GDP', value: '$312.6bn', note: '2025, current prices', page: '#/economy' },
  { label: 'GDP per person', value: '$37,120', note: '2025', page: '#/economy' },
  { label: 'Life expectancy', value: '81.4 years', note: '2025, at birth', page: '#/health' },
  { label: 'Unemployment', value: '4.1%', note: 'Oct 2025, seasonally adjusted', page: '#/economy' },
  { label: 'Consumer prices', value: '+2.3%', note: 'year to Oct 2025', page: '#/economy' },
];

// Annual series, 2015-2025. Population in millions, GDP in $bn, the rest in %.
export const SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  population: [7.91, 7.96, 8.02, 8.08, 8.14, 8.18, 8.23, 8.29, 8.34, 8.38, 8.42],
  gdp: [238.4, 244.9, 252.3, 261.0, 269.8, 258.2, 274.5, 289.7, 298.4, 305.1, 312.6],
  unemployment: [5.8, 5.5, 5.2, 4.9, 4.6, 6.4, 5.7, 4.8, 4.4, 4.2, 4.1],
  inflation: [1.8, 1.6, 2.1, 2.4, 1.9, 0.8, 2.9, 4.6, 3.4, 2.7, 2.3],
  lifeExpectancy: [79.8, 80.0, 80.3, 80.5, 80.8, 80.6, 80.9, 81.1, 81.2, 81.3, 81.4],
};

// Age structure, 2025, thousands of people. Men total 4,105k, women 4,315k,
// together 8,420k — the national population.
export const AGE_GROUPS = [
  '0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39',
  '40–44', '45–49', '50–54', '55–59', '60–64', '65–69', '70–74', '75–79',
  '80–84', '85+',
];
export const AGE_MEN = [
  197, 210, 224, 238, 250, 260, 268, 274, 278, 280, 276, 264, 248, 242, 208, 172, 128, 88,
];
export const AGE_WOMEN = [
  195, 208, 222, 236, 248, 258, 268, 276, 282, 286, 289, 282, 268, 252, 230, 205, 168, 142,
];

export const VITAL = [
  { label: 'Live births', value: '92,300', detail: '11.0 per 1,000 people' },
  { label: 'Deaths', value: '71,200', detail: '8.5 per 1,000 people' },
  { label: 'Net migration', value: '+18,900', detail: 'arrivals minus departures' },
  { label: 'Natural change', value: '+21,100', detail: 'births minus deaths' },
  { label: 'Total fertility rate', value: '1.62', detail: 'children per woman' },
  { label: 'Median age', value: '41.6 years', detail: '2025' },
];

// The eight regions. Populations in thousands sum to 8,420k; GDP per person
// is set so population x GDP per person sums to the national $312.6bn.
export const REGIONS = [
  { slug: 'meridian-capital', name: 'Meridian Capital', town: 'Port Meridian', pop: 2140, area: 1840, gdppc: 50800, unemp: 3.2, life: 83.0, medianAge: 39.8, note: 'Capital region: government, finance and the port.' },
  { slug: 'northgate', name: 'Northgate', town: 'Northgate City', pop: 1320, area: 12480, gdppc: 33800, unemp: 4.4, life: 80.9, medianAge: 42.1, note: 'Manufacturing belt along the northern rail line.' },
  { slug: 'eastvale', name: 'Eastvale', town: 'Eastvale', pop: 1180, area: 9620, gdppc: 35700, unemp: 3.7, life: 81.8, medianAge: 40.6, note: 'Farming valleys and the food-processing towns.' },
  { slug: 'southmoor', name: 'Southmoor', town: 'Southmoor', pop: 960, area: 15300, gdppc: 28800, unemp: 5.0, life: 80.1, medianAge: 43.5, note: 'Moorland and former mining towns, now wind farms.' },
  { slug: 'westhaven', name: 'Westhaven', town: 'Westhaven', pop: 880, area: 7410, gdppc: 37000, unemp: 3.8, life: 81.5, medianAge: 41.0, note: 'Fishing ports, shipyards and coastal tourism.' },
  { slug: 'highfield', name: 'Highfield', town: 'Highfield', pop: 740, area: 18900, gdppc: 26500, unemp: 5.5, life: 79.6, medianAge: 44.8, note: 'High plateau: forestry, hill farms, few large towns.' },
  { slug: 'lakeshire', name: 'Lakeshire', town: 'Lakeshire', pop: 690, area: 11200, gdppc: 30500, unemp: 4.6, life: 80.7, medianAge: 42.9, note: 'Lake country: paper mills, summer visitors, orchards.' },
  { slug: 'far-isles', name: 'Far Isles', town: 'Islesport', pop: 510, area: 4280, gdppc: 31900, unemp: 4.1, life: 81.2, medianAge: 41.7, note: 'Island chain: ferries, fish farming and wind power.' },
];

export const SECTORS = [
  { name: 'Services', gdpShare: 68.4, empShare: 74.1 },
  { name: 'Industry', gdpShare: 21.8, empShare: 18.3 },
  { name: 'Agriculture, forestry & fishing', gdpShare: 4.6, empShare: 3.2 },
  { name: 'Construction', gdpShare: 5.2, empShare: 4.4 },
];

export const TRADE = {
  exports: 96.4,
  imports: 88.1,
  partners: [
    { name: 'Nordmark', share: 18.2 },
    { name: 'Virelia', share: 12.6 },
    { name: 'Ostara', share: 9.8 },
    { name: 'Talamar', share: 8.4 },
    { name: 'All other partners', share: 51.0 },
  ],
  goods: [
    { name: 'Machinery & transport equipment', share: 24 },
    { name: 'Food & drink', share: 18 },
    { name: 'Chemicals & pharmaceuticals', share: 15 },
    { name: 'Electronics', share: 12 },
    { name: 'Timber & paper', share: 9 },
    { name: 'Other goods', share: 22 },
  ],
};

export const HEALTH = {
  lifeMale: 79.2,
  lifeFemale: 83.7,
  spendingPctGdp: 9.8,
  bedsPer1000: 4.2,
  physiciansPer1000: 3.8,
  nursesPer1000: 9.1,
  causes: [
    { name: 'Circulatory diseases', share: 31 },
    { name: 'Cancer', share: 27 },
    { name: 'Respiratory diseases', share: 11 },
    { name: 'Accidents & injuries', share: 5 },
    { name: 'All other causes', share: 26 },
  ],
};

export const EDUCATION = {
  literacy: 99.1,
  primaryEnrolment: 99.4,
  secondaryEnrolment: 96.8,
  tertiaryEnrolment: 58.3,
  tertiaryAttainment: 46.2,
  spendingPctGdp: 5.4,
  pupilsPerTeacher: 14.6,
  yearsSchooling: 12.9,
  attainment: [
    { name: 'Below upper secondary', share: 18 },
    { name: 'Upper secondary', share: 36 },
    { name: 'Tertiary (degree or higher)', share: 46 },
  ],
};

export const ENVIRONMENT = {
  co2PerCapita: 4.1,
  co2TotalMt: 34.5,
  renewablesPct: 58,
  forestPct: 41,
  protectedPct: 18,
  recyclingPct: 52,
  pm25: 9.8,
  energyMix: [
    { name: 'Hydro', share: 31, renewable: true },
    { name: 'Natural gas', share: 27, renewable: false },
    { name: 'Wind', share: 18, renewable: true },
    { name: 'Solar', share: 9, renewable: true },
    { name: 'Coal', share: 8, renewable: false },
    { name: 'Other', share: 7, renewable: false },
  ],
};

// The searchable indicator index: every headline figure in one table.
export const INDICATORS = [
  { name: 'Population', value: '8.42 million', year: 2025, unit: 'people', cat: 'Population', source: 'Population estimates' },
  { name: 'Population density', value: '103.9 per km²', year: 2025, unit: 'people/km²', cat: 'Population', source: 'Population estimates' },
  { name: 'Median age', value: '41.6 years', year: 2025, unit: 'years', cat: 'Population', source: 'Census 2021, updated' },
  { name: 'Total fertility rate', value: '1.62', year: 2025, unit: 'children per woman', cat: 'Population', source: 'Vital statistics' },
  { name: 'Live births', value: '92,300', year: 2025, unit: 'births', cat: 'Population', source: 'Vital statistics' },
  { name: 'Deaths', value: '71,200', year: 2025, unit: 'deaths', cat: 'Population', source: 'Vital statistics' },
  { name: 'Net migration', value: '+18,900', year: 2025, unit: 'people', cat: 'Population', source: 'Migration statistics' },
  { name: 'GDP', value: '$312.6 billion', year: 2025, unit: 'US dollars', cat: 'Economy', source: 'National Accounts' },
  { name: 'GDP per person', value: '$37,120', year: 2025, unit: 'US dollars', cat: 'Economy', source: 'National Accounts' },
  { name: 'GDP growth', value: '2.5%', year: 2025, unit: 'annual change', cat: 'Economy', source: 'National Accounts' },
  { name: 'Services share of GDP', value: '68.4%', year: 2025, unit: '% of GDP', cat: 'Economy', source: 'National Accounts' },
  { name: 'Government debt', value: '54.2% of GDP', year: 2025, unit: '% of GDP', cat: 'Economy', source: 'Public finances' },
  { name: 'Unemployment rate', value: '4.1%', year: 'Oct 2025', unit: '% of labour force', cat: 'Labour', source: 'Labour Force Survey' },
  { name: 'Employment rate (15–64)', value: '76.8%', year: 'Oct 2025', unit: '% of age group', cat: 'Labour', source: 'Labour Force Survey' },
  { name: 'Youth unemployment (15–24)', value: '9.3%', year: 'Oct 2025', unit: '% of labour force', cat: 'Labour', source: 'Labour Force Survey' },
  { name: 'Average monthly wage', value: '$3,940', year: 'Q3 2025', unit: 'US dollars', cat: 'Labour', source: 'Earnings survey' },
  { name: 'Consumer price inflation', value: '2.3%', year: 'Oct 2025', unit: 'annual change', cat: 'Prices', source: 'Consumer Price Index' },
  { name: 'Exports of goods', value: '$96.4 billion', year: 2025, unit: 'US dollars', cat: 'Trade', source: 'Trade in goods' },
  { name: 'Imports of goods', value: '$88.1 billion', year: 2025, unit: 'US dollars', cat: 'Trade', source: 'Trade in goods' },
  { name: 'Trade balance', value: '+$8.3 billion', year: 2025, unit: 'US dollars', cat: 'Trade', source: 'Trade in goods' },
  { name: 'Life expectancy at birth', value: '81.4 years', year: 2025, unit: 'years', cat: 'Health', source: 'Life tables' },
  { name: 'Life expectancy, men', value: '79.2 years', year: 2025, unit: 'years', cat: 'Health', source: 'Life tables' },
  { name: 'Life expectancy, women', value: '83.7 years', year: 2025, unit: 'years', cat: 'Health', source: 'Life tables' },
  { name: 'Health spending', value: '9.8% of GDP', year: 2025, unit: '% of GDP', cat: 'Health', source: 'Health accounts' },
  { name: 'Hospital beds', value: '4.2 per 1,000', year: 2025, unit: 'beds per 1,000', cat: 'Health', source: 'Health resources' },
  { name: 'Adult literacy', value: '99.1%', year: 2025, unit: '% of adults', cat: 'Education', source: 'Education statistics' },
  { name: 'Tertiary attainment (25–64)', value: '46.2%', year: 2025, unit: '% of age group', cat: 'Education', source: 'Education statistics' },
  { name: 'Education spending', value: '5.4% of GDP', year: 2025, unit: '% of GDP', cat: 'Education', source: 'Education statistics' },
  { name: 'CO₂ emissions per person', value: '4.1 tonnes', year: 2025, unit: 'tonnes CO₂', cat: 'Environment', source: 'Emissions inventory' },
  { name: 'Renewable electricity', value: '58%', year: 2025, unit: '% of generation', cat: 'Environment', source: 'Energy statistics' },
  { name: 'Forest cover', value: '41% of land', year: 2025, unit: '% of land area', cat: 'Environment', source: 'Land use survey' },
  { name: 'Household recycling rate', value: '52%', year: 2025, unit: '% of waste', cat: 'Environment', source: 'Waste statistics' },
];

export const RELEASES = [
  { date: '2026-12-18', title: 'Education attainment, 2025', status: 'Upcoming' },
  { date: '2026-12-11', title: 'Trade in goods, November 2026', status: 'Upcoming' },
  { date: '2026-12-04', title: 'Population estimates, mid-2026', status: 'Upcoming' },
  { date: '2026-11-20', title: 'Labour Force Survey, October 2026', status: 'Published' },
  { date: '2026-11-14', title: 'Consumer Price Index, October 2026', status: 'Published' },
  { date: '2026-11-07', title: 'National Accounts, Q3 2026', status: 'Published' },
  { date: '2026-10-30', title: 'Regional GDP, 2025', status: 'Published' },
  { date: '2026-10-23', title: 'Education statistics, 2024–25', status: 'Published' },
];
