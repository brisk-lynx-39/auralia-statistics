// The hash router: one route per page, rendered into #app. After each
// render it wires the page's controls — the sortable regions table, the
// compare form and the figure finder — and marks the page ready for
// screenshots (window.__shotReady).

import { renderHome } from "./views-home.js";
import { renderPopulation } from "./views-population.js";
import { renderEconomy } from "./views-economy.js";
import { renderRegions, renderRegion, renderCompare, renderNotFound, setRegionSort } from "./views-regions.js";
import { renderSociety, renderHealth, renderEducation, renderEnvironment } from "./views-society.js";
import { renderIndicators, renderReleases, renderMethodology, filterIndicators, indicatorRows, INDICATOR_COUNT } from "./views-explore.js";

const TITLES = {
  "": "Auralia Statistics — National Statistics Office of Auralia",
  population: "Population — Auralia Statistics",
  economy: "Economy — Auralia Statistics",
  regions: "Regions — Auralia Statistics",
  compare: "Compare regions — Auralia Statistics",
  society: "Society — Auralia Statistics",
  health: "Health — Auralia Statistics",
  education: "Education — Auralia Statistics",
  environment: "Environment — Auralia Statistics",
  indicators: "Find a figure — Auralia Statistics",
  releases: "Latest releases — Auralia Statistics",
  methodology: "About & methods — Auralia Statistics",
};

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter((p) => p !== "");
  return parts;
}

function renderRoute() {
  const parts = parseHash();
  const app = document.getElementById("app");
  let html;
  let titleKey = parts[0] ?? "";

  if (parts.length === 0) {
    html = renderHome();
  } else if (parts[0] === "population") {
    html = renderPopulation();
  } else if (parts[0] === "economy") {
    html = renderEconomy();
  } else if (parts[0] === "regions") {
    html = renderRegions();
  } else if (parts[0] === "region" && parts[1]) {
    html = renderRegion(parts[1]);
    titleKey = "regions";
  } else if (parts[0] === "compare") {
    html = renderCompare(parts[1], parts[2]);
  } else if (parts[0] === "society") {
    html = renderSociety();
  } else if (parts[0] === "health") {
    html = renderHealth();
  } else if (parts[0] === "education") {
    html = renderEducation();
  } else if (parts[0] === "environment") {
    html = renderEnvironment();
  } else if (parts[0] === "indicators") {
    html = renderIndicators();
  } else if (parts[0] === "releases") {
    html = renderReleases();
  } else if (parts[0] === "methodology") {
    html = renderMethodology();
  } else {
    html = renderNotFound(parts.join("/"));
    titleKey = "";
  }

  app.innerHTML = html;
  document.title = TITLES[titleKey] ?? TITLES[""];
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === (parts[0] ?? "") || (a.dataset.nav === "" && parts.length === 0));
  });
  wireControls(app);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls(app) {
  // Sortable regions table: a heading click re-sorts and re-renders.
  app.querySelectorAll("[data-sort]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      setRegionSort(link.dataset.sort);
      renderRoute();
    });
  });

  // Compare form: submit moves to the comparison URL for the two regions.
  const form = app.querySelector("#compare-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const a = document.getElementById("compare-a").value;
      const b = document.getElementById("compare-b").value;
      location.hash = `#/compare/${a}/${b}`;
    });
  }

  // Figure finder: live search and topic filter.
  const query = app.querySelector("#indicator-q");
  const category = app.querySelector("#indicator-cat");
  if (query && category) {
    const update = () => {
      const list = filterIndicators(query.value, category.value);
      document.getElementById("indicator-rows").innerHTML = indicatorRows(list);
      document.getElementById("indicator-count").textContent =
        `Showing ${list.length} of ${INDICATOR_COUNT} indicators`;
    };
    query.addEventListener("input", update);
    category.addEventListener("change", update);
  }
}

export function startRouter() {
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}
