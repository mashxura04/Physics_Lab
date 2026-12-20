/* labs.js — one interactive "Mystery lab" per chapter.
   Each lab: q (the mystery), hyp ([text, isRight]), ins (sliders: [id, label, min, max, step, start, unit]),
   calc(v) -> readouts [[label, text], ...] (first one is recorded), draw(v) -> SVG (320×200),
   why (the reveal), same ([title, text] × 2: same physics, different form). */
window.LAB = {};
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const f2 = x => sf(x, 3);
function wlColor(nm) { // visible wavelength to colour (approx.)
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else { r = 1; }
  if (nm < 380 || nm > 750) return '#9a8fb5';
  return `rgb(${Math.round(255 * clamp(r, 0, 1))},${Math.round(255 * clamp(g, 0, 1))},${Math.round(255 * clamp(b, 0, 1))})`;
}
function tempColor(T) { // star colour from temperature (rough)
  const stops = [[3000, [255, 120, 60]], [4500, [255, 180, 110]], [6000, [255, 244, 220]], [8000, [220, 230, 255]], [12000, [170, 200, 255]], [30000, [140, 170, 255]]];
  let i = 0; while (i < stops.length - 2 && T > stops[i + 1][0]) i++;
  const [t0, c0] = stops[i], [t1, c1] = stops[i + 1]; const k = clamp((T - t0) / (t1 - t0), 0, 1);
  return `rgb(${c0.map((c, j) => Math.round(c + (c1[j] - c) * k)).join(',')})`;
}
const SKY = '<rect width="320" height="200" fill="#fffbea"/>';

LAB['1'] = {
  q: 'Quarky swims straight across a 40 m river but lands way downstream. Will swimming faster fix it?',
  hyp: [['Swimming faster means less drift downstream', 1], ['The drift is the same however fast he swims', 0], ['A faster river would mean less drift', 0]],
  ins: [['vs', 'Swimming speed', 0.5, 4, 0.1, 1.5, 'm s⁻¹'], ['vr', 'River speed', 0, 3, 0.1, 1.2, 'm s⁻¹']],
  calc: v => { const t = 40 / v.vs, d = v.vr * t; return [['Drift downstream', f2(d) + ' m'], ['Time to cross', f2(t) + ' s'], ['Real speed over ground', f2(Math.hypot(v.vs, v.vr)) + ' m s⁻¹']]; },
  draw: v => { const t = 40 / v.vs, d = v.vr * t, x2 = clamp(60 + d * 2.2, 60, 310); return `${SKY}<rect x="0" y="40" width="320" height="120" fill="#9ad1ff"/>${[0, 1, 2].map(i => C.arrow(20 + i * 100, 100, 60 + i * 100, 100, { c: '#2b6fd6', w: 2 })).join('')}${C.line(60, 160, x2, 40, { c: '#ff5a4e', w: 3, dash: 1 })}${C.guy(60, 168, { c: '#ff5a4e', s: 0.55 })}${C.guy(x2, 26, { c: '#ff5a4e', s: 0.55, mood: d > 60 ? 'shock' : 'happy' })}${C.txt(160, 192, 'drift ' + f2(d) + ' m', { size: 13 })}`; },
  why: 'The two velocities are independent. Time to cross depends only on his swimming speed (t = width ÷ v<sub>swim</sub>). During that time the river carries him sideways: drift = v<sub>river</sub> × t. Swim faster → less time in the water → less drift. A faster river means more drift.',
  same: [['Planes in a crosswind', 'A plane flying north in a westerly wind drifts east unless the pilot points into the wind.'], ['Walking on a moving walkway', 'Your velocity relative to the ground is your walking velocity plus the walkway\'s — vectors add.']]
};

LAB['2'] = {
  q: 'From a cliff, Quarky drops one stone and throws another sideways at the same moment. Which hits the sea first?',
  hyp: [['They land at the same time', 1], ['The dropped stone lands first', 0], ['The thrown stone lands first', 0]],
  ins: [['h', 'Cliff height', 5, 80, 1, 40, 'm'], ['u', 'Sideways throw speed', 0, 25, 1, 10, 'm s⁻¹']],
  calc: v => { const t = Math.sqrt(2 * v.h / K.g); return [['Time to fall (both stones)', f2(t) + ' s'], ['Thrown stone lands', f2(v.u * t) + ' m out'], ['Impact speed (thrown)', f2(Math.hypot(v.u, K.g * t)) + ' m s⁻¹']]; },
  draw: v => { const t = Math.sqrt(2 * v.h / K.g), top = 170 - v.h * 1.8, sx = 2.2; let pts = '', dots = ''; for (let i = 0; i <= 5; i++) { const tt = t * i / 5, x = 70 + v.u * tt * sx, y = top + 0.5 * K.g * tt * tt * 1.8; pts += `${i ? 'L' : 'M'}${x} ${y} `; dots += `<circle cx="${x}" cy="${y}" r="4" fill="#ff5a4e"/><circle cx="70" cy="${y}" r="4" fill="#2bb3ff"/>${C.line(70, y, x, y, { w: 1, dash: 1, c: '#aaa' })}`; } return `${SKY}<rect x="0" y="${top}" width="60" height="${200 - top}" fill="#c9a77a" stroke="#1b1640" stroke-width="2"/><rect x="60" y="170" width="260" height="30" fill="#2bb3ff" opacity=".5"/>${C.path(pts, { c: '#ff5a4e', w: 2 })}${dots}${C.guy(40, top - 16, { c: '#3ee0a8', s: 0.5 })}${C.txt(200, 30, 'dots = equal time steps', { size: 12 })}`; },
  why: 'Horizontal and vertical motion are independent. Both stones start with zero vertical velocity and both accelerate downward at g, so they fall the same height in the same time: t = √(2h/g). The thrown stone just covers horizontal distance u × t as well. Look at the dots: at every moment they are level.',
  same: [['A bullet fired vs. dropped', 'A bullet fired horizontally and one dropped from the same height hit flat ground at (almost) the same time.'], ['Basketball shots', 'The ball\'s sideways speed doesn\'t change its up-and-down motion — that\'s why shots follow parabolas.']]
};

LAB['3'] = {
  q: 'Quarky stands on bathroom scales in a lift. Why does he suddenly look heavier when the lift starts going up?',
  hyp: [['The floor must push harder to accelerate him upwards', 1], ['His mass increases when he moves', 0], ['Gravity is stronger in a moving lift', 0]],
  ins: [['m', 'Quarky\'s mass', 30, 120, 1, 60, 'kg'], ['a', 'Lift acceleration (up = +)', -4, 4, 0.1, 1.5, 'm s⁻²']],
  calc: v => { const R = v.m * (K.g + v.a); return [['Scale reads', f2(R / K.g) + ' kg'], ['Floor force R', f2(R) + ' N'], ['Real weight mg', f2(v.m * K.g) + ' N']]; },
  draw: v => { const R = v.m * (K.g + v.a), rd = R / K.g; return `${SKY}<rect x="90" y="20" width="140" height="170" fill="#e9e6ff" stroke="#1b1640" stroke-width="3"/>${C.line(160, 0, 160, 20, { w: 3 })}${C.box(120, 160, 80, 14, '#ffd84d', f2(rd) + ' kg')}${C.guy(160, 128, { c: '#ff5a4e', s: 1.1, mood: v.a > 0.5 ? 'shock' : v.a < -0.5 ? 'happy' : 'cool' })}${v.a ? C.arrow(260, 110, 260, 110 - v.a * 15, { label: 'a', dx: 12 }) : ''}${C.arrow(60, 140, 60, 140 - clamp(R / 25, 0, 120), { c: '#3ee0a8', label: 'R', dx: -14 })}${C.arrow(40, 60, 40, 60 + v.m * K.g / 25, { c: '#ff5a4e', label: 'W', dx: -14 })}`; },
  why: 'Scales measure the push of the floor (R), not your mass. Newton\'s second law: R − mg = ma, so R = m(g + a). Accelerating up, R is bigger than mg and you "weigh" more. Accelerating down, R is smaller. In free fall (a = −g), R = 0 — weightless!',
  same: [['Roller-coaster dips', 'At the bottom of a dip the seat pushes up hard: you feel heavy. Over a hump you feel light.'], ['Astronauts at launch', 'Accelerating upward at 3g, they feel four times their normal weight.']]
};

LAB['4'] = {
  q: 'Big Quarky (600 N) and little Quarky (300 N) want to balance a see-saw. Where must little Quarky sit?',
  hyp: [['Twice as far from the pivot as big Quarky', 1], ['The same distance from the pivot', 0], ['Half as far from the pivot', 0]],
  ins: [['d1', 'Big Quarky\'s distance', 0.5, 2, 0.1, 1, 'm'], ['d2', 'Little Quarky\'s distance', 0.5, 2.5, 0.1, 1.5, 'm']],
  calc: v => { const net = 300 * v.d2 - 600 * v.d1; return [['Resultant moment', f2(Math.abs(net)) + ' N m ' + (Math.abs(net) < 15 ? '(balanced!)' : net > 0 ? 'clockwise' : 'anticlockwise')], ['Anticlockwise (big)', f2(600 * v.d1) + ' N m'], ['Clockwise (little)', f2(300 * v.d2) + ' N m']]; },
  draw: v => { const net = 300 * v.d2 - 600 * v.d1, ang = clamp(net / 40, -14, 14), s = 55; return `${SKY}${C.ground(185)}${C.path('M160 150 L145 185 L175 185 Z', { fill: '#1b1640' })}<g transform="rotate(${ang} 160 150)">${C.line(20, 150, 300, 150, { w: 7 })}${C.guy(160 - v.d1 * s, 122, { c: '#ff5a4e', s: 1.2, mood: Math.abs(net) < 15 ? 'happy' : 'shock' })}${C.guy(160 + v.d2 * s, 130, { c: '#2bb3ff', s: 0.75, mood: Math.abs(net) < 15 ? 'happy' : 'shock' })}</g>${C.txt(160, 30, Math.abs(net) < 15 ? 'Balanced!' : 'Tipping…', { size: 16 })}`; },
  why: 'Principle of moments: for balance, clockwise moment = anticlockwise moment. 600 × d₁ = 300 × d₂, so d₂ = 2d₁. Half the weight needs twice the distance.',
  same: [['Spanners and door handles', 'A longer spanner or a handle far from the hinge gives a bigger moment for the same push.'], ['Cranes', 'Tower cranes slide counterweights along the arm to balance heavy loads.']]
};

