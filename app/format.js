// Small formatting helpers, so every page writes numbers the same way:
// thousands separated, crowns prefixed, percentages with one decimal.

export function thousands(n) {
  return Math.round(n).toLocaleString("en-GB");
}

export function millions(n) {
  return (n / 1e6).toFixed(2) + " million";
}

export function crowns(n) {
  return "AC " + thousands(n);
}

export function crownsBillion(n) {
  return "AC " + n.toFixed(1) + " billion";
}

export function percent(n, decimals = 1) {
  return n.toFixed(decimals) + "%";
}

export function signed(n, decimals = 1) {
  return (n >= 0 ? "+" : "") + n.toFixed(decimals);
}

// Escape text that came from the dataset before it goes into HTML.
export function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
