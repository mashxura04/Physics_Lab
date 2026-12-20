/* Fields & electromagnetism: chapters 21, 22, 24–27 */
CH.push({
  id: '21', n: '21', ord: 21, sec: 'fields', lvl: 'A', title: 'Uniform electric fields',
  tag: 'Electric field strength, uniform fields between plates and forces on charges.',
  book: ['21.1 Attraction & repulsion', '21.2 Concept of a field', '21.3 Electric field strength', '21.4 Force on a charge'],
  learn: [
    ['Electric fields', 'A region where a charge feels a force. Field lines point from + to − and show the direction of force on a positive charge.'],
    ['Field strength', 'E = F/Q: force per unit positive charge (N C⁻¹ or V m⁻¹). Between parallel plates the field is uniform: E = V/d.'],
    ['Force on a charge', 'F = QE. An electron (negative) feels a force opposite to the field lines.'],
    ['Charged particles between plates', 'A charge entering perpendicular to a uniform field follows a parabola — just like a projectile, with the electric force replacing gravity.'],
    ['Work done', 'Moving charge Q through p.d. V transfers energy QV. An electron accelerated through 1 V gains 1 electronvolt (1 eV = 1.60 × 10⁻¹⁹ J).']
  ],
  eq: [['E = F / Q', 'electric field strength'], ['E = ΔV / Δd', 'uniform field between plates'], ['F = QE', 'force on a charge'], ['W = QV, ½mv² = QV', 'energy gained crossing a p.d.']],
  tip: 'V m⁻¹ and N C⁻¹ are the same unit — useful for unit-check questions.',
  life: [
    ['Inkjet printers', 'Charged ink droplets are steered by electric fields between plates onto the paper.'],
    ['Old TV tubes', 'Electron beams were accelerated by high voltage and deflected to paint pictures on the screen.'],
    ['Lightning', 'When the electric field between cloud and ground gets strong enough (about 3 MV m⁻¹ in dry air), air breaks down and conducts.']
  ],
  comic: [
    P(`${C.line(40, 40, 280, 40, { w: 6, c: '#ff5a4e' })}${C.line(40, 170, 280, 170, { w: 6, c: '#2bb3ff' })}${[70, 130, 190, 250].map(x => C.arrow(x, 50, x, 160, { w: 2 })).join('')}${C.txt(20, 46, '+', { size: 20, c: '#ff5a4e' })}${C.txt(20, 176, '−', { size: 22, c: '#2bb3ff' })}${C.guy(160, 108, { c: '#ffd84d', mood: 'cool', s: 0.7 })}`, 'Between parallel plates: evenly spaced, parallel field lines — a uniform field.'),
    P(`${C.line(30, 40, 290, 40, { w: 6, c: '#ff5a4e' })}${C.line(30, 170, 290, 170, { w: 6, c: '#2bb3ff' })}${C.path('M20 105 Q180 105 290 50', { c: '#1b1640', w: 2, dash: 1 })}${C.guy(40, 105, { c: '#2bb3ff', mood: 'shock', s: 0.55 })}${C.say(120, 110, 'I am an electron and + is SO attractive.', { n: 18 })}`, 'A charge crossing the field curves like a projectile.')
  ],
  gen: [
    () => { const V = R(100, 5000, 100), d = R(1, 20); return Q(`Parallel plates ${d} cm apart have a p.d. of ${V} V. What is the field strength between them?`, V / (d / 100), 'V m⁻¹', `E = V/d = ${V}/${d / 100} = ${sf(V / (d / 100))} V m⁻¹.`, [V / d, V * d / 100]); },
    () => { const E = R(1, 50) * 1000; return Q(`What force acts on an electron in a field of ${sf(E)} N C⁻¹?`, E * K.e, 'N', `F = QE = 1.60×10⁻¹⁹ × ${sf(E)} = ${sf(E * K.e)} N.`, [E / K.e, E * K.me]); },
    () => { const V = R(100, 5000, 100); const v = Math.sqrt(2 * K.e * V / K.me); return Q(`An electron is accelerated from rest through ${V} V. What speed does it reach? (mₑ = 9.11 × 10⁻³¹ kg)`, v, 'm s⁻¹', `½mv² = eV → v = √(2eV/m) = ${sf(v)} m s⁻¹.`, [Math.sqrt(K.e * V / K.me), 2 * K.e * V / K.me / 1e7]); },
    () => { const V = R(10, 1000, 10); return Q(`How much energy (in joules) does a proton gain moving through a p.d. of ${V} V?`, K.e * V, 'J', `W = QV = 1.60×10⁻¹⁹ × ${V} = ${sf(K.e * V)} J (= ${V} eV).`, [V / K.e, K.e * V * 1000]); },
    () => { const m = R(1, 9) * 1e-15, E = R(1, 9) * 1e4; const n = Math.round(m * K.g / (E * K.e)); const mm = n * E * K.e / K.g; return Q(`An oil drop of mass ${sf(mm)} kg is held stationary between plates with field ${sf(E)} N C⁻¹ . What is the size of its charge? (g = 9.81 m s⁻²)`, mm * K.g / E, 'C', `QE = mg → Q = mg/E = ${sf(mm * K.g / E)} C (= ${n}e).`, [mm / E, mm * K.g * E]); }
  ],
  mcq: [
    M('The direction of an electric field is the direction of force on…', 'A positive charge', ['A negative charge', 'A neutron', 'An electron'], 'Convention.'),
    M('The field between two parallel plates is…', 'Uniform (except at the edges)', ['Radial', 'Zero', 'Strongest at the centre'], 'Equal spacing of field lines.'),
    M('V m⁻¹ is equivalent to…', 'N C⁻¹', ['J C⁻¹', 'N m', 'C V⁻¹'], 'E = V/d = F/Q.'),
    M('An electron moving between parallel plates (perpendicular to the field) follows…', 'A parabola', ['A circle', 'A straight line', 'A spiral'], 'Constant force, like gravity on a projectile.'),
    M('If the plate separation is halved at constant p.d., the field strength…', 'Doubles', ['Halves', 'Stays the same', 'Quadruples'], 'E = V/d.'),
    M('One electronvolt is…', '1.60 × 10⁻¹⁹ J', ['1 J', '1.60 × 10⁻¹⁹ C', '9.11 × 10⁻³¹ J'], 'Energy gained by e through 1 V.')
  ],
  yt: ytSet('uniform electric field parallel plates', [YT('Millikan oil drop experiment', 'Millikan oil drop experiment explained', 'Classic experiment')]),
  exp: [
    ['Deflection tube', 'In a vacuum deflection tube, an electron beam passes between plates and curves visibly towards the positive plate on a fluorescent screen.', 'electron deflection tube electric field'],
    ['Semolina field lines', 'Sprinkle semolina on oil between two electrodes at high voltage; the grains line up along the field lines.', 'electric field lines semolina castor oil']
  ],
  story: ['Millikan\'s floating oil drops', 'From 1909 Robert Millikan balanced tiny charged oil drops between plates, adjusting the voltage until they hovered. Every charge he found was a whole-number multiple of one tiny value — the charge on a single electron.']
});

