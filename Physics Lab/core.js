/* core.js — shared helpers: random numbers, question builders, cartoon kit */
window.CH = [];
window.SECTIONS = [
  { id: 'mech', name: 'Mechanics', blurb: 'Motion, forces, energy, momentum, circles, gravity and oscillations.', col: '#ff5a4e' },
  { id: 'matter', name: 'Matter & thermal physics', blurb: 'Density, pressure, materials, heat and ideal gases.', col: '#ffb020' },
  { id: 'waves', name: 'Waves', blurb: 'Describing waves, superposition and stationary waves.', col: '#2bb3ff' },
  { id: 'elec', name: 'Electricity', blurb: 'Current, Kirchhoff, resistance, circuits and capacitors.', col: '#ffd84d' },
  { id: 'fields', name: 'Fields & electromagnetism', blurb: 'Electric and magnetic fields, induction and a.c.', col: '#b48cff' },
  { id: 'modern', name: 'Atoms, quanta & nuclei', blurb: 'Atomic structure, particles, quantum and nuclear physics.', col: '#3ee0a8' },
  { id: 'apps', name: 'Medical physics & astronomy', blurb: 'X-rays, ultrasound, PET, stars and the expanding Universe.', col: '#ff7ac8' },
  { id: 'prac', name: 'Practical skills', blurb: 'Uncertainties, graphs, planning and evaluation.', col: '#9ad1ff' }
];

/* ---------- numbers ---------- */
function R(a, b, step) { step = step || 1; const n = Math.round((b - a) / step); return +(a + step * Math.floor(Math.random() * (n + 1))).toFixed(6); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sf(x, n) {
  n = n || 3;
  if (!isFinite(x)) return String(x);
  if (x === 0) return '0';
  const ax = Math.abs(x);
  if (ax >= 1e5 || ax < 1e-3) {
    const e = Math.floor(Math.log10(ax));
    let m = +(x / Math.pow(10, e)).toPrecision(n);
    let ee = e;
    if (Math.abs(m) >= 10) { m = +(m / 10).toPrecision(n); ee++; }
    return m + ' × 10' + sup(ee);
  }
  return String(+x.toPrecision(n));
}
function sup(e) { const m = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }; return String(e).split('').map(c => m[c]).join(''); }
const K = { g: 9.81, e: 1.60e-19, me: 9.11e-31, h: 6.63e-34, c: 3.00e8, G: 6.67e-11, k0: 8.99e9, e0: 8.85e-12, NA: 6.02e23, kB: 1.38e-23, Rg: 8.31, u: 1.66e-27 };

/* Numeric question: builds 4 choices from the answer + typical mistakes */
function Q(text, ans, unit, how, wrongs) {
  const fmt = v => sf(v) + (unit ? ' ' + unit : '');
  const right = fmt(ans);
  const pool = (wrongs || []).concat([ans * 10, ans / 10, ans * 2, ans / 2, ans * 1.5, ans / 1.5, ans * 100, ans / 100, -ans]);
  const seen = new Set([right]); const ws = [];
  for (const w of pool) { if (!isFinite(w) || w === 0) continue; const f = fmt(w); if (!seen.has(f)) { seen.add(f); ws.push(f); } if (ws.length === 3) break; }
  return { q: text, right, wrong: ws, why: how };
}
/* Concept question */
function M(q, right, wrong, why) { return { q, right, wrong, why }; }

