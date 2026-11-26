// Shared page pieces: headings, stat cards and the source line every page
// carries, so each figure can be traced to its release.

import { esc } from './format.js';

export function pageHead(title, intro) {
  return `<h1>${esc(title)}</h1>${intro ? `<p class="lede">${intro}</p>` : ''}`;
}

export function statCard(label, value, note, link) {
  const inner = `<span class="stat-label">${esc(label)}</span><span class="stat-value">${esc(value)}</span>${note ? `<span class="stat-note">${esc(note)}</span>` : ''}`;
  return link
    ? `<a class="stat-card" href="${link}">${inner}</a>`
    : `<div class="stat-card">${inner}</div>`;
}

export function sourceNote(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

export function section(title, body, extra = '') {
  return `<section class="card ${extra}"><h2>${esc(title)}</h2>${body}</section>`;
}