CH.push({
  id: '22', n: '22', ord: 22, sec: 'fields', lvl: 'A', title: 'Coulomb\'s law',
  tag: 'Forces between point charges, radial fields, electric potential and comparing with gravity.',
  book: ['22.1 Electric fields', '22.2 Coulomb\'s law', '22.3 Radial field strength', '22.4 Electric potential', '22.5 Gravitational vs electric'],
  learn: [
    ['Coulomb\'s law', 'F = Qq/(4πε₀r²). Like charges repel, unlike attract. Another inverse square law, like gravity.'],
    ['Radial field', 'Around a point charge E = Q/(4πε₀r²). Outside a charged sphere, act as if all charge is at the centre.'],
    ['Electric potential', 'V = Q/(4πε₀r): work done per unit positive charge bringing it from infinity. Positive near positive charges, negative near negative ones.'],
    ['Potential energy and gradient', 'Electric potential energy = Qq/(4πε₀r). Field strength equals the negative potential gradient: E = −ΔV/Δr.'],
    ['Comparing with gravity', 'Both are inverse square. Gravity only attracts and is incredibly weak — between two protons the electric force is about 10³⁶ times larger.']
  ],
  eq: [['F = Qq / 4πε₀r²', 'Coulomb\'s law'], ['E = Q / 4πε₀r²', 'radial field strength'], ['V = Q / 4πε₀r', 'electric potential'], ['Eₚ = Qq / 4πε₀r', 'electric potential energy'], ['1/4πε₀ = 8.99 × 10⁹ N m² C⁻²', 'the constant']],
  tip: 'Don\'t mix up E (∝ 1/r²) and V (∝ 1/r). Halving r gives 4× the field but only 2× the potential.',
  life: [
    ['Static cling', 'Clothes rubbing together in a dryer swap electrons; opposite charges attract and they stick.'],
    ['Photocopiers and laser printers', 'Charged drums attract toner powder only where the image should be.'],
    ['Why atoms hold together', 'The Coulomb attraction between electrons and the nucleus keeps atoms together — and chemistry happening.']
  ],
  comic: [
    P(`${C.ball(100, 100, 24, '#ff5a4e')}${C.ball(220, 100, 24, '#ff5a4e')}${C.txt(100, 106, '+', { size: 22, c: '#fff' })}${C.txt(220, 106, '+', { size: 22, c: '#fff' })}${C.arrow(70, 100, 25, 100)}${C.arrow(250, 100, 295, 100)}${C.say(80, 14, 'Like charges? Get away from me!', { n: 20 })}`, 'Like charges repel; the force ∝ 1/r².'),
    P(`${C.ball(160, 100, 18, '#2bb3ff')}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = Math.PI * a / 180; return C.arrow(160 + 80 * Math.cos(r), 100 + 80 * Math.sin(r), 160 + 26 * Math.cos(r), 100 + 26 * Math.sin(r), { w: 2 }); }).join('')}${C.txt(160, 106, '−', { size: 22, c: '#fff' })}${C.guy(40, 160, { c: '#ffd84d', mood: 'think', s: 0.7 })}`, 'Field lines point INTO a negative charge — radially.')
  ],
  gen: [
    () => { const q1 = R(1, 9), q2 = R(1, 9), r = R(1, 20) / 100; const F = K.k0 * q1 * 1e-6 * q2 * 1e-6 / (r * r); return Q(`Two charges of ${q1} μC and ${q2} μC are ${sf(r * 100)} cm apart. What is the force between them?`, F, 'N', `F = kQq/r² = 8.99×10⁹ × ${q1}×10⁻⁶ × ${q2}×10⁻⁶ / ${sf(r)}² = ${sf(F)} N.`, [K.k0 * q1 * 1e-6 * q2 * 1e-6 / r, F / 100]); },
    () => { const Q_ = R(1, 50), r = R(5, 100) / 100; return Q(`What is the electric field strength ${sf(r * 100)} cm from a ${Q_} nC point charge?`, K.k0 * Q_ * 1e-9 / (r * r), 'N C⁻¹', `E = kQ/r² = 8.99×10⁹ × ${Q_}×10⁻⁹ / ${sf(r)}² = ${sf(K.k0 * Q_ * 1e-9 / (r * r))} N C⁻¹.`, [K.k0 * Q_ * 1e-9 / r, K.k0 * Q_ / (r * r)]); },
    () => { const Q_ = R(1, 50), r = R(5, 100) / 100; return Q(`What is the electric potential ${sf(r * 100)} cm from a ${Q_} nC point charge?`, K.k0 * Q_ * 1e-9 / r, 'V', `V = kQ/r = 8.99×10⁹ × ${Q_}×10⁻⁹ / ${sf(r)} = ${sf(K.k0 * Q_ * 1e-9 / r)} V.`, [K.k0 * Q_ * 1e-9 / (r * r), -K.k0 * Q_ * 1e-9 / r]); },
    () => { const F = R(1, 100), k = pick([2, 3, 4, 0.5]); return Q(`Two charges repel with ${F} N. Their separation is multiplied by ${k}. What is the new force?`, F / (k * k), 'N', `Inverse square: ${F}/${k}² = ${sf(F / (k * k))} N.`, [F / k, F * k]); },
    () => { const r = R(1, 9) * 1e-15; const Fe = K.k0 * K.e * K.e / (r * r); return Q(`Two protons are ${sf(r)} m apart (inside a nucleus). What is the electric repulsion between them?`, Fe, 'N', `F = ke²/r² = 8.99×10⁹ × (1.60×10⁻¹⁹)² / (${sf(r)})² = ${sf(Fe)} N — huge for such tiny particles!`, [K.k0 * K.e / (r * r), K.k0 * K.e * K.e / r]); }
  ],
  mcq: [
    M('If the distance between two charges is halved, the force…', 'Becomes four times bigger', ['Doubles', 'Halves', 'Quarters'], 'F ∝ 1/r².'),
    M('Electric potential at a point near a positive charge is…', 'Positive', ['Negative', 'Zero', 'Infinite'], 'Work must be done to bring + charge closer.'),
    M('Electric field strength equals…', 'Minus the potential gradient', ['The potential', 'Potential × distance', 'The gradient of force'], 'E = −dV/dr.'),
    M('A key difference between gravitational and electric forces is that gravity…', 'Is always attractive', ['Is inverse square', 'Acts at a distance', 'Has a field'], 'Electric forces can repel.'),
    M('Outside a charged conducting sphere, the field acts as if…', 'All the charge were at the centre', ['The charge were on the surface only', 'There were no charge', 'The field is uniform'], 'Point-charge behaviour.'),
    M('Equipotential lines around a point charge are…', 'Concentric circles', ['Straight lines', 'Radial lines', 'Spirals'], 'Equal r → equal V.')
  ],
  yt: ytSet('Coulomb\'s law electric potential radial field', [YT('Electric vs gravitational fields compared', 'gravitational vs electric fields comparison A level', 'Comparison')]),
  exp: [
    ['Charged balloons', 'Hang two rubbed balloons from threads. Measure how far apart they settle as you add charge — a rough check that the force grows as they get closer.', 'charged balloons repel Coulomb law demonstration'],
    ['Van de Graaff generator', 'A Van de Graaff builds up a huge charge on its dome; your hair stands up because each strand gets the same charge and they repel.', 'Van de Graaff hair standing up physics']
  ],
  story: ['Coulomb\'s twisting wire', 'Charles-Augustin de Coulomb, a military engineer, built a sensitive torsion balance in 1785. By measuring how much a fine wire twisted, he showed the force between charged spheres follows an inverse square law.']
});