LAB['5'] = {
  q: 'Does a heavier roller-coaster car go faster at the bottom of the first drop?',
  hyp: [['No — with no friction, mass doesn\'t matter', 1], ['Yes — heavier cars are faster', 0], ['No — lighter cars are faster', 0]],
  ins: [['h', 'Drop height', 5, 80, 1, 40, 'm'], ['m', 'Car mass', 100, 2000, 50, 500, 'kg'], ['loss', 'Energy lost to friction', 0, 50, 1, 0, '%']],
  calc: v => { const E = v.m * K.g * v.h, vb = Math.sqrt(2 * K.g * v.h * (1 - v.loss / 100)); return [['Speed at bottom', f2(vb) + ' m s⁻¹'], ['Ep at top', f2(E) + ' J'], ['Highest next hill', f2(v.h * (1 - v.loss / 100)) + ' m']]; },
  draw: v => { const top = 180 - v.h * 1.8, h2 = 180 - v.h * (1 - v.loss / 100) * 1.8; return `${SKY}${C.path(`M10 ${top} Q90 ${top} 120 180 Q150 210 190 180 Q240 ${h2 - 10} 300 ${h2}`, { w: 3 })}${C.box(10, top - 16, 26, 16, '#ff5a4e')}${C.guy(150, 168, { c: '#ffd84d', s: 0.5, mood: 'shock' })}${C.line(300, h2, 300, 180, { dash: 1 })}${C.txt(270, h2 - 8, 'max', { size: 11 })}`; },
  why: 'At the top: Ep = mgh. At the bottom: Ek = ½mv². With no losses, mgh = ½mv² — the mass cancels, so v = √(2gh) for every car. Friction turns some energy into heat, so later hills must be lower.',
  same: [['Pendulums', 'A heavy and a light pendulum bob released from the same height swing through the bottom at the same speed.'], ['Ski jumps', 'A jumper\'s take-off speed depends on the drop height, not their weight (ignoring air resistance).']]
};

LAB['6'] = {
  q: 'Why does an egg survive if you move your hands back while catching it?',
  hyp: [['It stops over a longer time, so the force is smaller', 1], ['It loses less momentum', 0], ['Moving hands make the egg lighter', 0]],
  ins: [['u', 'Egg speed', 1, 15, 0.5, 6, 'm s⁻¹'], ['t', 'Stopping time', 2, 300, 2, 20, 'ms']],
  calc: v => { const F = 0.06 * v.u / (v.t / 1000); return [['Average force on egg', f2(F) + ' N'], ['Momentum change', f2(0.06 * v.u) + ' N s'], ['Result', F > 25 ? 'SPLAT!' : 'Safe!']]; },
  draw: v => { const F = 0.06 * v.u / (v.t / 1000), broke = F > 25; return `${SKY}${C.path('M200 150 q40 -10 60 10 q-30 30 -70 10 z', { fill: '#ffd8b0' })}${broke ? `<ellipse cx="190" cy="140" rx="30" ry="8" fill="#ffd84d" stroke="#1b1640" stroke-width="2"/>${C.path('M170 132 l10 6 l6 -8 l8 7 l9 -6', { w: 2 })}` : `<ellipse cx="190" cy="125" rx="16" ry="21" fill="#fff" stroke="#1b1640" stroke-width="2.5"/>`}${C.arrow(80, 125, 160, 125, { label: 'u' })}${C.guy(260, 70, { c: '#3ee0a8', mood: broke ? 'shock' : 'happy' })}<rect x="20" y="175" width="${clamp(F * 2.5, 2, 280)}" height="12" fill="${broke ? '#ff5a4e' : '#3ee0a8'}"/>${C.txt(20, 170, 'force', { size: 11, a: 'start' })}${C.line(82, 172, 82, 190, { c: '#ff5a4e', dash: 1 })}`; },
  why: 'The egg\'s momentum must drop from mu to zero whatever you do: Δp is fixed. Force = Δp ÷ Δt, so stopping it over a longer time means a smaller force. (We assumed an egg cracks above about 25 N — the red line.)',
  same: [['Airbags and crumple zones', 'They make a crash last longer, so the force on you is smaller.'], ['Bending your knees when landing', 'Landing stiff-legged stops you in milliseconds — big force on your joints.']]
};

LAB['7'] = {
  q: 'A steel boat floats. How much cargo can it carry before it sinks — and does sea water help?',
  hyp: [['It sinks when the displaced water weighs less than boat + cargo', 1], ['Steel boats float because steel is light', 0], ['Water density makes no difference', 0]],
  ins: [['cargo', 'Cargo', 0, 600, 10, 200, 'kg'], ['rho', 'Water density', 1000, 1250, 5, 1000, 'kg m⁻³']],
  calc: v => { const M = 150 + v.cargo, depth = M / (v.rho * 1.0); return [['Depth in water', depth > 0.5 ? 'SUNK' : f2(depth * 100) + ' cm of 50 cm'], ['Upthrust needed', f2(M * K.g) + ' N'], ['Max cargo', f2(v.rho * 0.5 - 150) + ' kg']]; },
  draw: v => { const M = 150 + v.cargo, depth = M / v.rho, sunk = depth > 0.5, d = clamp(depth, 0, 0.5) * 160, wl = 90; return `${SKY}<rect x="0" y="${wl}" width="320" height="${200 - wl}" fill="${v.rho > 1100 ? '#6cc2c8' : '#9ad1ff'}"/><g transform="translate(0 ${sunk ? 70 : 0})">${C.box(110, wl + d - 80, 100, 80, '#c9c9d9')}${C.box(130, wl + d - 110, 60, 30, '#ffd84d', v.cargo + ' kg')}${C.guy(230, wl + d - 70, { c: '#ff5a4e', s: 0.5, mood: sunk ? 'shock' : 'happy' })}</g>${sunk ? '' : C.arrow(160, 195, 160, wl + d + 5, { c: '#3ee0a8', label: 'upthrust', dx: 36 })}`; },
  why: 'Archimedes: upthrust = weight of water displaced = ρVg. The boat (150 kg, 1 m² base, 0.5 m tall) sinks deeper until the displaced water weighs as much as boat + cargo. Once the whole hull is under, it can\'t displace more water — it sinks. Denser (salty) water gives more upthrust per cm.',
  same: [['The Dead Sea', 'Water there is so salty (≈1240 kg m⁻³) that people float easily.'], ['Submarines', 'They pump water in or out of tanks to change their weight and sink or rise.']]
};

LAB['8'] = {
  q: 'Electrons drift through wires slower than a snail. So why does the light come on instantly?',
  hyp: [['The electric field travels fast and pushes all electrons at once', 1], ['Electrons actually travel at light speed', 0], ['The bulb stores electrons in advance', 0]],
  ins: [['I', 'Current', 0.1, 10, 0.1, 2, 'A'], ['d', 'Wire diameter', 0.3, 3, 0.1, 1, 'mm']],
  calc: v => { const A = Math.PI * (v.d / 2000) ** 2, vd = v.I / (A * 8.5e28 * K.e); const t = 2 / vd; return [['Drift velocity', f2(vd * 1000) + ' mm s⁻¹'], ['Time for one electron to cross 2 m', t > 3600 ? f2(t / 3600) + ' hours' : f2(t / 60) + ' minutes'], ['Signal time (≈ light speed)', '0.000000007 s']]; },
  draw: v => { const A = Math.PI * (v.d / 2000) ** 2, vd = v.I / (A * 8.5e28 * K.e); const th = clamp(v.d * 10, 4, 30); return `${SKY}${C.path('M20 100 H260', { w: th, c: '#ffbf66' })}${C.path('M20 100 H260', { w: 2 })}${Array.from({ length: 10 }, (_, i) => `<circle cx="${30 + i * 24}" cy="100" r="4" fill="#2bb3ff"><animate attributeName="cx" from="${30 + i * 24}" to="${54 + i * 24}" dur="${clamp(0.2 / (vd * 1000), 0.3, 12)}s" repeatCount="indefinite"/></circle>`).join('')}${C.bulb(285, 100, true)}${C.guy(120, 160, { c: '#2bb3ff', mood: 'sad', s: 0.6 })}${C.say(150, 130, 'We are slow but we all move together!', { n: 22 })}`; },
  why: 'I = Anvq: with so many free electrons (n ≈ 10²⁹ per m³), each only needs to drift a fraction of a millimetre per second. But closing the switch sets up an electric field along the whole wire almost at light speed, so every electron — including those already in the bulb — starts moving at once. Thinner wire, same current → faster drift.',
  same: [['A hosepipe full of water', 'Turn the tap and water comes out instantly — not the water that just entered.'], ['A queue being pushed', 'Push the back of a line of people and the front moves at once, though nobody runs.']]
};

