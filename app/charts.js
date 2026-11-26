// Hand-rolled SVG charts. No library, no canvas: each function returns an
// SVG string with real axis labels, so the figures are readable even
// without JavaScript running the page's other code.

const PALETTE = ["#0f766e", "#b45309", "#1d4ed8", "#7c3aed", "#0e7490", "#a16207", "#be185d", "#15803d"];

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" style="height:auto" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// A line chart with labelled axes, gridlines and a dot on every point.
export function lineChart({ years, values, unit, label, color = "#0f766e", decimals = 1, height = 260 }) {
  const width = 640;
  const padL = 58;
  const padR = 14;
  const padT = 16;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.15;
  const hi = max + (max - min) * 0.15;
  const x = (i) => padL + (i / (values.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * innerH;
  const ticks = 4;
  // Round the gridline values to a tidy step (350, 400, 450 … rather than
  // 373, 417, 462 …), so the axis reads at a glance.
  const rawStep = (hi - lo) / ticks;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const step = Math.max(1, Math.round(rawStep / magnitude)) * magnitude;
  const firstTick = Math.ceil(lo / step) * step;
  const tickValues = [];
  for (let v = firstTick; v <= hi + step * 0.001; v += step) tickValues.push(v);
  let out = svgOpen(width, height, label);
  for (const v of tickValues) {
    const yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="#e2ddd2" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#5b564a">${v.toFixed(decimals)}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  values.forEach((v, i) => {
    out += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
  });
  years.forEach((year, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      out += `<text x="${x(i)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="#5b564a">${year}</text>`;
    }
  });
  const last = values[values.length - 1];
  out += `<text x="${x(values.length - 1) - 4}" y="${y(last) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${last.toFixed(decimals)} ${unit}</text>`;
  out += "</svg>";
  return out;
}

// Horizontal bars, one row per item, value labels at the end of each bar.
export function barChart({ items, label, unit = "", decimals = 1, color = "#0f766e", height = null }) {
  const rowH = 30;
  const width = 640;
  const h = height ?? items.length * rowH + 46;
  const padL = 190;
  const padR = 74;
  const max = Math.max(...items.map((i) => i.value));
  const scale = (v) => (v / max) * (width - padL - padR);
  let out = svgOpen(width, h, label);
  items.forEach((item, i) => {
    const y = 14 + i * rowH;
    const barColor = item.color ?? color;
    out += `<text x="${padL - 10}" y="${y + 14}" text-anchor="end" font-size="12" fill="#2b2620">${item.name}</text>`;
    out += `<rect x="${padL}" y="${y}" width="${Math.max(scale(item.value), 2)}" height="18" rx="3" fill="${barColor}"/>`;
    out += `<text x="${padL + scale(item.value) + 8}" y="${y + 14}" font-size="12" font-weight="700" fill="#2b2620">${item.value.toFixed(decimals)}${unit}</text>`;
  });
  out += "</svg>";
  return out;
}

// Vertical columns, for a short series such as births against deaths.
export function columnChart({ items, label, unit = "", decimals = 0, height = 240 }) {
  const width = 640;
  const padB = 30;
  const padT = 24;
  const innerH = height - padT - padB;
  const max = Math.max(...items.map((i) => i.value));
  const slot = width / items.length;
  const barW = Math.min(64, slot * 0.55);
  let out = svgOpen(width, height, label);
  items.forEach((item, i) => {
    const h = (item.value / max) * innerH;
    const x = slot * i + (slot - barW) / 2;
    const y = padT + innerH - h;
    out += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${item.color ?? PALETTE[i % PALETTE.length]}"/>`;
    out += `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#2b2620">${item.value.toFixed(decimals)}${unit}</text>`;
    out += `<text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#5b564a">${item.name}</text>`;
  });
  out += "</svg>";
  return out;
}

// A donut: slices as stroke-dasharray arcs on a circle, with a legend.
export function donutChart({ items, label, centerTop, centerBottom }) {
  const size = 260;
  const r = 96;
  const circ = 2 * Math.PI * r;
  const total = items.reduce((s, i) => s + i.value, 0);
  let offset = 0;
  let out = svgOpen(size, size, label);
  out += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#eee9dd" stroke-width="34"/>`;
  items.forEach((item, i) => {
    const frac = item.value / total;
    const dash = frac * circ;
    out += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${item.color ?? PALETTE[i % PALETTE.length]}" stroke-width="34" stroke-dasharray="${dash.toFixed(1)} ${(circ - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`;
    offset += dash;
  });
  out += `<text x="${size / 2}" y="${size / 2 - 4}" text-anchor="middle" font-size="17" font-weight="700" fill="#14263d">${centerTop}</text>`;
  out += `<text x="${size / 2}" y="${size / 2 + 18}" text-anchor="middle" font-size="11" fill="#5b564a">${centerBottom}</text>`;
  out += "</svg>";
  let legend = `<ul class="legend">`;
  items.forEach((item, i) => {
    const color = item.color ?? PALETTE[i % PALETTE.length];
    legend += `<li><span class="swatch" style="background:${color}"></span>${item.name} — <strong>${item.value.toFixed(1)}%</strong></li>`;
  });
  legend += "</ul>";
  return `<div class="donut-wrap">${out}${legend}</div>`;
}

// An age pyramid: male bars to the left, female to the right, youngest
// at the bottom, with the band label in the middle.
export function pyramidChart({ bands, label }) {
  const width = 640;
  const rowH = 21;
  const height = bands.length * rowH + 44;
  const mid = width / 2;
  const max = Math.max(...bands.map((b) => Math.max(b.male, b.female)));
  const scale = (v) => (v / max) * (mid - 70);
  let out = svgOpen(width, height, label);
  out += `<text x="${mid - 60}" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">Men</text>`;
  out += `<text x="${mid + 60}" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Women</text>`;
  bands.forEach((b, i) => {
    const y = 26 + i * rowH;
    const mw = scale(b.male);
    const fw = scale(b.female);
    out += `<rect x="${mid - 62 - mw}" y="${y}" width="${mw}" height="15" rx="2" fill="#0f766e"/>`;
    out += `<rect x="${mid + 62}" y="${y}" width="${fw}" height="15" rx="2" fill="#b45309"/>`;
    out += `<text x="${mid}" y="${y + 12}" text-anchor="middle" font-size="10.5" fill="#5b564a">${b.band}</text>`;
    if (i % 4 === 0) {
      out += `<text x="${mid - 66 - mw - 4}" y="${y + 12}" text-anchor="end" font-size="10" fill="#5b564a">${b.male}k</text>`;
      out += `<text x="${mid + 66 + fw + 4}" y="${y + 12}" font-size="10" fill="#5b564a">${b.female}k</text>`;
    }
  });
  out += `<text x="${mid}" y="${height - 6}" text-anchor="middle" font-size="11" fill="#5b564a">Thousands of people, 2026 — youngest at the bottom</text>`;
  out += "</svg>";
  return out;
}