CH.push({
  id: '24', n: '24', ord: 24, sec: 'fields', lvl: 'A', title: 'Magnetic fields and electromagnetism',
  tag: 'Magnetic fields from currents, force on wires, flux density and forces between currents.',
  book: ['24.1 Representing fields', '24.2 Magnetic force', '24.3 Flux density', '24.4 Measuring B', '24.5 Currents crossing fields', '24.6 Forces between currents', '24.7 SI units', '24.8 Comparing fields'],
  learn: [
    ['Fields from currents', 'A current in a wire makes circular field lines around it (right-hand grip rule). A solenoid makes a field like a bar magnet.'],
    ['Force on a current', 'A current-carrying wire in a magnetic field feels F = BIL sin θ. Fleming\'s left-hand rule: First finger Field, seCond finger Current, thuMb Motion.'],
    ['Magnetic flux density', 'B = F/(IL) when the wire is perpendicular to the field. Unit: tesla (T) — a 1 m wire carrying 1 A feels 1 N in a 1 T field.'],
    ['Forces between currents', 'Parallel wires with currents in the same direction attract; opposite directions repel. Each sits in the other\'s magnetic field.'],
    ['Comparing fields', 'Gravity acts on mass, electric fields on charge, magnetic fields on MOVING charge (currents). Magnetic force is always perpendicular to the motion.']
  ],
  eq: [['F = BIL sin θ', 'force on a current-carrying conductor'], ['B = F / IL', 'definition of the tesla'], ['1 T = 1 N A⁻¹ m⁻¹', 'tesla in base units: kg s⁻² A⁻¹']],
  tip: 'Practise Fleming\'s left-hand rule physically — examiners love direction questions.',
  life: [
    ['Electric motors', 'Coils carrying current in a magnetic field feel forces that make them spin — from fans to electric cars.'],
    ['Loudspeakers', 'A coil attached to a cone sits in a magnet. A changing current makes a changing force, so the cone vibrates and makes sound.'],
    ['MRI scanners', 'Superconducting coils make fields of 1.5–3 T — tens of thousands of times stronger than Earth\'s field.']
  ],
  comic: [
    P(`${C.magnet(20, 88)}${C.magnet(232, 88)}${C.line(160, 30, 160, 170, { w: 6, c: '#ffd84d' })}${C.arrow(160, 60, 160, 40, { label: 'I', dx: 12 })}${C.arrow(170, 100, 220, 100, { c: '#ff5a4e', label: 'F', dy: -10 })}${C.guy(110, 160, { c: '#3ee0a8', mood: 'shock', s: 0.6 })}${C.say(10, 10, 'Current + field = a push!', { n: 16 })}`, 'The motor effect: F = BIL.'),
    P(`<g transform="translate(60 40)"><circle r="16" fill="#fff3a8" stroke="#1b1640" stroke-width="2"/><path d="M-8 -6 L8 6 M8 -6 L-8 6" stroke="#1b1640" stroke-width="3"/></g>${C.txt(60, 82, 'F-field, C-current', { size: 11 })}${C.guy(170, 120, { c: '#ff5a4e', mood: 'cool' })}${C.path('M220 140 L220 60 M220 140 L280 140 M220 140 L250 170', { w: 5, c: '#ff5a4e' })}${C.txt(220, 50, 'Thumb: Motion', { size: 11 })}${C.txt(290, 135, 'First: Field', { size: 11 })}${C.txt(258, 188, 'seCond: Current', { size: 11 })}`, 'Fleming\'s LEFT-hand rule for motors.')
  ],
  gen: [
    () => { const B = R(0.05, 2, 0.05), I = R(0.5, 10, 0.5), L = R(5, 50) / 100; return Q(`A ${L * 100} cm wire carrying ${I} A lies perpendicular to a ${sf(B)} T field. What force acts on it?`, B * I * L, 'N', `F = BIL = ${sf(B)}×${I}×${L} = ${sf(B * I * L)} N.`, [B * I * L * 100, B * I / L]); },
    () => { const F = R(1, 50) / 100, I = R(1, 10), L = R(5, 50) / 100; return Q(`A ${L * 100} cm wire carrying ${I} A perpendicular to a field feels a force of ${F} N. What is B?`, F / (I * L), 'T', `B = F/IL = ${F}/(${I}×${L}) = ${sf(F / (I * L))} T.`, [F * I * L, F / I]); },
    () => { const B = R(0.1, 1, 0.1), I = R(1, 10), L = R(10, 50) / 100, th = pick([30, 45, 60]); const F = B * I * L * Math.sin(th * Math.PI / 180); return Q(`A ${L * 100} cm wire carries ${I} A at ${th}° to a ${sf(B)} T field. What is the force?`, F, 'N', `F = BIL sin θ = ${sf(B)}×${I}×${L}×sin ${th}° = ${sf(F)} N.`, [B * I * L, B * I * L * Math.cos(th * Math.PI / 180)]); }
  ],
  mcq: [
    M('In Fleming\'s left-hand rule, the second finger represents…', 'Current', ['Field', 'Motion', 'Voltage'], 'First = Field, seCond = Current, thuMb = Motion.'),
    M('A wire parallel to a magnetic field experiences…', 'No force', ['Maximum force', 'A force along the wire', 'A force of BIL'], 'sin 0° = 0.'),
    M('Two parallel wires carry currents in the same direction. They…', 'Attract', ['Repel', 'Feel no force', 'Rotate'], 'Each wire is in the other\'s field.'),
    M('The tesla in base units is…', 'kg s⁻² A⁻¹', ['kg m s⁻² A⁻¹', 'kg s⁻¹ A⁻¹', 'N A m'], 'T = N/(A m) = kg m s⁻²/(A m).'),
    M('The field inside a long solenoid is…', 'Strong and nearly uniform', ['Zero', 'Circular', 'Strongest at the ends'], 'Parallel, evenly spaced field lines.'),
    M('Magnetic fields exert forces on…', 'Moving charges', ['All masses', 'Stationary charges', 'Neutral atoms only'], 'F = BQv needs v ≠ 0.')
  ],
  yt: ytSet('magnetic flux density force on current carrying wire Fleming left hand rule', [YT('Build a simple motor', 'homopolar motor battery magnet wire', 'DIY')]),
  exp: [
    ['Current balance', 'Put a magnet on a top-pan balance and clamp a wire through its field. Switch on the current: the balance reading changes by F/g. Plot F against I to find B.', 'measuring magnetic flux density top pan balance experiment'],
    ['Homopolar motor', 'Stick a neodymium magnet on a battery terminal and balance a bent copper wire on top touching the magnet. It spins!', 'homopolar motor how it works']
  ],
  story: ['Ørsted\'s lecture surprise', 'In 1820 Hans Christian Ørsted noticed, during a lecture, that a compass needle moved when he switched on a current nearby. It was the first proof that electricity and magnetism are linked — electromagnetism was born.']
});