LAB['9'] = {
  q: 'Quarky adds more bulbs in parallel to a 12 V battery. Do they get dimmer, and what happens to the battery current?',
  hyp: [['Each stays just as bright; battery current goes up', 1], ['They all get dimmer; current stays the same', 0], ['Nothing changes at all', 0]],
  ins: [['n', 'Number of bulbs in parallel', 1, 5, 1, 2, ''], ['R', 'Resistance of each bulb', 6, 48, 6, 24, 'Ω']],
  calc: v => { const I1 = 12 / v.R; return [['Battery current', f2(I1 * v.n) + ' A'], ['Current in each bulb', f2(I1) + ' A'], ['Total resistance', f2(v.R / v.n) + ' Ω']]; },
  draw: v => { const P = 144 / v.R; let s = `${SKY}${C.battery(30, 100)}${C.path('M30 86 V30 H300', { w: 2.5 })}${C.path('M38 114 V170 H300', { w: 2.5 })}`; for (let i = 0; i < v.n; i++) { const x = 90 + i * 50; s += `${C.line(x, 30, x, 85, { w: 2.5 })}${C.line(x, 115, x, 170, { w: 2.5 })}<circle cx="${x}" cy="100" r="${10 + P}" fill="#ffd84d" opacity=".5"/>${C.bulb(x, 100, true)}`; } return s + C.txt(160, 192, 'I = ' + f2(12 / v.R * v.n) + ' A from the battery', { size: 13 }); },
  why: 'In parallel, every bulb gets the full 12 V, so each one carries the same current and is equally bright (Kirchhoff\'s second law around each loop). At the junctions, the currents add (first law): more branches means more total current from the battery — and it runs flat faster. Total resistance falls.',
  same: [['Sockets at home', 'Every appliance gets the full mains voltage; switching on more increases the current from the supply.'], ['Overloaded extension leads', 'Too many devices in parallel → too much total current → a fuse blows.']]
};

LAB['10'] = {
  q: 'Car jump leads are thick copper. What happens to a bulb fed through a long, thin wire instead?',
  hyp: [['A longer, thinner wire has more resistance, so the bulb dims', 1], ['Wire size doesn\'t matter', 0], ['Thinner wire makes the bulb brighter', 0]],
  ins: [['L', 'Wire length', 0.5, 50, 0.5, 5, 'm'], ['d', 'Wire diameter', 0.05, 1.5, 0.05, 0.2, 'mm']],
  calc: v => { const A = Math.PI * (v.d / 2000) ** 2, Rw = 1.7e-8 * 2 * v.L / A, I = 6 / (6 + Rw), P = I * I * 6; return [['Wire resistance (there and back)', f2(Rw) + ' Ω'], ['Bulb power', f2(P) + ' W of 6 W'], ['Current', f2(I) + ' A']]; },
  draw: v => { const A = Math.PI * (v.d / 2000) ** 2, Rw = 1.7e-8 * 2 * v.L / A, P = 6 * (6 / (6 + Rw)) ** 2; return `${SKY}${C.battery(30, 100)}${C.path('M30 86 V40 H260 V88', { w: clamp(v.d * 8, 1, 12), c: '#d9822b' })}${C.path('M38 114 V160 H260 V112', { w: clamp(v.d * 8, 1, 12), c: '#d9822b' })}<circle cx="260" cy="100" r="${8 + P * 5}" fill="#ffd84d" opacity="${0.15 + P / 7}"/>${C.bulb(260, 100, P > 0.3)}${C.txt(150, 32, v.L + ' m of copper', { size: 12 })}${C.guy(150, 110, { c: '#ffd84d', s: 0.7, mood: P > 4 ? 'happy' : 'sad' })}`; },
  why: 'R = ρL/A. Doubling the length doubles the resistance; halving the diameter quarters the area and so multiplies resistance by 4. The wire\'s resistance takes a share of the voltage, leaving less for the bulb (P = I²R drops fast).',
  same: [['Thick cables for cookers and chargers', 'High-current appliances need thick cables so the cable itself doesn\'t waste power or overheat.'], ['Heating elements', 'Kettles use long thin nichrome wire on purpose — high resistance turns electrical energy into heat.']]
};

LAB['11'] = {
  q: 'Why do the headlights dim for a moment when the car\'s starter motor turns?',
  hyp: [['Big current → big "lost volts" inside the battery', 1], ['The engine steals light', 0], ['The battery\'s e.m.f. drops to zero', 0]],
  ins: [['I', 'Current drawn by starter motor', 0, 250, 5, 150, 'A'], ['r', 'Battery internal resistance', 0.01, 0.08, 0.005, 0.03, 'Ω']],
  calc: v => { const V = 12.6 - v.I * v.r; return [['Terminal p.d.', f2(V) + ' V'], ['Lost volts (Ir)', f2(v.I * v.r) + ' V'], ['Headlight brightness', Math.round(100 * (V / 12.6) ** 2) + '%']]; },
  draw: v => { const V = 12.6 - v.I * v.r, b = clamp((V / 12.6) ** 2, 0, 1); return `${SKY}${C.car(150, 150, '#2bb3ff')}<path d="M188 130 L310 100 L310 170 Z" fill="#ffd84d" opacity="${b * 0.8}"/>${C.box(30, 40, 90, 50, '#ffd84d', '')}${C.txt(75, 62, 'E = 12.6 V', { size: 12 })}${C.txt(75, 80, 'V = ' + f2(V) + ' V', { size: 12 })}${C.guy(250, 50, { c: '#ff5a4e', s: 0.7, mood: b < 0.7 ? 'shock' : 'happy' })}`; },
  why: 'A real battery has internal resistance r. Terminal p.d. V = E − Ir. Normally the current is small and the lost volts are tiny. The starter motor draws ~150 A, so Ir becomes several volts — every device on the battery (including the headlights) gets less p.d. until the motor stops.',
  same: [['Old phone batteries', 'An ageing battery has higher internal resistance, so the phone can shut down under heavy load even at "20%".'], ['Torches dimming', 'A worn-out cell\'s rising internal resistance makes a torch fade.']]
};

LAB['12'] = {
  q: 'Why does an ambulance siren sound higher as it comes towards you and lower as it goes away?',
  hyp: [['The waves are squashed in front and stretched behind', 1], ['The driver changes the siren', 0], ['Sound speeds up when the ambulance moves', 0]],
  ins: [['vs', 'Ambulance speed (+ = towards you)', -60, 60, 1, 25, 'm s⁻¹'], ['f', 'Siren frequency', 300, 1200, 10, 700, 'Hz']],
  calc: v => { const fo = v.f * 340 / (340 - v.vs); return [['Frequency you hear', f2(fo) + ' Hz'], ['Change', (fo > v.f ? '+' : '') + f2(fo - v.f) + ' Hz'], ['Wavelength reaching you', f2(340 / fo) + ' m']]; },
  draw: v => { let s = SKY; for (let i = 0; i < 6; i++) { const r = 18 + i * 22, cx = 160 - v.vs * i * 0.4; s += `<circle cx="${cx}" cy="100" r="${r}" fill="none" stroke="#2bb3ff" stroke-width="2"/>`; } return s + `${C.car(160, 115, '#fff')}${C.box(150, 79, 20, 7, '#ff5a4e')}${C.guy(298, 120, { c: '#ff5a4e', s: 0.6, mood: v.vs > 5 ? 'shock' : 'happy' })}${C.txt(298, 165, 'you', { size: 11 })}${v.vs ? C.arrow(160, 160, 160 + v.vs * 1.2, 160, { c: '#1b1640' }) : ''}`; },
  why: 'Each new wavefront is emitted from a point a little further along. In front, wavefronts bunch up (shorter λ, higher frequency); behind, they spread out. f_heard = f × v/(v − v_s) when approaching (v = 340 m s⁻¹ in air).',
  same: [['Police speed guns', 'Microwaves reflected from a moving car come back Doppler-shifted; the shift gives the speed.'], ['Redshift of galaxies', 'Light from receding galaxies is stretched to longer wavelengths — the same effect for light.']]
};

LAB['13'] = {
  q: 'Two speakers play the same note. Why are there quiet spots in the room?',
  hyp: [['At some spots the waves arrive half a wavelength out of step and cancel', 1], ['The speakers switch off now and then', 0], ['The room absorbs sound in some places', 0]],
  ins: [['pd', 'Path difference (in wavelengths)', 0, 2, 0.05, 0.5, 'λ']],
  calc: v => { const A = Math.abs(2 * Math.cos(Math.PI * v.pd)); return [['Resultant amplitude', f2(A) + ' (max 2)'], ['Loudness', Math.round(25 * A * A) + '% of max'], ['Type', A > 1.8 ? 'constructive (loud)' : A < 0.2 ? 'destructive (quiet)' : 'in between']]; },
  draw: v => { const w = (ph, y, c, a) => { let d = ''; for (let i = 0; i <= 80; i++) { const x = 20 + i * 3.5; d += `${i ? 'L' : 'M'}${x} ${y - a * Math.sin(i / 80 * 4 * Math.PI + ph)}`; } return C.path(d, { c, w: 2.5 }); }; const ph = 2 * Math.PI * v.pd; let sum = ''; for (let i = 0; i <= 80; i++) { const x = 20 + i * 3.5, t = i / 80 * 4 * Math.PI; sum += `${i ? 'L' : 'M'}${x} ${160 - 14 * (Math.sin(t) + Math.sin(t + ph))}`; } return `${SKY}${w(0, 40, '#2bb3ff', 14)}${w(ph, 90, '#ff5a4e', 14)}${C.path(sum, { c: '#1b1640', w: 3 })}${C.txt(300, 44, 'A', { size: 12 })}${C.txt(300, 94, 'B', { size: 12 })}${C.txt(300, 164, 'A+B', { size: 12 })}`; },
  why: 'Superposition: displacements add. If one wave travels a whole number of wavelengths further, crests meet crests (constructive). If the path difference is ½λ, 1½λ…, crests meet troughs and they cancel (destructive). Walk across the room and you pass through loud and quiet spots.',
  same: [['Noise-cancelling headphones', 'They play an inverted copy of the noise — path difference of ½λ on purpose.'], ['Soap-bubble colours', 'Light reflecting from the two surfaces of the film interferes; each colour cancels at a different thickness.']]
};

