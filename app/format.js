// Small number formatters shared by every page, so a figure is written the
// same way wherever it appears.

export function thousands(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function dollars(n) {
  return '$' + thousands(n);
}

export function oneDecimal(n) {
  return (Math.round(n * 10) / 10).toFixed(1);
}

export function pct(n) {
  return oneDecimal(n) + '%';
}

// Escape text that goes into an HTML string.
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