CH.push({
  id: '25', n: '25', ord: 25, sec: 'fields', lvl: 'A', title: 'Motion of charged particles',
  tag: 'Charges in magnetic fields, circular paths, velocity selectors, the Hall effect and e/m.',
  book: ['25.1 Observing the force', '25.2 Orbiting charged particles', '25.3 Electric & magnetic fields', '25.4 Hall effect', '25.5 Discovering the electron'],
  learn: [
    ['Force on a moving charge', 'F = BQv sin θ, perpendicular to both v and B. It changes direction but never speed — no work is done.'],
    ['Circular paths', 'Perpendicular to a uniform B field, a charge moves in a circle: BQv = mv²/r so r = mv/(BQ). Faster or heavier particles make bigger circles.'],
    ['Velocity selector', 'Crossed E and B fields: only particles with v = E/B feel zero resultant force and go straight through.'],
    ['Hall effect', 'Current through a thin slice in a B field pushes charges to one side, creating a Hall voltage V_H = BI/(ntq). Hall probes use this to measure B.'],
    ['Specific charge e/m', 'Thomson\'s experiments with crossed fields measured e/m for electrons (1.76 × 10¹¹ C kg⁻¹), proving they are tiny particles much lighter than atoms.']
  ],
  eq: [['F = BQv sin θ', 'magnetic force on a charge'], ['r = mv / BQ', 'radius of circular path'], ['v = E / B', 'velocity selector'], ['V_H = BI / ntq', 'Hall voltage']],
  tip: 'For negative charges (electrons), Fleming\'s left-hand rule uses conventional current — opposite to the electron\'s motion.',
  life: [
    ['Auroras', 'Charged particles from the Sun spiral along Earth\'s magnetic field lines to the poles, making the air glow.'],
    ['Mass spectrometers', 'Ions with different masses curve by different amounts in a magnetic field — used to identify chemicals and date rocks.'],
    ['Phone compasses', 'Your phone\'s compass is a tiny Hall-effect sensor measuring Earth\'s magnetic field.']
  ],
  comic: [
    P(`${[0, 1, 2, 3, 4].map(i => [0, 1, 2, 3].map(j => C.txt(40 + i * 60, 40 + j * 45, '×', { size: 16, c: '#b48cff' })).join('')).join('')}${C.orbit(160, 100, 60, 60)}${C.guy(220, 100, { c: '#2bb3ff', mood: 'shock', s: 0.5 })}${C.arrow(220, 80, 220, 50)}${C.say(10, 150, 'Field into page: I go round and round!', { n: 20 })}`, 'Magnetic force is always sideways, so the path bends into a circle.'),
    P(`<rect x="90" y="60" width="140" height="80" fill="#ffd84d" stroke="#1b1640" stroke-width="2.5"/>${C.txt(110, 80, '− − − −', { size: 14, a: 'start', c: '#2bb3ff' })}${C.txt(110, 135, '+ + + +', { size: 14, a: 'start', c: '#ff5a4e' })}${C.arrow(40, 100, 85, 100, { label: 'I' })}${C.guy(270, 110, { c: '#3ee0a8', mood: 'cool', s: 0.8 })}${C.say(110, 8, 'Charges pile up on one side: Hall voltage!', { n: 20 })}`, 'Hall effect: B pushes carriers to one edge.')
  ],
  gen: [
    () => { const B = R(0.1, 2, 0.1), v = R(1, 9) * 1e6; return Q(`An electron moves at ${sf(v)} m s⁻¹ perpendicular to a ${sf(B)} T field. What force acts on it?`, B * K.e * v, 'N', `F = BQv = ${sf(B)}×1.60×10⁻¹⁹×${sf(v)} = ${sf(B * K.e * v)} N.`, [B * v / K.e / 1e40, B * K.me * v]); },
    () => { const B = R(1, 20) / 1000, v = R(1, 9) * 1e6; const r = K.me * v / (B * K.e); return Q(`An electron at ${sf(v)} m s⁻¹ moves perpendicular to a ${sf(B * 1000)} mT field. What is the radius of its path?`, r, 'm', `r = mv/(BQ) = 9.11×10⁻³¹×${sf(v)}/(${sf(B)}×1.60×10⁻¹⁹) = ${sf(r)} m.`, [B * K.e / (K.me * v) / 1e3, r * 1000]); },
    () => { const E = R(1, 50) * 1e3, B = R(0.01, 0.5, 0.01); return Q(`In a velocity selector E = ${sf(E)} V m⁻¹ and B = ${sf(B)} T. What speed passes straight through?`, E / B, 'm s⁻¹', `v = E/B = ${sf(E)}/${sf(B)} = ${sf(E / B)} m s⁻¹.`, [E * B, B / E]); },
    () => { const B = R(0.1, 1, 0.1), I = R(10, 100, 10) / 1000, n = R(1, 9) * 1e22, t = R(0.1, 1, 0.1) / 1000; const V = B * I / (n * t * K.e); return Q(`A Hall probe (n = ${sf(n)} m⁻³, thickness ${sf(t * 1000)} mm) carries ${I * 1000} mA in a ${sf(B)} T field. What is the Hall voltage?`, V, 'V', `V_H = BI/(ntq) = ${sf(V)} V.`, [B * I * n * t * K.e * 1e40, V * 1000]); }
  ],
  mcq: [
    M('The magnetic force on a moving charge does no work because…', 'It is always perpendicular to the velocity', ['It is too small', 'Charge is conserved', 'The field is uniform'], 'W = Fs cos 90° = 0.'),
    M('If a charged particle\'s speed doubles in the same field, its circle radius…', 'Doubles', ['Halves', 'Quadruples', 'Stays the same'], 'r = mv/BQ.'),
    M('In a velocity selector, particles go straight when…', 'Electric force equals magnetic force', ['E = 0', 'B = 0', 'They are neutral'], 'EQ = BQv → v = E/B.'),
    M('Hall voltages are larger in semiconductors than metals because semiconductors have…', 'Fewer charge carriers per unit volume', ['More charge carriers', 'Higher resistance only', 'No electrons'], 'V_H ∝ 1/n.'),
    M('A charge moving parallel to a magnetic field feels…', 'No magnetic force', ['Maximum force', 'A force along the field', 'A circular force'], 'sin 0° = 0.'),
    M('J.J. Thomson\'s experiment measured…', 'The specific charge e/m of the electron', ['The charge e alone', 'The mass of a proton', 'Planck\'s constant'], 'Crossed fields gave e/m.')
  ],
  yt: ytSet('charged particles in magnetic fields Hall effect', [YT('Fine beam tube electron circles', 'fine beam tube electron e/m experiment', 'Classic demo')]),
  exp: [
    ['Fine beam tube', 'A glowing electron beam inside low-pressure gas bends into a full circle between Helmholtz coils. Measure the radius and the accelerating voltage to find e/m.', 'fine beam tube e/m experiment'],
    ['Hall probe mapping', 'Use a Hall probe to measure B at different points around a magnet or inside a solenoid.', 'Hall probe magnetic field solenoid experiment']
  ],
  story: ['J.J. Thomson finds something smaller than an atom', 'In 1897 J.J. Thomson showed cathode rays were streams of negative particles with a charge-to-mass ratio about 1800 times bigger than hydrogen ions. Atoms were not indivisible after all — he had discovered the electron.']
});