LAB['14'] = {
  q: 'Why does pressing a guitar string against a fret make the note higher?',
  hyp: [['A shorter vibrating length gives a shorter wavelength and higher frequency', 1], ['Pressing makes the string tighter only', 0], ['The fret adds energy', 0]],
  ins: [['L', 'Vibrating length', 0.2, 0.65, 0.01, 0.65, 'm'], ['n', 'Harmonic (number of loops)', 1, 5, 1, 1, ''], ['v', 'Wave speed on string', 150, 450, 10, 300, 'm s⁻¹']],
  calc: v => { const lam = 2 * v.L / v.n; return [['Frequency', f2(v.v / lam) + ' Hz'], ['Wavelength', f2(lam) + ' m'], ['Nodes', String(v.n + 1)]]; },
  draw: v => { const x0 = 20, len = 280 * v.L / 0.65; let up = '', dn = ''; for (let i = 0; i <= 60; i++) { const x = x0 + len * i / 60, y = 40 * Math.sin(v.n * Math.PI * i / 60); up += `${i ? 'L' : 'M'}${x} ${100 - y}`; dn += `${i ? 'L' : 'M'}${x} ${100 + y}`; } let nodes = ''; for (let k = 0; k <= v.n; k++) nodes += `<circle cx="${x0 + len * k / v.n}" cy="100" r="4" fill="#1b1640"/>`; return `${SKY}${C.line(x0, 60, x0, 140, { w: 6 })}${C.line(x0 + len, 60, x0 + len, 140, { w: 6 })}${C.path(up, { c: '#ff5a4e', w: 3 })}${C.path(dn, { c: '#2bb3ff', w: 3 })}${nodes}${C.txt(160, 185, 'N at each end, ' + v.n + ' loop' + (v.n > 1 ? 's' : ''), { size: 12 })}`; },
  why: 'A string fixed at both ends must have nodes there, so it fits whole half-wavelengths: L = nλ/2. Shorter L → shorter λ → higher f = v/λ for the same wave speed. Higher harmonics (more loops) give higher frequencies too.',
  same: [['Flutes and organ pipes', 'Longer air columns fit longer stationary waves → deeper notes.'], ['Microwave hot spots', 'Stationary microwaves inside the oven heat food unevenly at antinodes.']]
};

LAB['15'] = {
  q: 'When alpha particles were fired at gold foil, why did a few bounce almost straight back?',
  hyp: [['They came very close to a tiny, dense, positive nucleus', 1], ['They hit electrons', 0], ['The foil was too thick', 0]],
  ins: [['b', 'How close to the nucleus it aims (impact distance)', 1, 60, 1, 20, 'units']],
  calc: v => { const th = 2 * Math.atan(10 / v.b) * 180 / Math.PI; return [['Deflection angle', f2(th) + '°'], ['Verdict', th > 90 ? 'Bounced back!' : th > 10 ? 'Deflected' : 'Almost straight through'], ['Chance of aiming this close', v.b < 5 ? 'very rare' : v.b < 20 ? 'rare' : 'common']]; },
  draw: v => { const th = 2 * Math.atan(10 / v.b), cx = 180, cy = 120; const yb = cy - v.b; const ex = cx + 140 * Math.cos(Math.PI - th) * -1, ey = cy - v.b - 140 * Math.sin(th); return `${SKY}<circle cx="${cx}" cy="${cy}" r="6" fill="#ff5a4e" stroke="#1b1640" stroke-width="2"/>${C.path(`M10 ${yb} L${cx - 10} ${yb} Q${cx + 5} ${yb} ${cx + 30 * Math.cos(th)} ${yb - 30 * Math.sin(th)} L${clamp(cx + 160 * Math.cos(th), 5, 315)} ${clamp(yb - 160 * Math.sin(th), 5, 195)}`, { c: '#2bb3ff', w: 3 })}${C.guy(40, 40, { c: '#ffd84d', s: 0.6, mood: th > Math.PI / 2 ? 'shock' : 'cool' })}${C.txt(cx, cy + 22, 'nucleus', { size: 11 })}`; },
  why: 'Alpha particles are positive, so they are repelled by a positive nucleus. Only if the nucleus is tiny and holds almost all the mass can the repulsion be strong enough to turn an alpha particle right round — and only for the very few that aim almost dead-on. Most pass far away and barely bend: the atom is mostly empty space.',
  same: [['Comets around the Sun', 'A comet passing close to the Sun swings round sharply — the same inverse-square path shape (but attraction).'], ['Particle colliders', 'Physicists still learn what\'s inside particles by firing things at them and measuring how they scatter.']]
};

LAB['16'] = {
  q: 'Why do cars slide straight off icy bends but get round the same bend when it\'s dry?',
  hyp: [['Ice can\'t give enough friction to provide the centripetal force', 1], ['Ice pushes the car outward', 0], ['Cars are lighter on ice', 0]],
  ins: [['v', 'Speed', 5, 40, 1, 18, 'm s⁻¹'], ['r', 'Radius of bend', 20, 150, 5, 60, 'm'], ['mu', 'Grip (dry ≈ 0.8, ice ≈ 0.1)', 0.05, 1, 0.05, 0.8, '']]
  ,
  calc: v => { const need = v.v * v.v / v.r, have = v.mu * K.g; return [['Needed acceleration v²/r', f2(need) + ' m s⁻²'], ['Friction can give', f2(have) + ' m s⁻²'], ['Result', need <= have ? 'Makes the bend ✓' : 'SKIDS OFF ✗'], ['Max safe speed', f2(Math.sqrt(have * v.r)) + ' m s⁻¹']]; },
  draw: v => { const ok = v.v * v.v / v.r <= v.mu * K.g; return `${SKY}<rect width="320" height="200" fill="${v.mu < 0.3 ? '#e4f5ff' : '#fffbea'}"/>${C.path('M30 200 Q30 40 200 40 L320 40', { w: 40, c: '#bbb' })}${C.path('M30 200 Q30 40 200 40 L320 40', { w: 2, c: '#fff', dash: 1 })}${ok ? C.path('M30 190 Q30 45 200 40', { c: '#3ee0a8', w: 3 }) : C.path('M30 190 Q30 120 80 90 L190 0', { c: '#ff5a4e', w: 3, dash: 1 })}${C.guy(230, 130, { c: '#2bb3ff', s: 0.8, mood: ok ? 'cool' : 'shock' })}`; },
  why: 'To move in a circle the car needs a resultant force towards the centre: F = mv²/r. On a flat road, only friction can supply it, and friction is at most μmg. If mv²/r > μmg, the car can\'t turn tightly enough and carries on nearly straight (Newton\'s first law). Mass cancels — it\'s about speed, radius and grip.',
  same: [['Banked race tracks', 'Tilting the track lets part of the normal force point to the centre, so cars can go faster.'], ['Spin dryers', 'Clothes are held in a circle by the drum; water escapes through the holes and goes straight on.']]
};

LAB['17'] = {
  q: 'If gravity pulls the Moon towards Earth, why doesn\'t it fall down?',
  hyp: [['It IS falling — but it moves sideways fast enough to keep missing', 1], ['There is no gravity that far away', 0], ['The Moon is too light to fall', 0]],
  ins: [['v', 'Launch speed (Newton\'s cannon on a mountain)', 2, 12, 0.1, 6, 'km s⁻¹']],
  calc: v => { const vo = 7.9, ve = 11.2; return [['Result', v.v < vo - 0.05 ? 'Falls back to Earth' : v.v < ve ? (v.v < vo + 0.2 ? 'Circular orbit!' : 'Elliptical orbit') : 'Escapes Earth!'], ['Circular orbit speed (low)', '≈ 7.9 km s⁻¹'], ['Escape speed', '≈ 11.2 km s⁻¹']]; },
  draw: v => { const cx = 160, cy = 110, R = 55; let path = ''; const x0 = cx, y0 = cy - R - 6; if (v.v < 7.85) { const span = Math.PI * 1.6 * ((v.v - 2) / 5.9) ** 1.5 + 0.1; let d = `M${x0} ${y0}`; for (let i = 1; i <= 40; i++) { const a = -Math.PI / 2 + span * i / 40, rr = R + 6 - 6 * i / 40; d += ` L${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`; } path = C.path(d, { c: '#ff5a4e', w: 3 }); } else if (v.v < 11.2) { const e = clamp((v.v - 7.9) / 3.3, 0, 0.95); const rp = R + 6, a = rp / (1 - e), b = a * Math.sqrt(1 - e * e); path = `<ellipse cx="${cx}" cy="${cy - rp + a}" rx="${b}" ry="${a}" fill="none" stroke="#ff5a4e" stroke-width="3"/>`; } else path = C.path(`M${x0} ${y0} Q${cx + 140} ${y0 - 10} ${cx + 160} ${cy + 120}`, { c: '#ff5a4e', w: 3 }); return `<rect width="320" height="200" fill="#1f1a5c"/>${path}${C.planet(cx, cy, R, '#2bb3ff')}${C.path(`M${cx - 6} ${cy - R} L${cx} ${cy - R - 10} L${cx + 6} ${cy - R} Z`, { fill: '#c9a77a' })}${C.guy(40, 170, { c: '#ffd84d', s: 0.6, mood: v.v >= 7.85 ? 'cool' : 'sad' })}`; },
  why: 'Newton imagined a cannon on a mountain. Slow shots curve down and land. Faster shots land further away. At about 7.9 km s⁻¹ (near the surface) the ground curves away as fast as the ball falls — it falls forever: an orbit. Gravity provides the centripetal force: GMm/r² = mv²/r. Above 11.2 km s⁻¹ it escapes completely.',
  same: [['The ISS', 'It orbits at ~7.7 km s⁻¹, falling around Earth every 92 minutes; astronauts float because they fall with it.'], ['Planets around the Sun', 'Same physics on a bigger scale: further planets move slower and take longer (T² ∝ r³).']]
};

