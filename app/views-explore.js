// The finder and the reference pages: every headline indicator in one
// searchable table, the release calendar, and how the figures are made.

import { INDICATORS, INDICATOR_TOPICS, RELEASES } from "./data.js";
import { esc } from "./format.js";

export const INDICATOR_COUNT = INDICATORS.length;

export function filterIndicators(query, topic) {
  const q = query.trim().toLowerCase();
  return INDICATORS.filter((ind) => {
    const inTopic = topic === "All topics" || ind.topic === topic;
    const inQuery = q === "" || ind.name.toLowerCase().includes(q) || ind.source.toLowerCase().includes(q);
    return inTopic && inQuery;
  });
}

export function indicatorRows(list) {
  return list
    .map(
      (ind) => `<tr><td>${esc(ind.name)}</td><td class="num"><strong>${esc(ind.value)}</strong></td><td>${esc(ind.topic)}</td><td class="num">${ind.year}</td><td class="hide-phone">${esc(ind.source)}</td></tr>`,
    )
    .join("");
}

export function renderIndicators() {
  const options = ["All topics", ...INDICATOR_TOPICS]
    .map((t) => `<option value="${t}">${t === "All topics" ? "All topics" : t}</option>`)
    .join("");
  return `
<h1>Find a figure</h1>
<p class="lede">Every headline indicator in one place — ${INDICATOR_COUNT} figures, each
with its value, topic, reference year and source. Type to search, or filter by topic.</p>

<div class="filters">
<div><label for="indicator-q">Search figures</label>
<input type="search" id="indicator-q" placeholder="Try “unemployment” or “forest”" autocomplete="off"></div>
<div><label for="indicator-cat">Topic</label>
<select id="indicator-cat">${options}</select></div>
</div>

<p id="indicator-count" aria-live="polite">Showing ${INDICATOR_COUNT} of ${INDICATOR_COUNT} indicators</p>

<div class="table-wrap"><table>
<thead><tr><th>Indicator</th><th class="num">Value</th><th>Topic</th><th class="num">Year</th><th class="hide-phone">Source</th></tr></thead>
<tbody id="indicator-rows">${indicatorRows(INDICATORS)}</tbody>
</table></div>

<p class="small">Values are the latest published figure for each indicator. For the full
release behind a figure, see <a href="#/releases">Latest releases</a>; for how figures
are made and revised, see <a href="#/methodology">About &amp; methods</a>.</p>
`;
}

function releaseItems() {
  return RELEASES.map(
    (r) => `<li><time>${esc(r.date)}</time> — <span class="title">${esc(r.title)}</span><br><span class="small">${esc(r.note)}</span></li>`,
  ).join("");
}

export function renderReleases() {
  return `
<h1>Latest releases</h1>
<p class="lede">What the National Statistics Office has published, newest first.
Releases appear here at 09:30 on the day shown, with the figures behind them
on the relevant topic pages the same morning.</p>
<ul class="releases">${releaseItems()}</ul>
<p class="note"><strong>Coming up.</strong> Consumer prices for November on 5 December 2026;
labour market for November on 12 December; GDP for the fourth quarter on
30 January 2027. Dates are announced a month ahead and never move without a
notice on this page.</p>
`;
}

export function renderMethodology() {
  return `
<h1>About &amp; methods</h1>
<p class="lede">Auralia Statistics is published by the National Statistics Office of
Auralia. This page says where the figures come from, how they are revised, and
how to quote them.</p>

<h2>Where the figures come from</h2>
<dl class="methods">
<dt>Population estimates</dt>
<dd>Built from the 2021 census, births and deaths registrations, and border
records of arrivals and departures. Mid-year estimates are published each
November; the 2026 estimate puts the population at 12.48 million.</dd>
<dt>National accounts</dt>
<dd>GDP is compiled from business surveys, tax records and government accounts,
following the System of National Accounts. The 2026 figure of AC 486.2 billion
is the first estimate and will be revised as survey returns arrive.</dd>
<dt>Labour force survey</dt>
<dd>A monthly survey of 24,000 households. Unemployment of 4.6% means 4.6 in
every 100 people in the labour force are without work and available to start.</dd>
<dt>Consumer prices</dt>
<dd>Prices for a basket of 620 goods and services, collected in shops and online
across all eight regions each month. Inflation of 2.1% is the annual change in
that basket.</dd>
<dt>Trade in goods</dt>
<dd>Customs declarations for goods crossing the border, plus estimates for
small traders below the reporting threshold.</dd>
<dt>Health, education and environment</dt>
<dd>Administrative records — hospital and school returns, the emissions
inventory and the land use survey — compiled once a year.</dd>
</dl>

<h2>Revision policy</h2>
<p>Figures are revised when better data arrives, and every revision is shown:
the release note says what changed and why. Population estimates are revised
once a year; GDP is revised quarterly for two years after its first estimate;
prices and trade are revised monthly. A figure marked “provisional” has not yet
had its first revision.</p>

<h2>How to quote these figures</h2>
<p>Give the figure, the reference year and the source — for example,
“the population of Auralia was 12.48 million in mid-2026 (Population
estimates, National Statistics Office of Auralia)”. Figures are free to reuse
with that acknowledgement.</p>

<h2>A note on this site</h2>
<p>Auralia is a fictional country, and every figure on this site is illustrative:
invented to be internally consistent, so that regional figures add up to
national totals and per-person figures follow from their parts. The site itself
is plain static files — no network requests, no build step — and it works the
same on a desktop and on a phone.</p>
`;
}