CH.push({
  id: '26', n: '26', ord: 26, sec: 'fields', lvl: 'A', title: 'Electromagnetic induction',
  tag: 'Magnetic flux, flux linkage, Faraday\'s and Lenz\'s laws, generators and transformers.',
  book: ['26.1 Observing induction', '26.2 Explaining induction', '26.3 Faraday\'s law', '26.4 Lenz\'s law', '26.5 Everyday examples'],
  learn: [
    ['Magnetic flux', 'Φ = BA (B perpendicular to area A), in webers (Wb). Flux linkage = NΦ for a coil of N turns.'],
    ['Inducing an e.m.f.', 'An e.m.f. is induced whenever the flux linking a circuit changes — by moving a magnet, moving a wire, or changing a current nearby.'],
    ['Faraday\'s law', 'The induced e.m.f. equals the rate of change of flux linkage: E = −Δ(NΦ)/Δt. Faster change → bigger e.m.f.'],
    ['Lenz\'s law', 'The induced current flows to OPPOSE the change that caused it (the minus sign). That is conservation of energy: you must do work to induce a current.'],
    ['Everyday uses', 'Generators, transformers, induction hobs, electric guitar pickups, wireless phone charging and eddy-current brakes on trains.']
  ],
  eq: [['Φ = BA', 'magnetic flux'], ['flux linkage = NΦ', 'for N turns'], ['E = −Δ(NΦ) / Δt', 'Faraday + Lenz'], ['E = BLv', 'wire moving through a field']],
  tip: 'Watch units: 1 Wb = 1 T m². Areas in cm² must be × 10⁻⁴ to get m².',
  life: [
    ['Power stations', 'Turbines spin magnets inside coils; changing flux induces the alternating e.m.f. that powers your home.'],
    ['Induction hobs', 'Rapidly changing magnetic fields induce eddy currents in the pan base, heating the pan directly.'],
    ['Wireless chargers', 'A coil in the pad makes a changing field; a coil in your phone has an e.m.f. induced in it.']
  ],
  comic: [
    P(`${C.magnet(30, 90)}${C.arrow(110, 102, 140, 102)}${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${170 + i * 14}" cy="102" rx="8" ry="34" fill="none" stroke="#ffd84d" stroke-width="5"/><ellipse cx="${170 + i * 14}" cy="102" rx="8" ry="34" fill="none" stroke="#1b1640" stroke-width="1.5"/>`).join('')}${C.guy(280, 150, { c: '#ff5a4e', mood: 'evil', s: 0.7 })}${C.say(150, 8, 'Lenz says: I will oppose your change!', { n: 18, tail: 'r' })}`, 'Push a magnet in: the coil makes a pole that pushes back.'),
    P(`${C.line(40, 170, 300, 170)}${C.line(40, 170, 40, 20)}${C.wave(40, 95, 260, 60, 2, '#ff5a4e', 3)}${C.txt(170, 190, 'time', { size: 12 })}${C.guy(260, 40, { c: '#3ee0a8', mood: 'happy', s: 0.6 })}${C.txt(80, 30, 'e.m.f.', { size: 12 })}`, 'A spinning coil gives a sinusoidal e.m.f. — a generator.')
  ],
  gen: [
    () => { const B = R(0.1, 2, 0.1), A = R(10, 400, 10); return Q(`A ${sf(B)} T field passes perpendicularly through a ${A} cm² loop. What is the flux?`, B * A * 1e-4, 'Wb', `Φ = BA = ${sf(B)} × ${A}×10⁻⁴ = ${sf(B * A * 1e-4)} Wb.`, [B * A, B * A * 1e-2]); },
    () => { const N = R(50, 1000, 50), B = R(0.1, 1, 0.1), A = R(5, 50) / 10000, t = R(0.05, 1, 0.05); const E = N * B * A / t; return Q(`A ${N}-turn coil of area ${sf(A * 1e4)} cm² is in a ${sf(B)} T field. The field falls to zero in ${sf(t)} s. What average e.m.f. is induced?`, E, 'V', `E = NΔΦ/Δt = ${N}×${sf(B)}×${sf(A)}/${sf(t)} = ${sf(E)} V.`, [B * A / t, N * B * A * t]); },
    () => { const B = R(0.1, 1.5, 0.1), L = R(10, 100, 10) / 100, v = R(1, 20); return Q(`A ${L * 100} cm rod moves at ${v} m s⁻¹ perpendicular to a ${sf(B)} T field. What e.m.f. is induced across it?`, B * L * v, 'V', `E = BLv = ${sf(B)}×${L}×${v} = ${sf(B * L * v)} V.`, [B * L / v, B * v]); },
    () => { const N = R(100, 500, 50), dPhi = R(1, 20) / 1000, E = R(1, 20); return Q(`A ${N}-turn coil has ${E} V induced when its flux changes by ${dPhi * 1000} mWb. How long did the change take?`, N * dPhi / E, 's', `Δt = NΔΦ/E = ${N}×${dPhi}/${E} = ${sf(N * dPhi / E)} s.`, [dPhi / E, E / (N * dPhi)]); }
  ],
  mcq: [
    M('An e.m.f. is induced in a coil when…', 'The magnetic flux linking it changes', ['A steady magnet sits inside it', 'It carries a steady current', 'It is made of copper'], 'Change is essential.'),
    M('Lenz\'s law is a consequence of conservation of…', 'Energy', ['Charge', 'Momentum', 'Flux'], 'Otherwise you could get energy for free.'),
    M('The weber is equivalent to…', 'T m²', ['T m⁻²', 'V s⁻¹', 'A m'], 'Φ = BA.'),
    M('A magnet is pushed into a coil faster. The induced e.m.f. …', 'Increases', ['Decreases', 'Stays the same', 'Reverses'], 'Faster rate of change of flux.'),
    M('A magnet falling through a copper tube falls slowly because…', 'Induced eddy currents oppose its motion', ['Copper is magnetic', 'Air resistance is large', 'Gravity is weaker in tubes'], 'Lenz\'s law in action.'),
    M('Faraday\'s law states the induced e.m.f. is proportional to…', 'The rate of change of magnetic flux linkage', ['The flux', 'The current', 'The resistance'], 'E = −d(NΦ)/dt.')
  ],
  yt: ytSet('electromagnetic induction Faraday Lenz law', [YT('Magnet falling through a copper pipe', 'magnet falling through copper pipe Lenz law', 'Mind-blowing demo')]),
  exp: [
    ['Magnet and coil', 'Connect a coil to a sensitive meter and push a magnet in and out. Try faster, slower, the other pole, more turns — and see what changes the reading.', 'magnet coil induced current experiment'],
    ['Lenz\'s tube', 'Drop a strong magnet down a copper pipe and a plastic pipe. In copper it drifts down slowly, braked by induced currents.', 'Lenz law copper pipe magnet']
  ],
  story: ['Faraday\'s ring', 'On 29 August 1831, Michael Faraday wound two coils on an iron ring. When he switched the current in one coil on or off, a meter connected to the other flicked — but not while the current was steady. He had discovered electromagnetic induction.']
});

CH.push({
  id: '27', n: '27', ord: 27, sec: 'fields', lvl: 'A', title: 'Alternating currents',
  tag: 'Sinusoidal a.c., peak and r.m.s. values, power and rectification.',
  book: ['27.1 Sinusoidal current', '27.2 Alternating voltages', '27.3 Power & a.c.', '27.4 Rectification'],
  learn: [
    ['Describing a.c.', 'I = I₀ sin ωt. Peak value I₀, period T, frequency f (50 Hz in Uzbekistan and most of the world; 60 Hz in the Americas).'],
    ['r.m.s. values', 'The root-mean-square value is the steady d.c. value that would give the same power in a resistor. For a sine wave I_rms = I₀/√2.'],
    ['Power', 'Mean power in a resistor = I_rms²R = ½I₀²R. Maximum power = I₀²R — twice the mean.'],
    ['Half-wave rectification', 'A single diode lets only half of each cycle through. The output is d.c. (one direction) but very bumpy.'],
    ['Full-wave and smoothing', 'A bridge of four diodes flips the negative halves positive. A capacitor across the output smooths it: bigger RC → less ripple.']
  ],
  eq: [['I = I₀ sin ωt', 'sinusoidal current'], ['I_rms = I₀ / √2', 'r.m.s. current'], ['V_rms = V₀ / √2', 'r.m.s. voltage'], ['P_mean = I_rms V_rms = ½I₀V₀', 'mean power']],
  tip: 'Mains "230 V" is the r.m.s. value; the peak is 230 × √2 ≈ 325 V.',
  life: [
    ['Phone chargers', 'They transform mains a.c. down and rectify it to the d.c. your battery needs, using diodes and smoothing capacitors.'],
    ['National grid', 'a.c. can be stepped up to hundreds of kV with transformers so transmission currents and I²R losses are small.'],
    ['Flickering lights', 'Some cheap LED lamps flicker at 100 Hz because their rectified supply is not smoothed well.']
  ],
  comic: [
    P(`${C.line(30, 100, 300, 100)}${C.wave(30, 100, 270, 60, 2, '#ff5a4e', 3)}${C.line(30, 58, 300, 58, { dash: 1, c: '#2bb3ff' })}${C.txt(275, 52, 'r.m.s.', { size: 11, c: '#2bb3ff' })}${C.txt(60, 30, 'peak', { size: 11 })}${C.guy(160, 165, { c: '#ffd84d', mood: 'think', s: 0.6 })}`, 'r.m.s. = the "fair" d.c. equivalent: peak ÷ √2.'),
    P(`${C.line(20, 140, 300, 140)}${C.path('M20 140 Q45 60 70 140 L95 140 Q120 60 145 140 L170 140 Q195 60 220 140 L245 140 Q270 60 295 140', { c: '#ff5a4e', w: 3 })}${C.guy(160, 50, { c: '#3ee0a8', mood: 'cool', s: 0.7 })}${C.say(190, 10, 'One diode: only the top halves allowed in.', { n: 16 })}`, 'Half-wave rectification.')
  ],
  gen: [
    () => { const V0 = R(5, 400, 5); return Q(`An a.c. supply has a peak voltage of ${V0} V. What is the r.m.s. voltage?`, V0 / Math.SQRT2, 'V', `V_rms = V₀/√2 = ${V0}/1.414 = ${sf(V0 / Math.SQRT2)} V.`, [V0 * Math.SQRT2, V0 / 2]); },
    () => { const Vr = pick([110, 120, 220, 230, 240]); return Q(`Mains has an r.m.s. voltage of ${Vr} V. What is its peak voltage?`, Vr * Math.SQRT2, 'V', `V₀ = √2 × ${Vr} = ${sf(Vr * Math.SQRT2)} V.`, [Vr / Math.SQRT2, 2 * Vr]); },
    () => { const I0 = R(0.5, 10, 0.5), R_ = R(5, 100, 5); return Q(`An alternating current with peak ${I0} A flows through a ${R_} Ω resistor. What is the mean power?`, 0.5 * I0 * I0 * R_, 'W', `P = ½I₀²R = ½×${I0}²×${R_} = ${sf(0.5 * I0 * I0 * R_)} W.`, [I0 * I0 * R_, I0 * R_ / Math.SQRT2]); },
    () => { const f = pick([50, 60, 100, 400, 1000]); return Q(`What is the period of a ${f} Hz alternating current?`, 1 / f, 's', `T = 1/f = ${sf(1 / f)} s.`, [f / 1000, 2 / f]); },
    () => { const w = R(100, 2000, 50); return Q(`A current is I = 3 sin(${w}t). What is its frequency?`, w / (2 * Math.PI), 'Hz', `ω = 2πf → f = ${w}/2π = ${sf(w / (2 * Math.PI))} Hz.`, [w, w * 2 * Math.PI]); }
  ],
  mcq: [
    M('The r.m.s. value of an alternating current is…', 'The d.c. value giving the same mean power in a resistor', ['The average current', 'The peak current', 'Half the peak current'], 'Definition.'),
    M('For a sinusoidal a.c., peak power compared with mean power is…', 'Twice as large', ['The same', 'Half', '√2 times larger'], 'P_mean = ½P_max.'),
    M('A half-wave rectifier uses…', 'One diode', ['Four diodes', 'A transformer only', 'Two capacitors'], 'Blocks one half of each cycle.'),
    M('A smoothing capacitor works better when…', 'The time constant RC is much larger than the period', ['RC is much smaller than the period', 'The capacitor is removed', 'The frequency is lower'], 'Slow discharge between peaks.'),
    M('A bridge rectifier gives…', 'Full-wave rectification', ['Half-wave rectification', 'Pure a.c.', 'No output'], 'Both halves become positive.'),
    M('Electricity is transmitted at very high voltage to…', 'Reduce current and so I²R losses', ['Increase current', 'Make it more dangerous', 'Increase frequency'], 'P = VI: higher V, lower I.')
  ],
  yt: ytSet('alternating current rms rectification', [YT('Bridge rectifier and smoothing', 'bridge rectifier smoothing capacitor explained', 'Circuits')]),
  exp: [
    ['Oscilloscope traces', 'Look at a low-voltage a.c. supply on an oscilloscope; measure the peak and period from the grid and work out f and V_rms.', 'oscilloscope ac waveform measuring peak voltage'],
    ['Rectifier on a scope', 'Add one diode, then a bridge, then a capacitor — and watch the oscilloscope trace change from a.c. to bumpy d.c. to smooth d.c.', 'rectification smoothing oscilloscope demonstration']
  ],
  story: ['The War of the Currents', 'In the 1880s Thomas Edison backed d.c. while Nikola Tesla and George Westinghouse backed a.c. Edison staged scare campaigns about a.c. dangers, but a.c. won — transformers made long-distance transmission practical.']
});