LAB['18'] = {
  q: 'Why did a crowd walking across a footbridge make it sway dangerously?',
  hyp: [['Their footsteps matched the bridge\'s natural frequency — resonance', 1], ['The crowd was too heavy', 0], ['The wind blew harder', 0]],
  ins: [['f', 'Driving frequency (footsteps)', 0.2, 4, 0.05, 1.5, 'Hz'], ['z', 'Damping', 0.02, 0.5, 0.01, 0.05, '']],
  calc: v => { const f0 = 1, A = 1 / Math.sqrt((f0 * f0 - v.f * v.f) ** 2 + (2 * v.z * f0 * v.f) ** 2); return [['Amplitude (relative)', f2(A)], ['Natural frequency', '1.0 Hz'], ['State', Math.abs(v.f - 1) < 0.1 ? 'RESONANCE!' : 'calm-ish']]; },
  draw: v => { const f0 = 1, amp = f => 1 / Math.sqrt((f0 * f0 - f * f) ** 2 + (2 * v.z * f0 * f) ** 2); const A = amp(v.f), sag = clamp(A * 4, 0, 50); let curve = ''; for (let i = 0; i <= 80; i++) { const f = 0.2 + 3.8 * i / 80; curve += `${i ? 'L' : 'M'}${180 + i * 1.6} ${190 - clamp(amp(f) * 6, 0, 120)}`; } return `${SKY}${C.line(20, 60, 20, 130, { w: 4 })}${C.line(160, 60, 160, 130, { w: 4 })}${C.path(`M20 70 Q90 ${70 + sag * 2} 160 70`, { w: 5, c: '#ff5a4e' })}${C.guy(90, 50 + sag, { c: '#ffd84d', s: 0.5, mood: A > 4 ? 'shock' : 'happy' })}${C.line(180, 190, 310, 190, { w: 1.5 })}${C.path(curve, { c: '#2bb3ff', w: 2 })}<circle cx="${180 + (v.f - 0.2) / 3.8 * 128}" cy="${190 - clamp(A * 6, 0, 120)}" r="5" fill="#ff5a4e"/>${C.txt(245, 70, 'amplitude vs f', { size: 11 })}`; },
  why: 'Every structure has a natural frequency. When a periodic force drives it at that same frequency, each push arrives at just the right moment and energy builds up: resonance. Damping removes energy each cycle, lowering and widening the peak — that\'s why bridges are fitted with dampers.',
  same: [['Pushing a swing', 'Push at the swing\'s natural rhythm and it goes higher and higher.'], ['Singing a glass to breaking', 'A loud note at the glass\'s natural frequency can make it vibrate until it shatters.']]
};

