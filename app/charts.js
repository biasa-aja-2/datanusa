// DataNusa chart helpers — small dependency-free SVG charts drawn from data.
// Every chart is an inline SVG with a <title> and labelled axes, so it renders
// with no network and stays readable when the page is printed.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#17322e';
const GRID = '#e3ddd0';
const TEAL = '#0f5b4d';
const RED = '#c8102e';
const GOLD = '#d9a441';
const SLATE = '#5d6b66';

function el(tag, attrs = {}, text = null) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (text !== null) n.textContent = text;
  return n;
}

function fmt(n, decimals = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += s) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

// Line chart with area fill, dots, value labels and a hover readout.
export function lineChart({ years, series, colors, height = 260, yLabel = '', decimals = 1, title = '' }) {
  const W = 720, H = height, PL = 56, PR = 18, PT = 14, PB = 30;
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all), max = Math.max(...all);
  const pad = (max - min) * 0.12 || 1;
  min -= pad; max += pad;
  const x = (i) => PL + (i * (W - PL - PR)) / (years.length - 1);
  const y = (v) => PT + ((max - v) * (H - PT - PB)) / (max - min);
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': title || 'Grafik garis' });
  svg.appendChild(el('title', {}, title));
  for (const t of niceTicks(min, max)) {
    const yy = y(t);
    svg.appendChild(el('line', { x1: PL, y1: yy, x2: W - PR, y2: yy, stroke: GRID, 'stroke-width': 1 }));
    const lab = el('text', { x: PL - 8, y: yy + 4, 'text-anchor': 'end', class: 'axis-label' }, fmt(t, decimals));
    svg.appendChild(lab);
  }
  svg.appendChild(el('line', { x1: PL, y1: H - PB, x2: W - PR, y2: H - PB, stroke: '#c9c2b2', 'stroke-width': 1 }));
  years.forEach((yr, i) => {
    svg.appendChild(el('text', { x: x(i), y: H - 10, 'text-anchor': 'middle', class: 'axis-label' }, String(yr)));
  });
  if (yLabel) {
    const t = el('text', { x: 14, y: PT + 4, class: 'axis-label' }, yLabel);
    svg.appendChild(t);
  }
  series.forEach((s, si) => {
    const color = colors[si % colors.length];
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const area = el('polygon', {
      points: `${PL},${y(min)} ${pts} ${x(years.length - 1)},${y(min)}`,
      fill: color, 'fill-opacity': 0.07, stroke: 'none',
    });
    svg.appendChild(area);
    svg.appendChild(el('polyline', { points: pts, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    s.values.forEach((v, i) => {
      const dot = el('circle', { cx: x(i), cy: y(v), r: 4, fill: '#fff', stroke: color, 'stroke-width': 2.5 });
      dot.appendChild(el('title', {}, `${s.name} ${years[i]}: ${fmt(v, decimals)}`));
      svg.appendChild(dot);
      svg.appendChild(el('text', { x: x(i), y: y(v) - 10, 'text-anchor': 'middle', class: 'value-label' }, fmt(v, decimals)));
    });
  });
  return svg;
}

// Vertical bar chart with value labels on every bar.
export function barChart({ years, values, color = TEAL, height = 260, decimals = 1, title = '', suffix = '' }) {
  const W = 720, H = height, PL = 56, PR = 18, PT = 26, PB = 30;
  const min = Math.min(0, ...values), max = Math.max(...values);
  const pad = (max - min) * 0.08 || 1;
  const lo = min - pad, hi = max + pad;
  const slot = (W - PL - PR) / years.length;
  const bw = Math.min(54, slot * 0.58);
  const y = (v) => PT + ((hi - v) * (H - PT - PB)) / (hi - lo);
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': title || 'Grafik batang' });
  svg.appendChild(el('title', {}, title));
  for (const t of niceTicks(lo, hi)) {
    const yy = y(t);
    svg.appendChild(el('line', { x1: PL, y1: yy, x2: W - PR, y2: yy, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: PL - 8, y: yy + 4, 'text-anchor': 'end', class: 'axis-label' }, fmt(t, decimals)));
  }
  svg.appendChild(el('line', { x1: PL, y1: y(0), x2: W - PR, y2: y(0), stroke: '#c9c2b2', 'stroke-width': 1 }));
  years.forEach((yr, i) => {
    const v = values[i];
    const bx = PL + slot * i + (slot - bw) / 2;
    const by = y(Math.max(0, v));
    const bh = Math.abs(y(v) - y(0));
    const bar = el('rect', { x: bx, y: by, width: bw, height: Math.max(bh, 1.5), rx: 3, fill: v < 0 ? RED : color });
    bar.appendChild(el('title', {}, `${yr}: ${fmt(v, decimals)}${suffix}`));
    svg.appendChild(bar);
    svg.appendChild(el('text', { x: bx + bw / 2, y: (v < 0 ? y(v) + 16 : by - 7), 'text-anchor': 'middle', class: 'value-label' }, fmt(v, decimals)));
    svg.appendChild(el('text', { x: bx + bw / 2, y: H - 10, 'text-anchor': 'middle', class: 'axis-label' }, String(yr)));
  });
  return svg;
}

// Horizontal bars for ranked categories (provinces, sectors).
export function hbarChart({ rows, valueFmt, heightPer = 34, title = '' }) {
  const W = 720, PL = 190, PR = 64, PT = 8, PB = 8;
  const H = PT + PB + rows.length * heightPer;
  const max = Math.max(...rows.map((r) => r.value));
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': title || 'Grafik batang horizontal' });
  svg.appendChild(el('title', {}, title));
  rows.forEach((r, i) => {
    const cy = PT + i * heightPer + heightPer / 2;
    const bw = ((W - PL - PR) * r.value) / max;
    svg.appendChild(el('text', { x: PL - 10, y: cy + 4, 'text-anchor': 'end', class: 'hbar-label' }, r.name));
    svg.appendChild(el('rect', { x: PL, y: cy - 9, width: Math.max(bw, 2), height: 18, rx: 4, fill: r.color || TEAL }));
    svg.appendChild(el('text', { x: PL + Math.max(bw, 2) + 8, y: cy + 4, class: 'value-label' }, valueFmt(r.value)));
  });
  return svg;
}

// Donut chart with a centre label.
export function donutChart({ parts, size = 220, title = '' }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, hole = r * 0.62;
  const total = parts.reduce((a, p) => a + p.value, 0);
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': title || 'Grafik donat', class: 'donut' });
  svg.appendChild(el('title', {}, title));
  let a0 = -Math.PI / 2;
  for (const p of parts) {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + hole * Math.cos(a1), yi1 = cy + hole * Math.sin(a1);
    const xi0 = cx + hole * Math.cos(a0), yi0 = cy + hole * Math.sin(a0);
    const d = `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} L ${xi1} ${yi1} A ${hole} ${hole} 0 ${large} 0 ${xi0} ${yi0} Z`;
    const slice = el('path', { d, fill: p.color });
    slice.appendChild(el('title', {}, `${p.name}: ${fmt(p.value, 1)}%`));
    svg.appendChild(slice);
    a0 = a1;
  }
  svg.appendChild(el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', class: 'donut-centre' }, parts[0].centre || ''));
  svg.appendChild(el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', class: 'donut-sub' }, parts[0].centreSub || ''));
  return svg;
}

export const CHART_COLORS = { teal: TEAL, red: RED, gold: GOLD, slate: SLATE, ink: INK };
