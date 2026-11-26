// Hand-rolled SVG charts: line, bars, donut and population pyramid. No
// library is used, so the whole site stays a few small files and nothing is
// fetched. Every chart returns an SVG string with a <title> and labelled
// values, and scales to the width of its card.

import { esc } from './format.js';

const PALETTE = ['#0e6b6b', '#e8a13d', '#3a7ca5', '#d95f4b', '#5b8c5a', '#7a5ea3', '#b07d4f', '#4f9d8f'];

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
}

function axisLabels(max, ticks = 4) {
  const out = [];
  for (let i = 0; i <= ticks; i++) out.push((max * i) / ticks);
  return out;
}

// A line chart with labelled axes and a dot on every point.
export function lineChart({ title, years, values, unit = '', color = '#0e6b6b', height = 240, ymin = 0 }) {
  const W = 640;
  const H = height;
  const padL = 52;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const max = niceMax(Math.max(...values) * 1.05);
  const min = ymin === 'auto' ? Math.min(...values) * 0.95 : ymin;
  const fmtTick = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
  const x = (i) => padL + ((W - padL - padR) * i) / (years.length - 1);
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / (max - min);
  const grid = [0, 1, 2, 3, 4]
    .map((i) => {
      const v = min + ((max - min) * i) / 4;
      const gy = y(v);
      return `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" class="grid"/><text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${fmtTick(v)}${unit}</text>`;
    })
    .join('');
  const labels = years
    .map((yr, i) => (i % 2 === 0 ? `<text x="${x(i)}" y="${H - 8}" class="axis" text-anchor="middle">${yr}</text>` : ''))
    .join('');
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values
    .map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${color}"><title>${years[i]}: ${v}${unit}</title></circle>`)
    .join('');
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" class="chart">
    <title>${esc(title)}</title>${grid}
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
    ${dots}${labels}
    <text x="${W - padR}" y="${y(last) - 10}" class="chart-value" text-anchor="end">${last}${unit}</text>
  </svg>`;
}

// Two series on one chart, for comparing trends such as inflation and
// unemployment side by side.
export function dualLineChart({ title, years, a, b, aLabel, bLabel, height = 240 }) {
  const W = 640;
  const H = height;
  const padL = 44;
  const padR = 14;
  const padT = 30;
  const padB = 30;
  const max = niceMax(Math.max(...a, ...b) * 1.08);
  const x = (i) => padL + ((W - padL - padR) * i) / (years.length - 1);
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / max;
  const grid = axisLabels(max, 4)
    .map((v) => {
      const gy = y(v);
      return `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" class="grid"/><text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${v}%</text>`;
    })
    .join('');
  const labels = years
    .map((yr, i) => (i % 2 === 0 ? `<text x="${x(i)}" y="${H - 8}" class="axis" text-anchor="middle">${yr}</text>` : ''))
    .join('');
  const line = (vals, color) =>
    `<polyline points="${vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" class="chart">
    <title>${esc(title)}</title>
    <text x="${padL}" y="14" class="legend"><tspan fill="#0e6b6b">—</tspan> ${esc(aLabel)}</text>
    <text x="${padL + 190}" y="14" class="legend"><tspan fill="#d95f4b">—</tspan> ${esc(bLabel)}</text>
    ${grid}${line(a, '#0e6b6b')}${line(b, '#d95f4b')}${labels}
  </svg>`;
}

// Vertical bars, one per item, each labelled with its value.
export function barChart({ title, items, unit = '', height = 240, color = '#0e6b6b' }) {
  const W = 640;
  const H = height;
  const padL = 52;
  const padR = 10;
  const padT = 14;
  const padB = 34;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.08);
  const slot = (W - padL - padR) / items.length;
  const bw = Math.min(46, slot * 0.62);
  const grid = axisLabels(max, 4)
    .map((v) => {
      const gy = padT + ((H - padT - padB) * (max - v)) / max;
      return `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" class="grid"/><text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${v}${unit}</text>`;
    })
    .join('');
  const bars = items
    .map((d, i) => {
      const h = ((H - padT - padB) * d.value) / max;
      const bx = padL + slot * i + (slot - bw) / 2;
      const by = H - padB - h;
      const c = d.color || color;
      return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${c}" rx="2"><title>${esc(d.label)}: ${d.value}${unit}</title></rect>
      <text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 5).toFixed(1)}" class="chart-value" text-anchor="middle">${d.value}${unit}</text>
      <text x="${(bx + bw / 2).toFixed(1)}" y="${H - 18}" class="axis" text-anchor="middle">${esc(d.short || d.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" class="chart">
    <title>${esc(title)}</title>${grid}${bars}
  </svg>`;
}

// A donut with a legend beside it: each slice is labelled with its share.
export function donutChart({ title, items }) {
  const W = 300;
  const H = 240;
  const cx = 105;
  const cy = 120;
  const r = 78;
  const inner = 48;
  const total = items.reduce((s, d) => s + d.value, 0);
  let angle = -Math.PI / 2;
  const slices = items
    .map((d, i) => {
      const frac = d.value / total;
      const a0 = angle;
      const a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const xi1 = cx + inner * Math.cos(a1);
      const yi1 = cy + inner * Math.sin(a1);
      const xi0 = cx + inner * Math.cos(a0);
      const yi0 = cy + inner * Math.sin(a0);
      const color = PALETTE[i % PALETTE.length];
      return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${color}"><title>${esc(d.label)}: ${d.value}%</title></path>`;
    })
    .join('');
  const legend = items
    .map((d, i) => {
      const ly = 44 + i * 34;
      return `<rect x="205" y="${ly - 11}" width="12" height="12" fill="${PALETTE[i % PALETTE.length]}"/><text x="224" y="${ly}" class="legend">${esc(d.label)}</text><text x="224" y="${ly + 13}" class="axis">${d.value}%</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" class="chart">
    <title>${esc(title)}</title>${slices}
    <text x="${cx}" y="${cy - 2}" class="donut-centre" text-anchor="middle">100%</text>
    <text x="${cx}" y="${cy + 16}" class="axis" text-anchor="middle">of GDP</text>
    ${legend}
  </svg>`;
}

// Population pyramid: men to the left, women to the right, one row per age
// group, with the group's total shown on hover.
export function pyramidChart({ title, groups, men, women }) {
  const W = 640;
  const rowH = 15;
  const H = groups.length * rowH + 46;
  const mid = W / 2;
  const max = Math.max(...men, ...women) * 1.05;
  const scale = (v) => (v / max) * (mid - 62);
  const rows = groups
    .map((g, i) => {
      const y = 24 + i * rowH;
      const mw = scale(men[i]);
      const ww = scale(women[i]);
      return `<rect x="${(mid - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="11" fill="#3a7ca5"><title>Men ${g}: ${men[i]},000</title></rect>
      <rect x="${mid}" y="${y}" width="${ww.toFixed(1)}" height="11" fill="#d95f4b"><title>Women ${g}: ${women[i]},000</title></rect>
      <text x="${mid}" y="${y + 9}" class="pyramid-label" text-anchor="middle">${g}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" class="chart">
    <title>${esc(title)}</title>
    <text x="${mid - 120}" y="14" class="legend" text-anchor="middle">Men</text>
    <text x="${mid + 120}" y="14" class="legend" text-anchor="middle">Women</text>
    ${rows}
    <text x="${mid - 120}" y="${H - 8}" class="axis" text-anchor="middle">thousands</text>
    <text x="${mid + 120}" y="${H - 8}" class="axis" text-anchor="middle">thousands</text>
  </svg>`;
}