LAB['19'] = {
  q: 'Quarky keeps heating a block of ice. Why does the thermometer get stuck at 0 °C and 100 °C?',
  hyp: [['The energy breaks bonds (changes state) instead of speeding molecules up', 1], ['The thermometer is broken', 0], ['Heat escapes as fast as it is added', 0]],
  ins: [['E', 'Energy supplied to 1 kg of ice at −20 °C', 0, 3200, 10, 200, 'kJ']],
  calc: v => { const E = v.E; let T, st; if (E < 42) { T = -20 + E / 2.1; st = 'solid ice warming'; } else if (E < 376) { T = 0; st = 'MELTING — ' + Math.round((E - 42) / 334 * 100) + '% melted'; } else if (E < 796) { T = (E - 376) / 4.2; st = 'liquid water warming'; } else if (E < 3056) { T = 100; st = 'BOILING — ' + Math.round((E - 796) / 2260 * 100) + '% steam'; } else { T = 100 + (E - 3056) / 2.0; st = 'steam warming'; } return [['Temperature', f2(T) + ' °C'], ['State', st], ['Energy so far', E + ' kJ']]; },
  draw: v => { const pts = [[0, -20], [42, 0], [376, 0], [796, 100], [3056, 100], [3200, 172]], X = e => 30 + e / 3200 * 270, Y = t => 170 - (t + 20) * 0.75; const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])} ${Y(p[1])}`).join(' '); const c = LAB['19'].calc(v); const T = parseFloat(c[0][1]); return `${SKY}${C.line(30, 175, 305, 175, { w: 1.5 })}${C.line(30, 175, 30, 20, { w: 1.5 })}${C.path(d, { c: '#ff5a4e', w: 3 })}<circle cx="${X(v.E)}" cy="${Y(T)}" r="7" fill="#2bb3ff" stroke="#1b1640" stroke-width="2"/>${C.txt(130, Y(0) - 6, 'melting', { size: 11 })}${C.txt(200, Y(100) - 6, 'boiling', { size: 11 })}${C.txt(295, 190, 'energy', { size: 11 })}${C.txt(20, 16, '°C', { size: 11 })}`; },
  why: 'While melting or boiling, the energy supplied increases the potential energy of the molecules (breaking bonds) rather than their kinetic energy, so temperature stays constant. Boiling takes far more energy (latent heat 2260 kJ kg⁻¹) than melting (334 kJ kg⁻¹) because molecules must be pulled completely apart.',
  same: [['Steam burns', 'Steam releases its huge latent heat when it condenses on your skin — worse than boiling water.'], ['Ice in drinks', 'Melting ice absorbs latent heat, keeping the drink near 0 °C until it has all melted.']]
};

LAB['20'] = {
  q: 'Why do aerosol cans say "Do not heat"?',
  hyp: [['At fixed volume, pressure rises with kelvin temperature until the can bursts', 1], ['The paint catches fire inside', 0], ['Heat makes the can thinner', 0]],
  ins: [['T', 'Can temperature', -20, 400, 5, 20, '°C']],
  calc: v => { const p = 4 * (v.T + 273) / 293; return [['Pressure inside', f2(p) + ' bar'], ['Temperature in kelvin', (v.T + 273) + ' K'], ['Status', p > 12 ? 'BURSTS (assumed limit 12 bar)' : 'holding']]; },
  draw: v => { const p = 4 * (v.T + 273) / 293, burst = p > 12, sp = clamp((v.T + 273) / 100, 1, 7); let dots = ''; for (let i = 0; i < 14; i++) { const x = 120 + (i * 37) % 80, y = 60 + (i * 53) % 100; dots += `<circle cx="${x}" cy="${y}" r="4" fill="#ff5a4e">${burst ? '' : `<animate attributeName="cx" values="${x};${x + (i % 2 ? 1 : -1) * sp * 2};${x}" dur="${2 / sp}s" repeatCount="indefinite"/>`}</circle>`; } return `${SKY}${burst ? C.star(160, 110, 70, '#ffd84d') + C.txt(160, 116, 'BANG!', { size: 20 }) : `<rect x="110" y="45" width="100" height="125" rx="14" fill="#c9c9d9" stroke="#1b1640" stroke-width="3"/>${dots}`}<rect x="250" y="${180 - clamp(p * 10, 0, 160)}" width="22" height="${clamp(p * 10, 0, 160)}" fill="${burst ? '#ff5a4e' : '#3ee0a8'}"/>${C.line(240, 60, 282, 60, { c: '#ff5a4e', dash: 1 })}${C.txt(261, 54, '12 bar', { size: 10 })}${C.guy(55, 150, { c: '#ffd84d', s: 0.7, mood: burst ? 'shock' : 'happy' })}`; },
  why: 'In a sealed can the volume is fixed, so p ∝ T (in kelvin). Hotter gas molecules move faster, hit the walls harder and more often, so the pressure rises. Here we assumed the can starts at 4 bar at 20 °C and fails at 12 bar (illustrative values) — that happens around 600 K.',
  same: [['Tyre pressure', 'Tyres are checked cold, because after driving the warm air inside is at higher pressure.'], ['Popcorn', 'Water inside each kernel turns to steam; pressure builds until the shell bursts.']]
};

LAB['21'] = {
  q: 'An electron flies between two charged plates. Will it hit a plate or make it through?',
  hyp: [['More voltage or a slower electron makes it bend more and hit', 1], ['It always goes straight', 0], ['It bends towards the negative plate', 0]],
  ins: [['V', 'Voltage across plates', 0, 300, 5, 60, 'V'], ['u', 'Electron entry speed', 1, 5, 0.1, 2.5, '× 10⁷ m s⁻¹']],
  calc: v => { const d = 0.02, L = 0.06, a = K.e * v.V / (d * K.me), t = L / (v.u * 1e7), y = 0.5 * a * t * t; return [['Sideways deflection', f2(y * 1000) + ' mm'], ['Gap to plate', '10 mm'], ['Result', y > 0.01 ? 'Hits the + plate' : 'Makes it through']]; },
  draw: v => { const d = 0.02, L = 0.06, a = K.e * v.V / (d * K.me), u = v.u * 1e7; let path = 'M10 100', hit = false; for (let i = 1; i <= 60; i++) { const x = L * i / 60, y = 0.5 * a * (x / u) ** 2; if (y > 0.01) { hit = true; break; } path += ` L${40 + x / L * 240} ${100 - y / 0.01 * 50}`; } if (!hit) { const yL = 0.5 * a * (L / u) ** 2, vy = a * L / u; path += ` L310 ${100 - (yL + vy / u * 0.012) / 0.01 * 50}`; } return `${SKY}${C.line(40, 50, 280, 50, { w: 6, c: '#ff5a4e' })}${C.line(40, 150, 280, 150, { w: 6, c: '#2bb3ff' })}${C.txt(30, 56, '+', { size: 18, c: '#ff5a4e' })}${C.txt(30, 158, '−', { size: 20, c: '#2bb3ff' })}${C.path(path, { c: '#1b1640', w: 3 })}${C.guy(160, 180, { c: '#ffd84d', s: 0.45, mood: hit ? 'shock' : 'cool' })}`; },
  why: 'The uniform field E = V/d gives a constant force F = eE towards the positive plate — just like gravity on a projectile. The electron keeps its forward speed, so its time between the plates is L/u. Sideways it accelerates: y = ½at². Bigger voltage → bigger a; slower electron → more time to bend.',
  same: [['Inkjet printers', 'Charged ink drops are steered by plates onto the right spot on the paper.'], ['Old TV tubes', 'Electron beams were steered across the screen by changing fields.']]
};

LAB['22'] = {
  q: 'Two charged balloons push each other apart. What happens to the force if you bring them twice as close?',
  hyp: [['It becomes 4 times bigger (inverse square)', 1], ['It doubles', 0], ['It stays the same', 0]],
  ins: [['q1', 'Charge 1', -5, 5, 0.5, 2, 'μC'], ['q2', 'Charge 2', -5, 5, 0.5, 2, 'μC'], ['r', 'Distance apart', 5, 50, 1, 20, 'cm']],
  calc: v => { const F = K.k0 * v.q1 * 1e-6 * v.q2 * 1e-6 / (v.r / 100) ** 2; return [['Force', f2(Math.abs(F)) + ' N ' + (F > 0 ? '(repel)' : F < 0 ? '(attract)' : '')], ['Field from charge 1 at charge 2', f2(Math.abs(K.k0 * v.q1 * 1e-6 / (v.r / 100) ** 2)) + ' N C⁻¹']]; },
  draw: v => { const F = K.k0 * v.q1 * 1e-6 * v.q2 * 1e-6 / (v.r / 100) ** 2, half = v.r * 2.6, x1 = 160 - half, x2 = 160 + half, L = clamp(Math.abs(F) * 2, 0, 60) * Math.sign(F), col = q => q > 0 ? '#ff5a4e' : q < 0 ? '#2bb3ff' : '#ccc'; return `${SKY}${C.ball(x1, 100, 20, col(v.q1))}${C.ball(x2, 100, 20, col(v.q2))}${C.txt(x1, 106, v.q1 > 0 ? '+' : v.q1 < 0 ? '−' : '0', { size: 18, c: '#fff' })}${C.txt(x2, 106, v.q2 > 0 ? '+' : v.q2 < 0 ? '−' : '0', { size: 18, c: '#fff' })}${Math.abs(L) > 2 ? C.arrow(x1 - Math.sign(L) * 22, 100, x1 - Math.sign(L) * 22 - L, 100) + C.arrow(x2 + Math.sign(L) * 22, 100, x2 + Math.sign(L) * 22 + L, 100) : ''}${C.txt(160, 160, 'r = ' + v.r + ' cm', { size: 13 })}`; },
  why: 'Coulomb\'s law: F = kQq/r². Halve the distance → r² is ¼ as big → force is 4 times bigger. Like charges repel, unlike charges attract. The same inverse-square shape as gravity — but electric forces can push as well as pull.',
  same: [['Atoms', 'Electrons are held to the nucleus by Coulomb attraction.'], ['Static cling', 'Clothes from the dryer stick because rubbing left them with opposite charges.']]
};

LAB['23'] = {
  q: 'How can a camera\'s tiny battery make such a bright flash?',
  hyp: [['A capacitor charges slowly, then dumps its energy in a very short time', 1], ['The battery explodes a little', 0], ['The flash bulb stores light', 0]],
  ins: [['C', 'Capacitance', 50, 500, 10, 200, 'μF'], ['V', 'Charging voltage', 50, 350, 10, 300, 'V'], ['R', 'Flash-tube resistance', 1, 20, 1, 5, 'Ω']],
  calc: v => { const E = 0.5 * v.C * 1e-6 * v.V ** 2, tau = v.R * v.C * 1e-6; return [['Energy stored', f2(E) + ' J'], ['Time constant RC', f2(tau * 1000) + ' ms'], ['Average flash power ≈ E / RC', f2(E / tau) + ' W']]; },
  draw: v => { const tau = v.R * v.C * 1e-6, tmax = 0.01; let d = ''; for (let i = 0; i <= 80; i++) { const t = tmax * i / 80; d += `${i ? 'L' : 'M'}${40 + i * 3.3} ${170 - 130 * (v.V / 350) * Math.exp(-t / tau)}`; } return `${SKY}${C.line(40, 172, 310, 172, { w: 1.5 })}${C.line(40, 172, 40, 25, { w: 1.5 })}${C.path(d, { c: '#ff5a4e', w: 3 })}${C.line(40 + tau / tmax * 264, 172, 40 + tau / tmax * 264, 40, { dash: 1, c: '#2bb3ff' })}${C.txt(40 + clamp(tau / tmax * 264, 10, 250), 190, 'RC', { size: 11 })}${C.txt(280, 190, '10 ms', { size: 11 })}${C.txt(18, 30, 'V', { size: 12 })}${C.star(270, 60, 20 + clamp(0.5 * v.C * 1e-6 * v.V ** 2 / tau / 200, 0, 25))}`; },
  why: 'A battery can only give a small current, so it charges the capacitor slowly over a few seconds (energy = ½CV²). The flash tube has low resistance, so the capacitor discharges with a tiny time constant RC — the same energy released in milliseconds means huge power.',
  same: [['Defibrillators', 'A capacitor charged to thousands of volts delivers a short, strong pulse to the heart.'], ['Laser fusion experiments', 'Giant capacitor banks charge for minutes and release megajoules in microseconds.']]
};

LAB['24'] = {
  q: 'Why does a wire carrying current jump when it sits between the poles of a magnet?',
  hyp: [['A current in a magnetic field feels a force F = BIL', 1], ['The magnet heats the wire', 0], ['Electricity is attracted to the north pole', 0]],
  ins: [['B', 'Magnetic flux density', 0.05, 1, 0.05, 0.3, 'T'], ['I', 'Current', -10, 10, 0.5, 4, 'A'], ['th', 'Angle between wire and field', 0, 90, 5, 90, '°']],
  calc: v => { const F = v.B * v.I * 0.1 * Math.sin(v.th * Math.PI / 180); return [['Force on 10 cm of wire', f2(Math.abs(F)) + ' N'], ['Direction', F > 0 ? 'up' : F < 0 ? 'down' : 'no force']]; },
  draw: v => { const F = v.B * v.I * 0.1 * Math.sin(v.th * Math.PI / 180); return `${SKY}<rect x="20" y="60" width="60" height="80" fill="#ff5a4e" stroke="#1b1640" stroke-width="2"/><rect x="240" y="60" width="60" height="80" fill="#2bb3ff" stroke="#1b1640" stroke-width="2"/>${C.txt(50, 106, 'N', { size: 18, c: '#fff' })}${C.txt(270, 106, 'S', { size: 18, c: '#fff' })}${[75, 100, 125].map(y => C.arrow(85, y, 235, y, { c: '#b48cff', w: 1.5 })).join('')}<g transform="rotate(${90 - v.th} 160 100)"><circle cx="160" cy="100" r="12" fill="#ffd84d" stroke="#1b1640" stroke-width="2.5"/>${v.I > 0 ? '<circle cx="160" cy="100" r="3" fill="#1b1640"/>' : v.I < 0 ? C.path('M153 93 L167 107 M167 93 L153 107', { w: 2.5 }) : ''}</g>${Math.abs(F) > 0.001 ? C.arrow(160, 100 - Math.sign(F) * 16, 160, 100 - Math.sign(F) * (16 + clamp(Math.abs(F) * 120, 8, 70)), { c: '#ff5a4e', w: 4, label: 'F', dx: 14 }) : ''}${C.txt(160, 192, '• = current out of page, × = into page', { size: 11 })}`; },
  why: 'The magnet\'s field and the wire\'s own circular field combine: stronger on one side, weaker on the other, so the wire is pushed. F = BIL sin θ — biggest when the wire is perpendicular to the field, zero when parallel. Reverse the current and the force reverses (Fleming\'s left-hand rule).',
  same: [['Electric motors', 'Coils in a magnetic field feel forces on opposite sides that make them turn.'], ['Loudspeakers', 'A changing current in a coil in a magnet makes a changing force that vibrates the cone.']]
};

LAB['25'] = {
  q: 'Why do charged particles from the Sun spiral around Earth\'s magnetic field lines (making auroras)?',
  hyp: [['The magnetic force is always sideways, bending them into circles', 1], ['They are pulled straight to the north pole', 0], ['They speed up in the field', 0]],
  ins: [['v', 'Electron speed', 1, 10, 0.5, 4, '× 10⁶ m s⁻¹'], ['B', 'Flux density', 0.2, 3, 0.1, 1, 'mT']],
  calc: v => { const r = K.me * v.v * 1e6 / (K.e * v.B * 1e-3); return [['Radius of circle', f2(r * 100) + ' cm'], ['Time for one circle', f2(2 * Math.PI * K.me / (K.e * v.B * 1e-3) * 1e9) + ' ns'], ['Work done by field', '0 J (speed never changes)']]; },
  draw: v => { const r = K.me * v.v * 1e6 / (K.e * v.B * 1e-3) * 100, R = clamp(r * 4, 8, 90); let s = SKY; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) s += C.txt(30 + i * 52, 35 + j * 45, '×', { size: 14, c: '#b48cff' }); return s + `<circle cx="160" cy="100" r="${R}" fill="none" stroke="#2bb3ff" stroke-width="3" stroke-dasharray="6 4"/>${C.ball(160 + R, 100, 7, '#2bb3ff')}${C.arrow(160 + R, 100, 160 + R, 70, { label: 'v', dx: 12 })}${C.arrow(160 + R - 8, 100, 160 + R - 35, 100, { c: '#ff5a4e', label: 'F', dy: 16 })}`; },
  why: 'F = BQv acts at right angles to the velocity, so it changes direction but never speed: uniform circular motion with r = mv/(BQ). Faster particles make bigger circles; stronger fields make tighter ones. Moving along a field line too, they spiral — down to the poles, where they hit the air and make it glow.',
  same: [['Mass spectrometers', 'Ions of different mass curve by different amounts, so they can be identified.'], ['Particle accelerators', 'Huge magnets bend particle beams into rings many kilometres around.']]
};

LAB['26'] = {
  q: 'Push a magnet into a coil and a meter flicks. What makes the flick bigger?',
  hyp: [['A faster change in flux linkage (faster magnet, more turns)', 1], ['A heavier magnet', 0], ['Holding the magnet still inside', 0]],
  ins: [['s', 'Magnet speed', 0, 3, 0.05, 1, 'm s⁻¹'], ['N', 'Number of turns', 10, 500, 10, 100, '']],
  calc: v => { const dphi = 2e-4, dt = 0.05 / Math.max(v.s, 1e-6); const E = v.s ? v.N * dphi / dt : 0; return [['Induced e.m.f.', f2(E) + ' V'], ['Time to enter coil', v.s ? f2(dt) + ' s' : '—'], ['Flux change', '2 × 10⁻⁴ Wb (assumed)']]; },
  draw: v => { const E = v.s ? v.N * 2e-4 * v.s / 0.05 : 0, ang = clamp(E * 25, 0, 70); return `${SKY}<rect x="${60 - v.s * 10}" y="88" width="70" height="24" fill="#ff5a4e" stroke="#1b1640" stroke-width="2"/>${C.txt(80 - v.s * 10, 105, 'N', { size: 13, c: '#fff' })}${Array.from({ length: clamp(Math.round(v.N / 50) + 2, 2, 12) }, (_, i) => `<ellipse cx="${160 + i * 9}" cy="100" rx="6" ry="34" fill="none" stroke="#d9822b" stroke-width="3"/>`).join('')}${v.s ? C.arrow(140 - v.s * 10, 75, 160 - v.s * 10, 75) : ''}<path d="M240 170 A40 40 0 0 1 300 170" fill="none" stroke="#1b1640" stroke-width="2"/>${C.line(270, 170, 270 + 38 * Math.sin(ang * Math.PI / 180), 170 - 38 * Math.cos(ang * Math.PI / 180), { c: '#ff5a4e', w: 3 })}${C.txt(270, 190, 'meter', { size: 11 })}`; },
  why: 'Faraday\'s law: induced e.m.f. = rate of change of flux linkage = NΔΦ/Δt. A faster magnet changes the flux in less time; more turns multiply the effect. A still magnet gives zero — nothing is changing. Lenz\'s law: the induced current makes a pole that opposes the magnet, so you must do work.',
  same: [['Bicycle dynamos', 'Pedal faster and the lights get brighter.'], ['Wireless phone chargers', 'A changing current in the pad\'s coil changes the flux through the phone\'s coil.']]
};

LAB['27'] = {
  q: 'Mains is called "230 V", but the voltage actually swings to about 325 V. Why the difference?',
  hyp: [['230 V is the r.m.s. value — the equivalent steady d.c.', 1], ['230 V is the average value', 0], ['The labels are wrong', 0]],
  ins: [['V0', 'Peak voltage', 10, 400, 5, 325, 'V'], ['f', 'Frequency', 10, 100, 5, 50, 'Hz']],
  calc: v => [['r.m.s. voltage', f2(v.V0 / Math.SQRT2) + ' V'], ['Mean power in 50 Ω', f2(v.V0 ** 2 / 2 / 50) + ' W'], ['Period', f2(1000 / v.f) + ' ms']],
  draw: v => { let d = ''; for (let i = 0; i <= 120; i++) { const t = i / 120 * 0.04; d += `${i ? 'L' : 'M'}${20 + i * 2.4} ${100 - v.V0 / 5 * Math.sin(2 * Math.PI * v.f * t)}`; } const yr = 100 - v.V0 / Math.SQRT2 / 5; return `${SKY}${C.line(20, 100, 310, 100, { w: 1.5 })}${C.path(d, { c: '#ff5a4e', w: 2.5 })}${C.line(20, yr, 310, yr, { c: '#2bb3ff', dash: 1 })}${C.txt(300, yr - 5, 'rms', { size: 11, c: '#2bb3ff', a: 'end' })}${C.txt(160, 192, '40 ms shown', { size: 11 })}`; },
  why: 'An alternating voltage spends most of its time below its peak, and its average is zero. The r.m.s. value is the steady d.c. voltage that would deliver the same average power to a resistor. For a sine wave, V_rms = V₀/√2 ≈ 0.707 V₀, so 325 V peak ↔ 230 V r.m.s.',
  same: [['Speaker power ratings', 'Audio amplifiers quote r.m.s. power for a fair comparison.'], ['Your electricity bill', 'Energy is calculated from r.m.s. values — the "effective" voltage and current.']]
};

LAB['28'] = {
  q: 'Bright red light can\'t knock electrons out of zinc, but dim ultraviolet can. How?',
  hyp: [['Each electron absorbs ONE photon; only high-frequency photons have enough energy', 1], ['Red light is too slow', 0], ['Brighter light should always work eventually', 0]],
  ins: [['lam', 'Wavelength', 150, 750, 5, 500, 'nm'], ['inten', 'Brightness', 1, 10, 1, 5, ''], ['phi', 'Work function of metal', 1.8, 5, 0.1, 4.3, 'eV']],
  calc: v => { const Ep = 1240 / v.lam, Ek = Ep - v.phi; return [['Photon energy', f2(Ep) + ' eV'], ['Max KE of electrons', Ek > 0 ? f2(Ek) + ' eV' : 'no electrons'], ['Electrons per second', Ek > 0 ? '∝ brightness: ' + v.inten * 10 : '0, however bright']]; },
  draw: v => { const Ek = 1240 / v.lam - v.phi, col = wlColor(v.lam); let s = `${SKY}${C.box(20, 150, 280, 30, '#c9c9d9', 'metal (Φ = ' + v.phi + ' eV)')}`; for (let i = 0; i < v.inten; i++) s += `<g transform="translate(${10 + i * 24} 8) rotate(50)">${C.wave(0, 0, 150, 5, 150 / (v.lam / 40), col, 2)}</g>`; if (Ek > 0) for (let i = 0; i < v.inten; i++) { const x = 160 + i * 14; s += `${C.ball(x, 140 - Ek * 15, 5, '#2bb3ff')}${C.line(x, 148, x, 148 - Ek * 15, { c: '#2bb3ff', w: 1.5, dash: 1 })}`; } return s + `${C.guy(275, 90, { c: '#ffd84d', s: 0.6, mood: Ek > 0 ? 'happy' : 'sad' })}${C.txt(80, 196, v.lam < 380 ? 'ultraviolet' : v.lam > 700 ? 'infrared' : 'visible', { size: 11 })}`; },
  why: 'Light arrives as photons, E = hf = hc/λ. One photon gives all its energy to one electron. If hf is less than the work function Φ, no electron escapes — more photons (brighter light) don\'t help. Above the threshold: KE_max = hf − Φ, and brighter light just frees more electrons per second.',
  same: [['Solar cells', 'Each absorbed photon above a threshold energy frees one electron to make current.'], ['Sunburn from UV, not visible light', 'Single UV photons carry enough energy to damage molecules in skin; visible photons don\'t.']]
};

LAB['29'] = {
  q: 'How can scientists tell a bone is 10 000 years old from the carbon inside it?',
  hyp: [['Carbon-14 halves every 5730 years — the fraction left gives the age', 1], ['Old bones are heavier', 0], ['Carbon-14 decays at random so dating is impossible', 0]],
  ins: [['t', 'Time since death', 0, 40000, 100, 10000, 'years'], ['th', 'Half-life', 1000, 10000, 10, 5730, 'years']],
  calc: v => { const fr = Math.pow(0.5, v.t / v.th); return [['Carbon-14 remaining', f2(fr * 100) + '%'], ['Half-lives passed', f2(v.t / v.th)], ['Decay constant λ', f2(Math.LN2 / v.th) + ' per year']]; },
  draw: v => { const fr = Math.pow(0.5, v.t / v.th); let s = SKY; const keep = Math.round(fr * 100); let rng = 7; const order = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 37 + 11) % 101) - ((b * 37 + 11) % 101)); const alive = new Set(order.slice(0, keep)); for (let i = 0; i < 100; i++) { const x = 25 + (i % 10) * 15, y = 30 + Math.floor(i / 10) * 15; s += `<circle cx="${x}" cy="${y}" r="5" fill="${alive.has(i) ? '#3ee0a8' : '#ddd'}" stroke="#1b1640" stroke-width="1"/>`; } let d = ''; for (let i = 0; i <= 60; i++) { const t = 40000 * i / 60; d += `${i ? 'L' : 'M'}${185 + i * 2.1} ${175 - 140 * Math.pow(0.5, t / v.th)}`; } return s + `${C.line(185, 176, 312, 176, { w: 1.5 })}${C.line(185, 176, 185, 30, { w: 1.5 })}${C.path(d, { c: '#ff5a4e', w: 2.5 })}<circle cx="${185 + v.t / 40000 * 126}" cy="${175 - 140 * fr}" r="5" fill="#2bb3ff" stroke="#1b1640" stroke-width="1.5"/>${C.txt(100, 192, keep + ' of 100 nuclei left', { size: 12 })}`; },
  why: 'You can\'t predict when one nucleus will decay, but huge numbers decay exponentially: N = N₀e^(−λt). Living things keep topping up carbon-14; after death, it just decays. Measure the fraction left, then t = ln(N₀/N)/λ. After 10 000 years about 30% remains.',
  same: [['Medical tracers', 'Technetium-99m (half-life 6 h) is gone from the body within a couple of days.'], ['Dating rocks', 'Uranium–lead decay (half-life billions of years) dates the oldest rocks on Earth.']]
};

LAB['30'] = {
  q: 'Why do bones show up white on an X-ray but muscle looks dark?',
  hyp: [['Bone absorbs (attenuates) X-rays much more than soft tissue', 1], ['Bones glow under X-rays', 0], ['Muscle reflects X-rays', 0]],
  ins: [['xt', 'Soft tissue thickness', 1, 15, 0.5, 6, 'cm'], ['xb', 'Bone thickness', 0, 5, 0.1, 2, 'cm']],
  calc: v => { const tt = Math.exp(-0.2 * v.xt), tb = Math.exp(-0.2 * v.xt - 1.5 * v.xb); return [['Through tissue only', f2(tt * 100) + '% gets through'], ['Through tissue + bone', f2(tb * 100) + '% gets through'], ['Contrast ratio', f2(tt / tb) + ' : 1']]; },
  draw: v => { const tt = Math.exp(-0.2 * v.xt), tb = Math.exp(-0.2 * v.xt - 1.5 * v.xb), g = x => Math.round(255 * (1 - x)); return `${SKY}${C.box(20, 70, 30, 60, '#ccc', 'X')}${[80, 100, 120].map(y => C.arrow(55, y, 110, y, { c: '#b48cff', w: 2 })).join('')}<rect x="115" y="40" width="${v.xt * 7}" height="120" rx="10" fill="#ffb3a0" stroke="#1b1640" stroke-width="2"/><rect x="${115 + v.xt * 3.5 - v.xb * 5}" y="80" width="${Math.max(v.xb * 10, 0.1)}" height="40" fill="#fff" stroke="#1b1640" stroke-width="2"/><rect x="260" y="40" width="40" height="120" fill="rgb(${g(tt)},${g(tt)},${g(tt)})" stroke="#1b1640" stroke-width="2"/><rect x="260" y="80" width="40" height="40" fill="rgb(${g(tb)},${g(tb)},${g(tb)})"/>${C.txt(280, 180, 'image', { size: 11 })}`; },
  why: 'X-ray intensity falls exponentially through matter: I = I₀e^(−μx). Bone (calcium, high density) has a much larger attenuation coefficient μ than soft tissue, so far fewer X-rays pass through it. The detector stays bright (unexposed) behind bone, which shows as white. (μ values here are illustrative.)',
  same: [['Airport scanners', 'Dense metal objects block X-rays and stand out in luggage scans.'], ['CT scans', 'Many X-ray attenuation measurements from different angles build a 3D image.']]
};

LAB['31'] = {
  q: 'Why are some stars red and others blue — and why can a cool red star outshine the Sun?',
  hyp: [['Colour shows temperature (Wien); brightness also depends on size (L = 4πσr²T⁴)', 1], ['Red stars are closer', 0], ['Blue stars are always the biggest', 0]],
  ins: [['T', 'Surface temperature', 2500, 30000, 100, 5800, 'K'], ['r', 'Radius (Sun = 1)', 0.1, 100, 0.1, 1, '× Sun']],
  calc: v => { const lam = 2.9e-3 / v.T, L = v.r * v.r * (v.T / 5800) ** 4; return [['Peak wavelength', f2(lam * 1e9) + ' nm'], ['Luminosity', f2(L) + ' × Sun'], ['Colour', v.T < 3700 ? 'red' : v.T < 5200 ? 'orange' : v.T < 6000 ? 'yellow-white' : v.T < 7500 ? 'white' : 'blue-white']]; },
  draw: v => { const R = clamp(8 + Math.log10(v.r * 10 + 1) * 30, 6, 80), col = tempColor(v.T); return `<rect width="320" height="200" fill="#1f1a5c"/>${C.star(30, 30, 4, '#fff')}${C.star(290, 170, 3, '#fff')}<circle cx="110" cy="100" r="${R + 14}" fill="${col}" opacity=".25"/><circle cx="110" cy="100" r="${R}" fill="${col}" stroke="#fff" stroke-width="1.5"/> <circle cx="260" cy="100" r="${8 + Math.log10(11) * 30}" fill="${tempColor(5800)}" opacity=".9"/>${C.txt(260, 160, 'Sun', { size: 12, c: '#fff' })}${C.txt(110, 192, v.T + ' K', { size: 12, c: '#fff' })}`; },
  why: 'Wien\'s law: λ_max = 2.9 × 10⁻³/T — hotter stars peak at shorter (bluer) wavelengths. Stefan–Boltzmann: L = 4πσr²T⁴. A red giant is cool, but its huge radius gives it an enormous surface area, so it can be hundreds of times more luminous than the Sun.',
  same: [['Hot metal', 'A heated poker glows red, then orange, then white as it gets hotter.'], ['Thermal cameras', 'Your body (≈310 K) peaks in infrared at about 9 μm — invisible, but cameras see it.']]
};

LAB['p1'] = {
  q: 'Why do physics teachers make you time 20 swings of a pendulum instead of just one?',
  hyp: [['Your reaction-time error is spread over many swings, so the % uncertainty is smaller', 1], ['The pendulum swings more accurately after 20', 0], ['It makes no difference', 0]],
  ins: [['n', 'Number of swings timed', 1, 30, 1, 1, ''], ['L', 'Pendulum length', 0.2, 2, 0.1, 0.8, 'm'], ['rt', 'Your reaction-time error', 0.1, 0.5, 0.05, 0.2, 's']],
  calc: v => { const T = 2 * Math.PI * Math.sqrt(v.L / K.g); return [['% uncertainty in T', f2(v.rt / (v.n * T) * 100) + '%'], ['% uncertainty in g (∝ 1/T²)', f2(2 * v.rt / (v.n * T) * 100) + '%'], ['Period T', f2(T) + ' s']]; },
  draw: v => { const T = 2 * Math.PI * Math.sqrt(v.L / K.g), p = v.rt / (v.n * T) * 100; return `${SKY}${C.line(80, 10, 80, 20, { w: 5 })}${C.line(80, 20, 80 + 40, 20 + v.L * 70, { w: 2 })}${C.ball(120, 26 + v.L * 70, 10, '#ff5a4e')}<rect x="170" y="${180 - clamp(p * 4, 2, 160)}" width="40" height="${clamp(p * 4, 2, 160)}" fill="${p > 5 ? '#ff5a4e' : '#3ee0a8'}"/>${C.txt(190, 195, '% unc', { size: 11 })}${C.guy(270, 140, { c: '#ffd84d', s: 0.8, mood: p > 5 ? 'shock' : 'cool' })}`; },
  why: 'Your reaction time adds roughly the same absolute uncertainty (about 0.2 s) whether you time 1 swing or 20. Timing 20 swings makes the measured time 20 times bigger, so the percentage uncertainty is 20 times smaller. And because g ∝ 1/T², the percentage uncertainty in g is double that in T.',
  same: [['Measuring paper thickness', 'Measure a stack of 100 sheets and divide by 100 — far more precise than one sheet.'], ['Wavelength from many fringes', 'Measure across 10 fringes, then divide, to shrink the % uncertainty.']]
};

LAB['p2'] = {
  q: 'Your data makes a curve. How do you discover the hidden power n in y = axⁿ?',
  hyp: [['Plot lg y against lg x — it becomes a straight line with gradient n', 1], ['Plot y against x and measure the curve\'s length', 0], ['You can\'t — only straight lines can be analysed', 0]],
  ins: [['n', 'Hidden power n', -2, 3, 0.5, 2, ''], ['a', 'Constant a', 0.5, 5, 0.5, 2, '']],
  calc: v => [['Gradient of lg y vs lg x', f2(v.n)], ['Intercept (lg a)', f2(Math.log10(v.a))], ['So y =', v.a + ' x^' + v.n]],
  draw: v => { let c1 = '', c2 = ''; const xs = [1, 2, 3, 4, 5, 6, 7, 8]; const ys = xs.map(x => v.a * Math.pow(x, v.n)), ymax = Math.max(...ys), ymin = Math.min(...ys); xs.forEach((x, i) => { c1 += `<circle cx="${20 + x * 16}" cy="${170 - (ys[i] - Math.min(0, ymin)) / (ymax - Math.min(0, ymin) || 1) * 140}" r="3.5" fill="#ff5a4e"/>`; const lx = Math.log10(x), ly = Math.log10(ys[i]); c2 += `<circle cx="${180 + lx / 0.9 * 120}" cy="${100 - ly * 22}" r="3.5" fill="#2bb3ff"/>`; }); return `${SKY}${C.line(20, 172, 155, 172, { w: 1.5 })}${C.line(20, 172, 20, 25, { w: 1.5 })}${C.line(180, 172, 310, 172, { w: 1.5 })}${C.line(180, 172, 180, 25, { w: 1.5 })}${c1}${c2}${C.line(180, 100 - Math.log10(v.a) * 22, 300, 100 - (Math.log10(v.a) + v.n * 0.9) * 22, { c: '#2bb3ff', w: 1.5, dash: 1 })}${C.txt(88, 192, 'y vs x', { size: 11 })}${C.txt(245, 192, 'lg y vs lg x', { size: 11 })}`; },
  why: 'Take logs of y = axⁿ: lg y = n lg x + lg a. That\'s y = mx + c with gradient n and intercept lg a. Any power law becomes a straight line on a log–log plot, so you can read n straight off the gradient (and use worst-fit lines for its uncertainty).',
  same: [['Kepler\'s third law', 'Plot lg T against lg r for planets: gradient 1.5, so T² ∝ r³.'], ['Exponential decay', 'For y = ae^(kx), plot ln y against x instead — gradient k.']]
};