/* ---------- cartoon kit (SVG, 320×200 panels) ---------- */
const INK = '#1b1640';
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function wrap(text, n) { const words = String(text).split(' '); const lines = []; let cur = ''; for (const w of words) { if ((cur + ' ' + w).trim().length > n) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; } if (cur.trim()) lines.push(cur.trim()); return lines; }
const C = {
  /* Quarky: the site's blob mascot. mood: happy | shock | cool | sad | think | evil */
  guy(x, y, o) {
    o = o || {}; const c = o.c || '#ff5a4e', s = o.s || 1, mood = o.mood || 'happy';
    let eyes = `<circle cx="-7" cy="-4" r="3.2" fill="${INK}"/><circle cx="7" cy="-4" r="3.2" fill="${INK}"/>`;
    if (mood === 'shock') eyes = `<circle cx="-7" cy="-5" r="5" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="7" cy="-5" r="5" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="-7" cy="-5" r="2" fill="${INK}"/><circle cx="7" cy="-5" r="2" fill="${INK}"/>`;
    if (mood === 'cool') eyes = `<rect x="-14" y="-9" width="11" height="7" rx="2" fill="${INK}"/><rect x="3" y="-9" width="11" height="7" rx="2" fill="${INK}"/><line x1="-3" y1="-6" x2="3" y2="-6" stroke="${INK}" stroke-width="2"/>`;
    if (mood === 'evil') eyes = `<path d="M-12 -9 L-3 -5" stroke="${INK}" stroke-width="2.5"/><path d="M12 -9 L3 -5" stroke="${INK}" stroke-width="2.5"/><circle cx="-7" cy="-2" r="2.6" fill="${INK}"/><circle cx="7" cy="-2" r="2.6" fill="${INK}"/>`;
    const mouths = { happy: 'M-7 5 Q0 12 7 5', shock: 'M-4 7 Q0 2 4 7 Q0 13 -4 7', cool: 'M-6 6 Q2 10 7 4', sad: 'M-7 9 Q0 3 7 9', think: 'M-5 7 L6 6', evil: 'M-8 5 Q0 13 8 5' };
    const extra = mood === 'think' ? `<text x="14" y="-18" font-size="14" fill="${INK}" font-weight="700">?</text>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})"><line x1="-8" y1="16" x2="-10" y2="26" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><line x1="8" y1="16" x2="10" y2="26" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M-20 4 C-20 -18 20 -18 20 4 C20 20 -20 20 -20 4Z" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${eyes}<path d="${mouths[mood] || mouths.happy}" fill="${mood === 'shock' ? INK : 'none'}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>${extra}</g>`;
  },
  say(x, y, text, o) {
    o = o || {}; const n = o.n || 18; const lines = wrap(text, n); const w = Math.min(300, Math.max(...lines.map(l => l.length)) * 7.3 + 18), h = lines.length * 15 + 12;
    const tx = o.tail === 'r' ? w - 20 : 20;
    return `<g transform="translate(${x} ${y})"><path d="M8 0 H${w - 8} Q${w} 0 ${w} 8 V${h - 8} Q${w} ${h} ${w - 8} ${h} H${tx + 8} L${tx - 2} ${h + 12} L${tx} ${h} H8 Q0 ${h} 0 ${h - 8} V8 Q0 0 8 0Z" fill="#fff" stroke="${INK}" stroke-width="2"/>${lines.map((l, i) => `<text x="9" y="${18 + i * 15}" font-size="12.5" font-family="Space Grotesk,system-ui" fill="${INK}" font-weight="600">${esc(l)}</text>`).join('')}</g>`;
  },
  txt(x, y, t, o) { o = o || {}; return `<text x="${x}" y="${y}" font-size="${o.size || 13}" font-weight="${o.w || 700}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}" font-family="Space Grotesk,system-ui">${esc(t)}</text>`; },
  arrow(x1, y1, x2, y2, o) {
    o = o || {}; const c = o.c || INK, w = o.w || 3; const a = Math.atan2(y2 - y1, x2 - x1), L = 10;
    const p = (ang) => `${x2 - L * Math.cos(a - ang)},${y2 - L * Math.sin(a - ang)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>${o.label ? C.txt((x1 + x2) / 2 + (o.dx || 0), (y1 + y2) / 2 + (o.dy || -8), o.label, { c, size: 12 }) : ''}`;
  },
  ground(y, c) { return `<line x1="0" y1="${y}" x2="320" y2="${y}" stroke="${c || INK}" stroke-width="2.5"/>`; },
  box(x, y, w, h, c, label) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c || '#ffd84d'}" stroke="${INK}" stroke-width="2.2"/>${label ? C.txt(x + w / 2, y + h / 2 + 5, label, { size: 12 }) : ''}`; },
  ball(x, y, r, c) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || '#2bb3ff'}" stroke="${INK}" stroke-width="2.2"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 4}" fill="#fff" opacity=".6"/>`; },
  wave(x, y, w, amp, n, c, sw) { let d = `M${x} ${y}`; const steps = 60; for (let i = 1; i <= steps; i++) { const t = i / steps; d += ` L${x + t * w} ${y - amp * Math.sin(t * n * 2 * Math.PI)}`; } return `<path d="${d}" fill="none" stroke="${c || '#2bb3ff'}" stroke-width="${sw || 3}" stroke-linecap="round"/>`; },
  spring(x1, y, x2, coils, c) { const n = coils || 8; let d = `M${x1} ${y}`; for (let i = 1; i <= n * 2; i++) d += ` L${x1 + (x2 - x1) * i / (n * 2)} ${y + (i % 2 ? -9 : 9)}`; d += ` L${x2} ${y}`; return `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="2.5"/>`; },
  car(x, y, c) { return `<g transform="translate(${x} ${y})"><path d="M-36 0 V-14 Q-34 -18 -26 -18 L-16 -30 H14 L26 -18 H34 Q38 -18 38 -12 V0Z" fill="${c || '#ff5a4e'}" stroke="${INK}" stroke-width="2.2"/><rect x="-12" y="-27" width="11" height="9" fill="#cfefff" stroke="${INK}" stroke-width="1.5"/><rect x="2" y="-27" width="11" height="9" fill="#cfefff" stroke="${INK}" stroke-width="1.5"/><circle cx="-20" cy="2" r="8" fill="${INK}"/><circle cx="22" cy="2" r="8" fill="${INK}"/><circle cx="-20" cy="2" r="3" fill="#ddd"/><circle cx="22" cy="2" r="3" fill="#ddd"/></g>`; },
  bolt(x, y, s, c) { s = s || 1; return `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -16 L-8 2 H0 L-4 16 L10 -4 H2Z" fill="${c || '#ffd84d'}" stroke="${INK}" stroke-width="1.8"/>`; },
  star(x, y, r, c) { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${c || '#ffd84d'}" stroke="${INK}" stroke-width="1.8"/>`; },
  planet(x, y, r, c) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || '#2bb3ff'}" stroke="${INK}" stroke-width="2.2"/><path d="M${x - r * 0.6} ${y - r * 0.2} q${r * 0.3} -${r * 0.3} ${r * 0.6} 0" stroke="${INK}" stroke-width="1.5" fill="none" opacity=".5"/>`; },
  orbit(x, y, rx, ry) { return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="5 5"/>`; },
  battery(x, y) { return `<line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + 14}" stroke="${INK}" stroke-width="3"/><line x1="${x + 8}" y1="${y - 7}" x2="${x + 8}" y2="${y + 7}" stroke="${INK}" stroke-width="6"/>`; },
  resistor(x, y, w) { return `<rect x="${x}" y="${y - 8}" width="${w || 40}" height="16" fill="#fff" stroke="${INK}" stroke-width="2.2"/>`; },
  bulb(x, y, on) { return `${on ? `<circle cx="${x}" cy="${y}" r="22" fill="#ffd84d" opacity=".45"/>` : ''}<circle cx="${x}" cy="${y}" r="13" fill="${on ? '#fff3a8' : '#fff'}" stroke="${INK}" stroke-width="2.2"/><line x1="${x - 9}" y1="${y - 9}" x2="${x + 9}" y2="${y + 9}" stroke="${INK}" stroke-width="2"/><line x1="${x + 9}" y1="${y - 9}" x2="${x - 9}" y2="${y + 9}" stroke="${INK}" stroke-width="2"/>`; },
  magnet(x, y) { return `<rect x="${x}" y="${y}" width="34" height="24" fill="#ff5a4e" stroke="${INK}" stroke-width="2"/><rect x="${x + 34}" y="${y}" width="34" height="24" fill="#2bb3ff" stroke="${INK}" stroke-width="2"/>${C.txt(x + 17, y + 17, 'N', { c: '#fff' })}${C.txt(x + 51, y + 17, 'S', { c: '#fff' })}`; },
  atom(x, y, s) { s = s || 1; return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="34" ry="12" fill="none" stroke="${INK}" stroke-width="1.8"/><ellipse rx="34" ry="12" fill="none" stroke="${INK}" stroke-width="1.8" transform="rotate(60)"/><ellipse rx="34" ry="12" fill="none" stroke="${INK}" stroke-width="1.8" transform="rotate(-60)"/><circle r="7" fill="#ff5a4e" stroke="${INK}" stroke-width="1.8"/><circle cx="34" r="4" fill="#2bb3ff" stroke="${INK}" stroke-width="1.5"/></g>`; },
  line(x1, y1, x2, y2, o) { o = o || {}; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || INK}" stroke-width="${o.w || 2.5}" stroke-linecap="round" ${o.dash ? 'stroke-dasharray="6 5"' : ''}/>`; },
  path(d, o) { o = o || {}; return `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.c || INK}" stroke-width="${o.w || 2.5}" stroke-linecap="round" stroke-linejoin="round"/>`; },
  sweat(x, y) { return `<path d="M${x} ${y} q4 6 0 9 q-4 -3 0 -9Z" fill="#9ad1ff" stroke="${INK}" stroke-width="1.2"/>`; },
  lines(x, y, n, c) { let s = ''; for (let i = 0; i < (n || 3); i++) s += C.line(x - 10 - i * 4, y + i * 8, x - 28 - i * 4, y + i * 8, { c: c || INK, w: 2 }); return s; }
};
/* a panel = {s: svg inner string, cap: caption} */
function P(s, cap) { return { s, cap }; }

/* YouTube search link helper (always works, always on-topic) */
function YT(label, query, who) { return { label, url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query), who: who || 'YouTube search' }; }
/* standard set of 4 tutorial searches for a topic, plus optional extras */
function ytSet(topic, extra) {
  return [
    YT('Full A Level lessons', 'Physics Online ' + topic + ' A level', 'Physics Online · made for A Level'),
    YT('Worked exam questions', topic + ' 9702 past paper worked solution', 'Cambridge 9702 past papers'),
    YT('Step-by-step basics', 'Khan Academy ' + topic, 'Khan Academy'),
    YT('Animated explanation', topic + ' physics explained animation', 'Short animated explainers')
  ].concat(extra || []);
}
