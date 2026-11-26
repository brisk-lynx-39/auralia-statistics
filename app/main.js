// The router: one hash route per page, so every page has an address that can
// be linked to, bookmarked and reached from the navigation. After a page
// renders, its own bind step (if it has one) wires up its controls.
//
//   #/                     home
//   #/population           population
//   #/economy              economy
//   #/regions              sortable region table
//   #/region/<slug>        one region
//   #/compare              compare two regions
//   #/health               health
//   #/education            education
//   #/environment          environment
//   #/indicators           searchable indicator index
//   #/releases             release calendar
//   #/methodology          about & methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { home, releases } from './views-home.js';
import { population } from './views-population.js';
import { economy } from './views-economy.js';
import { regions, regionDetail, compare, bindCompare } from './views-regions.js';
import { health, education, environment } from './views-society.js';
import { indicators, bindIndicators, methodology } from './views-explore.js';

const app = document.getElementById('app');

const TITLES = {
  home: 'Auralia Statistics — Statistics for Auralia',
  population: 'Population | Auralia Statistics',
  economy: 'Economy | Auralia Statistics',
  regions: 'Regions | Auralia Statistics',
  compare: 'Compare regions | Auralia Statistics',
  health: 'Health | Auralia Statistics',
  education: 'Education | Auralia Statistics',
  environment: 'Environment | Auralia Statistics',
  indicators: 'Find a figure | Auralia Statistics',
  releases: 'Releases | Auralia Statistics',
  methodology: 'About & methods | Auralia Statistics',
};

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  return { path: path || '', params: new URLSearchParams(query || '') };
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  const parts = path.split('/').filter(Boolean);
  let html = '';
  let title = TITLES.home;
  let bind = null;

  if (parts.length === 0) {
    html = home();
  } else if (parts[0] === 'population') {
    html = population();
    title = TITLES.population;
  } else if (parts[0] === 'economy') {
    html = economy();
    title = TITLES.economy;
  } else if (parts[0] === 'regions') {
    html = regions(params);
    title = TITLES.regions;
  } else if (parts[0] === 'region' && parts[1]) {
    html = regionDetail(decodeURIComponent(parts[1]));
    title = `${html.match(/<h1>([^<]+)<\/h1>/)?.[1] || 'Region'} | Auralia Statistics`;
  } else if (parts[0] === 'compare') {
    html = compare(params);
    title = TITLES.compare;
    bind = bindCompare;
  } else if (parts[0] === 'health') {
    html = health();
    title = TITLES.health;
  } else if (parts[0] === 'education') {
    html = education();
    title = TITLES.education;
  } else if (parts[0] === 'environment') {
    html = environment();
    title = TITLES.environment;
  } else if (parts[0] === 'indicators') {
    html = indicators(params);
    title = TITLES.indicators;
    bind = bindIndicators;
  } else if (parts[0] === 'releases') {
    html = releases();
    title = TITLES.releases;
  } else if (parts[0] === 'methodology') {
    html = methodology();
    title = TITLES.methodology;
  } else {
    html = `<h1>Page not found</h1><p>That address does not exist on this site. <a href="#/">Back to the home page →</a></p>`;
    title = 'Not found | Auralia Statistics';
  }

  document.title = title;
  app.innerHTML = html;
  // Wide tables scroll sideways inside their card instead of widening the
  // page on a phone.
  app.querySelectorAll('table.data-table').forEach((t) => {
    if (!t.parentElement.classList.contains('table-scroll')) {
      const wrap = document.createElement('div');
      wrap.className = 'table-scroll';
      t.replaceWith(wrap);
      wrap.appendChild(t);
    }
  });
  if (bind) bind();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href === '#/' + parts[0] || (parts.length === 0 && href === '#/'));
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
