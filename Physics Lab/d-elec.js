/* Electricity: chapters 8–11, 23 */
CH.push({
  id: '8', n: '8', ord: 8, sec: 'elec', lvl: 'AS', title: 'Electric current',
  tag: 'Charge, current, potential difference, resistance and electrical power.',
  book: ['8.1 Circuit symbols', '8.2 Electric current', '8.3 An equation for current', '8.4 Meaning of voltage', '8.5 Resistance', '8.6 Electrical power'],
  learn: [
    ['Current is flow of charge', 'Current I = ΔQ/Δt, measured in amperes (1 A = 1 C s⁻¹). Charge is quantised: always a whole number of e = 1.60 × 10⁻¹⁹ C.'],
    ['Drift velocity', 'In a wire, I = nAvq: n number density of charge carriers, A cross-sectional area, v mean drift velocity, q charge. Electrons drift surprisingly slowly — about a millimetre per second.'],
    ['Potential difference', 'p.d. is energy transferred per unit charge from electrical to other forms: V = W/Q. 1 V = 1 J C⁻¹. e.m.f. is energy transferred per unit charge INTO electrical form by a source.'],
    ['Resistance', 'R = V/I, in ohms (Ω). It tells you how much p.d. is needed to push each ampere through a component.'],
    ['Power', 'P = VI = I²R = V²/R. Energy = Pt. The kilowatt-hour on your bill is 3.6 × 10⁶ J.']
  ],
  eq: [['Q = It', 'charge = current × time'], ['I = nAvq', 'current and mean drift velocity'], ['V = W / Q', 'potential difference'], ['R = V / I', 'resistance'], ['P = VI = I²R = V²/R', 'power']],
  tip: 'Conventional current flows + to −; electrons actually flow − to +. Both answers can appear in questions — read carefully.',
  life: [
    ['Why lights come on instantly', 'Electrons drift slowly, but the electric field travels through the wire at nearly the speed of light, so every electron starts moving almost at once.'],
    ['Phone chargers', 'A 5 V, 2 A charger delivers 10 W. A 20 W fast charger raises the voltage or the current.'],
    ['Fuses', 'A fuse wire heats up (P = I²R) and melts if the current gets too big, cutting the circuit before the cable overheats.']
  ],
  comic: [
    P(`${C.path('M30 120 H290', { w: 14, c: '#ffd84d' })}${C.path('M30 120 H290', { w: 2 })}${C.guy(90, 100, { c: '#2bb3ff', mood: 'sad', s: 0.6 })}${C.guy(170, 100, { c: '#2bb3ff', mood: 'sad', s: 0.6 })}${C.guy(250, 100, { c: '#2bb3ff', mood: 'sad', s: 0.6 })}${C.say(60, 10, 'We drift at about 1 mm per second. Please be patient.', { n: 24 })}`, 'Electrons move slowly — but they all start at once.'),
    P(`${C.battery(60, 100)}${C.path('M60 86 V40 H260 V90', { w: 2.5 })}${C.path('M68 114 V160 H260 V110', { w: 2.5 })}${C.bulb(260, 100, true)}${C.guy(150, 120, { c: '#ff5a4e', mood: 'happy', s: 0.8 })}${C.say(100, 52, '1 volt = 1 joule per coulomb', { n: 14 })}`, 'Each coulomb picks up energy at the cell and drops it in the bulb.')
  ],
  gen: [
    () => { const I = R(0.1, 10, 0.1), t = R(10, 600, 10); return Q(`A current of ${sf(I)} A flows for ${t} s. How much charge passes?`, I * t, 'C', `Q = It = ${sf(I)}×${t} = ${sf(I * t)} C.`, [I / t, t / I]); },
    () => { const V = R(1.5, 240, 0.5), I = R(0.1, 10, 0.1); return Q(`A component has ${sf(V)} V across it and ${sf(I)} A through it. What is its resistance?`, V / I, 'Ω', `R = V/I = ${sf(V)}/${sf(I)} = ${sf(V / I)} Ω.`, [V * I, I / V]); },
    () => { const V = pick([6, 12, 230, 240]), P = pick([6, 24, 60, 100, 1000, 2000]); return Q(`A ${P} W appliance runs on ${V} V. What current does it draw?`, P / V, 'A', `I = P/V = ${P}/${V} = ${sf(P / V)} A.`, [P * V, V / P]); },
    () => { const I = R(0.5, 5, 0.5), R_ = R(2, 100); return Q(`A current of ${I} A passes through a ${R_} Ω resistor. What power is dissipated?`, I * I * R_, 'W', `P = I²R = ${I}²×${R_} = ${sf(I * I * R_)} W.`, [I * R_, I * I / R_]); },
    () => { const I = R(1, 10), A = R(0.5, 3, 0.5); const n = 8.5e28; const v = I / (A * 1e-6 * n * K.e); return Q(`A copper wire (n = 8.5 × 10²⁸ m⁻³) has cross-section ${A} mm² and carries ${I} A. What is the electron drift velocity?`, v, 'm s⁻¹', `v = I/(Anq) = ${I}/(${A}×10⁻⁶ × 8.5×10²⁸ × 1.6×10⁻¹⁹) = ${sf(v)} m s⁻¹.`, [I / (A * n * K.e), v * 1e6]); },
    () => { const Q_ = R(2, 50), W = R(5, 500, 5); return Q(`${Q_} C of charge transfers ${W} J of energy through a lamp. What is the p.d. across it?`, W / Q_, 'V', `V = W/Q = ${W}/${Q_} = ${sf(W / Q_)} V.`, [W * Q_, Q_ / W]); }
  ],
  mcq: [
    M('One ampere is equal to…', 'One coulomb per second', ['One joule per coulomb', 'One volt per ohm squared', 'One watt per second'], 'I = Q/t.'),
    M('Potential difference is defined as…', 'Energy transferred per unit charge', ['Charge per unit time', 'Force per unit charge', 'Power per unit current'], 'V = W/Q.'),
    M('Which charge is impossible on an object?', '2.4 × 10⁻¹⁹ C', ['3.2 × 10⁻¹⁹ C', '1.6 × 10⁻¹⁹ C', '4.8 × 10⁻¹⁹ C'], '2.4 is 1.5e — charge comes in whole multiples of e.'),
    M('The volt in SI base units is…', 'kg m² s⁻³ A⁻¹', ['kg m² s⁻² A⁻¹', 'kg m s⁻² A⁻¹', 'kg m² s⁻³ A'], 'V = W/Q = (kg m² s⁻²)/(A s).'),
    M('Two wires carry the same current; wire B is thinner. Drift speed in B is…', 'Greater', ['Smaller', 'The same', 'Zero'], 'v = I/(Anq): smaller A → bigger v.'),
    M('A kilowatt-hour is a unit of…', 'Energy', ['Power', 'Charge', 'Current'], '1 kWh = 3.6 MJ.')
  ],
  yt: ytSet('electric current charge potential difference drift velocity', [YT('Drift velocity I = nAvq', 'drift velocity I=nAvq A level physics', 'Drift velocity')]),
  exp: [
    ['Measure resistance', 'Connect a resistor, ammeter in series and voltmeter in parallel. Vary the supply and plot V against I — the gradient is R.', 'measuring resistance ammeter voltmeter experiment'],
    ['Lemon battery', 'Push a copper coin and a zinc nail into a lemon and measure the voltage. Join a few in series to light an LED.', 'lemon battery LED experiment']
  ],
  story: ['Ampère and the rule that named a unit', 'André-Marie Ampère heard in 1820 that a current could deflect a compass. Within a week he showed two current-carrying wires attract or repel each other. The ampere was later defined using exactly that force.']
});

CH.push({
  id: '9', n: '9', ord: 9, sec: 'elec', lvl: 'AS', title: 'Kirchhoff\'s laws',
  tag: 'Conservation of charge and energy in circuits; resistors in series and parallel.',
  book: ['9.1 Kirchhoff\'s first law', '9.2 Kirchhoff\'s second law', '9.3 Applying Kirchhoff\'s laws', '9.4 Resistor combinations'],
  learn: [
    ['First law (junctions)', 'Total current into a junction = total current out. This is conservation of charge — charge cannot pile up.'],
    ['Second law (loops)', 'Around any closed loop, the sum of e.m.f.s = the sum of p.d.s. This is conservation of energy.'],
    ['Series resistors', 'Same current through each; p.d.s add. R_total = R₁ + R₂ + … — always bigger than the biggest.'],
    ['Parallel resistors', 'Same p.d. across each; currents add. 1/R_total = 1/R₁ + 1/R₂ + … — always smaller than the smallest.'],
    ['Solving circuits', 'Label currents, apply the junction rule, write a loop equation for each independent loop, then solve. A negative answer just means the current flows the other way.'],
    ['Meters', 'Ammeters have a low resistance and are connected in series. Voltmeters have a high resistance and are connected in parallel.']
  ],
  eq: [['ΣI_in = ΣI_out', 'Kirchhoff\'s first law'], ['ΣE = ΣIR', 'Kirchhoff\'s second law'], ['R = R₁ + R₂ + …', 'series'], ['1/R = 1/R₁ + 1/R₂ + …', 'parallel']],
  tip: 'Two equal resistors in parallel = half of one. Use this to check answers quickly.',
  life: [
    ['House wiring', 'Sockets are in parallel so each appliance gets the full mains p.d. and can be switched on independently.'],
    ['Old fairy lights', 'Some older strings of lights were wired in series — when one bulb failed, the whole string went dark.'],
    ['Car headlights', 'Wired in parallel: if one fails the other keeps working.']
  ],
  comic: [
    P(`${C.path('M20 100 H150', { w: 3 })}${C.path('M150 100 L290 50', { w: 3 })}${C.path('M150 100 L290 150', { w: 3 })}${C.txt(80, 88, '5 A in', { size: 13 })}${C.txt(250, 50, '3 A', { size: 13 })}${C.txt(250, 168, '2 A', { size: 13 })}${C.guy(150, 140, { c: '#ffd84d', mood: 'cool', s: 0.8 })}${C.say(30, 10, 'What goes in must come out. Charge is conserved.', { n: 24 })}`, 'Kirchhoff\'s first law at a junction.'),
    P(`${C.resistor(50, 70, 60)}${C.resistor(50, 130, 60)}${C.path('M20 100 H40 V70 H50 M110 70 H120 V100 H140 M40 100 V130 H50 M110 130 H120 V100', { w: 2.5 })}${C.txt(80, 75, '10 Ω', { size: 11 })}${C.txt(80, 135, '10 Ω', { size: 11 })}${C.guy(230, 130, { c: '#ff5a4e', mood: 'shock' })}${C.say(160, 20, 'Two 10s in parallel make 5?! More paths, less resistance.', { n: 18 })}`, 'Adding parallel paths lowers total resistance.')
  ],
  gen: [
    () => { const a = R(1, 100), b = R(1, 100), c = R(1, 100); return Q(`Resistors of ${a} Ω, ${b} Ω and ${c} Ω are connected in series. What is the total resistance?`, a + b + c, 'Ω', `Series: ${a} + ${b} + ${c} = ${a + b + c} Ω.`, [1 / (1 / a + 1 / b + 1 / c), (a + b + c) / 3]); },
    () => { const a = R(2, 100), b = R(2, 100); const r = 1 / (1 / a + 1 / b); return Q(`Resistors of ${a} Ω and ${b} Ω are connected in parallel. What is the combined resistance?`, r, 'Ω', `1/R = 1/${a} + 1/${b} → R = ${sf(r)} Ω.`, [a + b, Math.abs(a - b) || a * 2]); },
    () => { const i1 = R(0.5, 5, 0.5), i2 = R(0.5, 5, 0.5), iin = i1 + i2 + R(0.5, 3, 0.5); return Q(`${sf(iin)} A flows into a junction. Two wires carry ${i1} A and ${i2} A out. What current is in the third outgoing wire?`, iin - i1 - i2, 'A', `First law: ${sf(iin)} − ${i1} − ${i2} = ${sf(iin - i1 - i2)} A.`, [iin + i1 + i2, i1 + i2]); },
    () => { const E = R(6, 24), r1 = R(2, 20), r2 = R(2, 20); const I = E / (r1 + r2); return Q(`A ${E} V battery (no internal resistance) is connected to ${r1} Ω and ${r2} Ω resistors in series. What is the p.d. across the ${r1} Ω resistor?`, I * r1, 'V', `I = ${E}/${r1 + r2} = ${sf(I)} A; V = IR = ${sf(I * r1)} V.`, [E * r2 / (r1 + r2), E]); },
    () => { const E = R(6, 24), a = R(2, 30), b = R(2, 30); return Q(`A ${E} V supply (no internal resistance) is connected across ${a} Ω and ${b} Ω in parallel. What is the total current from the supply?`, E / a + E / b, 'A', `I = ${E}/${a} + ${E}/${b} = ${sf(E / a + E / b)} A.`, [E / (a + b), E / a]); }
  ],
  mcq: [
    M('Kirchhoff\'s first law is a consequence of conservation of…', 'Charge', ['Energy', 'Momentum', 'Mass'], 'Charge in = charge out at a junction.'),
    M('Kirchhoff\'s second law is a consequence of conservation of…', 'Energy', ['Charge', 'Current', 'Resistance'], 'Energy gained per coulomb = energy lost per coulomb around a loop.'),
    M('Adding another resistor in parallel to a circuit…', 'Decreases the total resistance', ['Increases total resistance', 'Has no effect', 'Doubles the p.d.'], 'More paths for current.'),
    M('In a series circuit, the current is…', 'The same everywhere', ['Shared between components', 'Largest near the battery', 'Zero after the first resistor'], 'Only one path.'),
    M('Three 6 Ω resistors in parallel have a combined resistance of…', '2 Ω', ['18 Ω', '6 Ω', '3 Ω'], '6/3 = 2 Ω.'),
    M('Components in parallel always have the same…', 'Potential difference', ['Current', 'Resistance', 'Power'], 'Both ends are connected to the same two points.'),
    M('How should a voltmeter be connected, and what resistance should it have?', 'In parallel, with a high resistance', ['In series, with a low resistance', 'In parallel, with a low resistance', 'In series, with a high resistance'], 'Voltmeters go across a component and must draw almost no current; ammeters go in series with low resistance.')
  ],
  yt: ytSet('Kirchhoff\'s laws series parallel circuits', [YT('Kirchhoff\'s second law worked examples', 'Kirchhoff second law loops worked example A level', 'Practice')]),
  exp: [
    ['Check the junction rule', 'Build a parallel circuit with ammeters in every branch and in the main wire. The branch currents add up to the main current.', 'Kirchhoff first law experiment ammeters'],
    ['Series vs parallel bulbs', 'Light two bulbs in series, then in parallel, from the same cell. Parallel bulbs are brighter — each gets the full p.d.', 'series vs parallel bulbs brightness demonstration']
  ],
  story: ['Kirchhoff wrote his laws as a student', 'Gustav Kirchhoff published his circuit laws in 1845 while still a 21-year-old student in Königsberg. Later he co-discovered that each element has its own spectral lines — the foundation of spectroscopy.']
});

CH.push({
  id: '10', n: '10', ord: 10, sec: 'elec', lvl: 'AS', title: 'Resistance and resistivity',
  tag: 'I–V characteristics, Ohm\'s law, temperature effects and resistivity.',
  book: ['10.1 I–V for a metal', '10.2 Ohm\'s law', '10.3 Resistance & temperature', '10.4 Resistivity'],
  learn: [
    ['Ohm\'s law', 'For a metallic conductor at constant temperature, current is directly proportional to p.d. The I–V graph is a straight line through the origin.'],
    ['Filament lamp', 'As current rises the filament heats up, its ions vibrate more and resistance increases — the I–V graph curves towards the V-axis.'],
    ['Diodes and LEDs', 'A diode lets current flow easily one way (above about 0.6 V, more for LEDs) and blocks it the other way — very high reverse resistance.'],
    ['Thermistors and LDRs', 'An NTC thermistor\'s resistance falls as temperature rises. A light-dependent resistor\'s resistance falls as light intensity rises.'],
    ['Resistivity', 'R = ρL/A. Longer wire → more resistance; thicker wire → less. Resistivity ρ (Ω m) is a property of the material.']
  ],
  eq: [['V = IR', 'definition of resistance (Ohm\'s law if R constant)'], ['R = ρL / A', 'resistivity'], ['A = πd² / 4', 'area of a wire from its diameter']],
  tip: 'Resistance at a point on a curved I–V graph is V/I at that point — NOT the gradient.',
  life: [
    ['Street lights', 'An LDR\'s resistance rises at dusk; a circuit uses that to switch the lights on.'],
    ['Thick jump leads', 'Car jump leads are thick copper so their resistance is tiny — they carry hundreds of amps without overheating.'],
    ['Phone thermometers', 'Thermistors inside batteries warn your phone when it is getting too hot.']
  ],
  comic: [
    P(`${C.line(40, 170, 300, 170)}${C.line(40, 170, 40, 20)}${C.line(40, 170, 270, 40, { c: '#2bb3ff', w: 3 })}${C.path('M40 170 Q130 80 280 65', { c: '#ff5a4e', w: 3 })}${C.txt(275, 32, 'resistor', { size: 11 })}${C.txt(270, 90, 'lamp', { size: 11 })}${C.txt(30, 20, 'I', { size: 13 })}${C.txt(300, 188, 'V', { size: 13 })}${C.guy(210, 140, { c: '#ffd84d', mood: 'shock', s: 0.7 })}`, 'A hot filament resists more, so its I–V graph bends.'),
    P(`${C.path('M30 80 H290', { w: 6 })}${C.path('M30 150 H150', { w: 14 })}${C.guy(260, 60, { c: '#ff5a4e', mood: 'sad', s: 0.6 })}${C.guy(110, 130, { c: '#3ee0a8', mood: 'cool', s: 0.6 })}${C.say(170, 110, 'Short and fat wire = easy ride.', { n: 15 })}`, 'R = ρL/A: long and thin resists more.')
  ],
  gen: [
    () => { const rho = pick([[1.7e-8, 'copper'], [4.9e-7, 'constantan'], [1.1e-6, 'nichrome']]), L = R(0.5, 5, 0.5), d = R(0.2, 1, 0.1); const A = Math.PI * (d * 1e-3) ** 2 / 4; return Q(`A ${rho[1]} wire (ρ = ${sf(rho[0])} Ω m) is ${L} m long with diameter ${sf(d)} mm. What is its resistance?`, rho[0] * L / A, 'Ω', `A = πd²/4 = ${sf(A)} m²; R = ρL/A = ${sf(rho[0] * L / A)} Ω.`, [rho[0] * L / (Math.PI * (d * 1e-3) ** 2), rho[0] * L / A / 4]); },
    () => { const R_ = R(1, 20), L = R(0.5, 2, 0.1), A = R(0.1, 1, 0.1); const rho = R_ * A * 1e-6 / L; return Q(`A ${sf(L)} m wire with cross-section ${sf(A)} mm² has resistance ${R_} Ω. What is the resistivity?`, rho, 'Ω m', `ρ = RA/L = ${R_}×${sf(A)}×10⁻⁶/${sf(L)} = ${sf(rho)} Ω m.`, [R_ * L / (A * 1e-6), R_ * A / L]); },
    () => { const R_ = R(2, 50), k = pick([2, 3, 4]); return Q(`A wire has resistance ${R_} Ω. Another wire of the same metal is ${k} times longer and has the same diameter. What is its resistance?`, R_ * k, 'Ω', `R ∝ L: ${R_} × ${k} = ${R_ * k} Ω.`, [R_ / k, R_ * k * k]); },
    () => { const R_ = R(2, 50), k = pick([2, 3]); return Q(`A wire has resistance ${R_} Ω. A wire of the same metal and length has ${k} times the diameter. What is its resistance?`, R_ / (k * k), 'Ω', `A ∝ d², so area is ${k * k}× bigger: R = ${R_}/${k * k} = ${sf(R_ / (k * k))} Ω.`, [R_ / k, R_ * k]); },
    () => { const V = R(1, 12, 0.5), I = R(10, 500, 10) / 1000; return Q(`At ${V} V, a filament lamp carries ${I * 1000} mA. What is its resistance at this p.d.?`, V / I, 'Ω', `R = V/I = ${V}/${I} = ${sf(V / I)} Ω.`, [V / (I * 1000), V * I]); }
  ],
  mcq: [
    M('The resistance of a filament lamp increases with current because…', 'Its temperature rises and ions vibrate more', ['Electrons speed up', 'The filament gets longer', 'The voltage falls'], 'More collisions between electrons and lattice ions.'),
    M('The resistance of an NTC thermistor…', 'Decreases as temperature increases', ['Increases as temperature increases', 'Is constant', 'Depends on light'], 'More charge carriers are released when hot.'),
    M('A diode has very high resistance when…', 'Reverse biased', ['Forward biased above 1 V', 'Hot', 'In a parallel circuit'], 'It blocks reverse current.'),
    M('Resistivity depends on…', 'The material (and temperature)', ['Length', 'Area', 'Current'], 'L and A are already in R = ρL/A.'),
    M('The unit of resistivity is…', 'Ω m', ['Ω m⁻¹', 'Ω m²', 'Ω'], 'ρ = RA/L → Ω × m²/m.'),
    M('An ohmic conductor has an I–V graph that is…', 'A straight line through the origin', ['A curve', 'Horizontal', 'Zero for negative V'], 'I ∝ V.')
  ],
  yt: ytSet('resistivity I-V characteristics', [YT('I–V graphs: resistor, lamp, diode', 'IV characteristics resistor filament lamp diode A level', 'I–V curves')]),
  exp: [
    ['Resistivity of a wire', 'Clip a wire to a metre rule and measure resistance at different lengths. Measure diameter with a micrometer. Gradient of R against L = ρ/A.', 'resistivity of a wire experiment A level'],
    ['I–V characteristics', 'Use a variable power supply with ammeter and voltmeter. Plot I–V for a resistor, a lamp and a diode, reversing the supply for negative values.', 'IV characteristics experiment filament lamp diode']
  ],
  story: ['Ohm was mocked', 'Georg Ohm published his law in 1827. Some German critics called it "a web of naked fancies" and he struggled for years as a schoolteacher. Recognition came later — the Royal Society awarded him its Copley Medal in 1841.']
});

CH.push({
  id: '11', n: '11', ord: 11, sec: 'elec', lvl: 'AS', title: 'Practical circuits',
  tag: 'Internal resistance, potential dividers, sensors and potentiometers.',
  book: ['11.1 Internal resistance', '11.2 Potential dividers', '11.3 Sensors', '11.4 Potentiometer circuits'],
  learn: [
    ['Internal resistance', 'Every real source has internal resistance r. Some energy per coulomb is "lost" inside it: E = V + Ir. The terminal p.d. V drops as current increases.'],
    ['Lost volts', 'Ir is called the lost volts. A graph of terminal p.d. V against I is a straight line: intercept = e.m.f. E, gradient = −r.'],
    ['Potential dividers', 'Two resistors in series share the supply p.d. in proportion to their resistances: V_out = V_in × R₂/(R₁ + R₂).'],
    ['Sensors', 'Swap one resistor for a thermistor or LDR and the output voltage changes with temperature or light — the basis of automatic switches.'],
    ['Potentiometers', 'A uniform wire with a sliding contact acts as a variable potential divider. Balanced against an unknown cell (galvanometer reads zero), it compares e.m.f.s precisely.']
  ],
  eq: [['E = V + Ir = I(R + r)', 'e.m.f. and internal resistance'], ['V_out = V_in × R₂ / (R₁ + R₂)', 'potential divider'], ['E₁ / E₂ = L₁ / L₂', 'potentiometer balance lengths']],
  tip: 'Maximum power is delivered to the external load when R = r.',
  life: [
    ['Car starter motor', 'When the starter motor draws a huge current, the car battery\'s terminal p.d. drops — the headlights dim for a moment.'],
    ['Automatic night lights', 'An LDR in a potential divider gives a rising voltage as it gets dark, which switches on a lamp.'],
    ['Volume knobs', 'Many volume controls are rotary potentiometers — variable potential dividers.']
  ],
  comic: [
    P(`<rect x="40" y="60" width="110" height="80" rx="10" fill="#ffd84d" stroke="#1b1640" stroke-width="2.5"/>${C.txt(95, 92, 'E = 12 V', { size: 13 })}${C.resistor(70, 115, 50)}${C.txt(95, 120, 'r', { size: 11 })}${C.guy(240, 120, { c: '#ff5a4e', mood: 'sad' })}${C.say(170, 20, 'Some of my volts get lost inside me.', { n: 16 })}`, 'Internal resistance: terminal p.d. = E − Ir.'),
    P(`${C.path('M60 30 V170', { w: 2.5 })}<rect x="50" y="45" width="20" height="45" fill="#fff" stroke="#1b1640" stroke-width="2.2"/><rect x="50" y="110" width="20" height="45" fill="#fff" stroke="#1b1640" stroke-width="2.2"/>${C.path('M60 100 H120', { w: 2.5 })}${C.txt(130, 104, 'Vout', { size: 12, a: 'start' })}${C.guy(240, 130, { c: '#3ee0a8', mood: 'cool' })}${C.say(170, 20, 'Bigger resistor gets the bigger share of the volts.', { n: 18 })}`, 'Potential divider: voltage splits in the ratio of resistances.')
  ],
  gen: [
    () => { const E = R(1.5, 12, 0.5), r = R(0.2, 4, 0.2), Rl = R(2, 20); const I = E / (Rl + r); return Q(`A cell of e.m.f. ${sf(E)} V and internal resistance ${sf(r)} Ω is connected to a ${Rl} Ω resistor. What is the terminal p.d.?`, I * Rl, 'V', `I = E/(R + r) = ${sf(I)} A; V = IR = ${sf(I * Rl)} V.`, [E, I * r]); },
    () => { const Vin = R(5, 24), R1 = R(1, 20), R2 = R(1, 20); return Q(`In a potential divider, ${R1} kΩ and ${R2} kΩ are in series across ${Vin} V. What is the p.d. across the ${R2} kΩ resistor?`, Vin * R2 / (R1 + R2), 'V', `V_out = ${Vin}×${R2}/(${R1}+${R2}) = ${sf(Vin * R2 / (R1 + R2))} V.`, [Vin * R1 / (R1 + R2), Vin * R2 / R1]); },
    () => { const E = R(3, 12), r = R(0.5, 3, 0.5), I = R(0.5, 3, 0.5); return Q(`A battery of e.m.f. ${E} V and internal resistance ${r} Ω supplies ${I} A. What are the "lost volts"?`, I * r, 'V', `Lost volts = Ir = ${I}×${r} = ${sf(I * r)} V.`, [E - I * r, E / r]); },
    () => { const E = R(3, 12), V = E - R(0.3, 2, 0.1), I = R(0.5, 3, 0.5); return Q(`A source has e.m.f. ${E} V. When it supplies ${I} A its terminal p.d. is ${sf(V)} V. What is its internal resistance?`, (E - V) / I, 'Ω', `r = (E − V)/I = (${E} − ${sf(V)})/${I} = ${sf((E - V) / I)} Ω.`, [V / I, E / I]); },
    () => { const E1 = R(1, 2, 0.1), L1 = R(40, 80), L2 = R(30, 90); return Q(`A standard cell of e.m.f. ${sf(E1)} V balances at ${L1} cm on a potentiometer wire. An unknown cell balances at ${L2} cm. What is its e.m.f.?`, E1 * L2 / L1, 'V', `E₂ = E₁ × L₂/L₁ = ${sf(E1)}×${L2}/${L1} = ${sf(E1 * L2 / L1)} V.`, [E1 * L1 / L2, E1]); }
  ],
  mcq: [
    M('The terminal p.d. of a cell with internal resistance is less than its e.m.f. when…', 'Current is flowing', ['No current flows', 'It is new', 'It is in parallel'], 'Lost volts = Ir only exist when I ≠ 0.'),
    M('On a graph of terminal p.d. (y) against current (x), the gradient is…', '−r', ['E', 'R', '1/r'], 'V = E − Ir.'),
    M('In a potential divider with a thermistor at the bottom, as temperature rises V_out across the thermistor…', 'Falls', ['Rises', 'Stays the same', 'Reverses'], 'Thermistor resistance falls, so it gets a smaller share.'),
    M('A potentiometer measures e.m.f. accurately because at balance…', 'No current flows from the cell being tested', ['Maximum current flows', 'The wire is hot', 'Internal resistance doubles'], 'No current → no lost volts.'),
    M('Maximum power is transferred to a load when…', 'Load resistance equals internal resistance', ['Load resistance is zero', 'Load resistance is very large', 'Current is zero'], 'Maximum power theorem.'),
    M('An LDR in a potential divider is useful because its resistance changes with…', 'Light intensity', ['Temperature', 'Pressure', 'Sound'], 'Light-dependent resistor.')
  ],
  yt: ytSet('internal resistance potential divider', [YT('Measuring internal resistance', 'internal resistance experiment A level physics', 'Practical')]),
  exp: [
    ['E.m.f. and internal resistance of a cell', 'Connect a cell to a variable resistor with an ammeter and voltmeter. Plot V against I — the y-intercept is E and the gradient is −r.', 'emf and internal resistance experiment'],
    ['Make a light sensor', 'Build a potential divider from a fixed resistor and an LDR. Measure V_out as you cover the LDR with your hand.', 'LDR potential divider circuit demonstration']
  ],
  story: ['Volta\'s pile', 'In 1800 Alessandro Volta stacked discs of zinc and copper separated by brine-soaked cloth — the first battery. Napoleon was so impressed he made Volta a count. The volt is named after him.']
});

CH.push({
  id: '23', n: '23', ord: 23, sec: 'elec', lvl: 'A', title: 'Capacitance',
  tag: 'Storing charge and energy, capacitors in series and parallel, charging and discharging.',
  book: ['23.1 Capacitors in use', '23.2 Energy stored', '23.3 Parallel', '23.4 Series', '23.5 vs resistors', '23.6 Networks', '23.7 Charge & discharge'],
  learn: [
    ['Capacitance', 'A capacitor stores separated charge: C = Q/V, in farads (F). Two plates hold +Q and −Q. Practical capacitors are often μF or nF.'],
    ['Energy stored', 'Energy = area under a Q–V graph = ½QV = ½CV² = Q²/2C. Only half the energy from the supply ends up stored — the rest is dissipated in resistance.'],
    ['Series and parallel', 'Opposite to resistors! Parallel: C = C₁ + C₂. Series: 1/C = 1/C₁ + 1/C₂.'],
    ['Discharging', 'Through a resistor, charge, current and p.d. all fall exponentially: x = x₀e^(−t/CR). The time constant τ = CR (in seconds); after one time constant the value has fallen to 1/e ≈ 37% of its start.'],
    ['Charging', 'Q rises towards its maximum as Q = Q₀(1 − e^(−t/RC)), while current falls exponentially. After about 5RC it is effectively fully charged.']
  ],
  eq: [['C = Q / V', 'capacitance'], ['W = ½QV = ½CV²', 'energy stored'], ['C = C₁ + C₂', 'parallel'], ['1/C = 1/C₁ + 1/C₂', 'series'], ['x = x₀ e^(−t/RC)', 'discharge (Q, V or I)'], ['τ = RC', 'time constant']],
  tip: 'After one time constant the value drops to 0.37 of its start; after two, 0.37² ≈ 0.14.',
  life: [
    ['Camera flash', 'A capacitor charges slowly from a small battery, then dumps its energy in a fraction of a second through the flash tube.'],
    ['Defibrillators', 'A capacitor charged to thousands of volts delivers a controlled jolt to restart a heart\'s rhythm.'],
    ['Touchscreens', 'Your finger changes the capacitance at a point on the screen, which the phone detects as a touch.']
  ],
  comic: [
    P(`${C.line(140, 50, 140, 150, { w: 6 })}${C.line(180, 50, 180, 150, { w: 6 })}${C.txt(125, 100, '+ + +', { size: 14, c: '#ff5a4e' })}${C.txt(200, 100, '− − −', { size: 14, c: '#2bb3ff' })}${C.guy(70, 130, { c: '#ffd84d', mood: 'evil' })}${C.say(190, 10, 'I store charge... and release it ALL at once.', { n: 16 })}`, 'Capacitors store separated charge — and energy.'),
    P(`${C.line(40, 170, 300, 170)}${C.line(40, 170, 40, 20)}${C.path('M40 40 Q90 140 300 165', { c: '#ff5a4e', w: 3 })}${C.line(95, 170, 95, 115, { dash: 1 })}${C.txt(95, 188, 'RC', { size: 12 })}${C.txt(130, 112, '37%', { size: 12 })}${C.guy(230, 80, { c: '#3ee0a8', mood: 'think', s: 0.8 })}`, 'Exponential discharge: same fraction lost every time constant.')
  ],
  gen: [
    () => { const C_ = R(1, 1000), V = R(2, 50); return Q(`A ${C_} μF capacitor is charged to ${V} V. How much charge does it store?`, C_ * 1e-6 * V, 'C', `Q = CV = ${C_}×10⁻⁶ × ${V} = ${sf(C_ * 1e-6 * V)} C.`, [C_ * V, C_ * 1e-6 / V]); },
    () => { const C_ = R(10, 5000, 10), V = R(5, 400, 5); const W = 0.5 * C_ * 1e-6 * V * V; return Q(`How much energy is stored in a ${C_} μF capacitor charged to ${V} V?`, W, 'J', `W = ½CV² = ½×${C_}×10⁻⁶×${V}² = ${sf(W)} J.`, [C_ * 1e-6 * V * V, 0.5 * C_ * 1e-6 * V]); },
    () => { const a = R(1, 100), b = R(1, 100); return Q(`Capacitors of ${a} μF and ${b} μF are connected in series. What is the combined capacitance?`, 1 / (1 / a + 1 / b), 'μF', `1/C = 1/${a} + 1/${b} → C = ${sf(1 / (1 / a + 1 / b))} μF.`, [a + b, Math.abs(a - b) || 2 * a]); },
    () => { const a = R(1, 100), b = R(1, 100), c = R(1, 100); return Q(`Capacitors of ${a} μF, ${b} μF and ${c} μF are connected in parallel. Total capacitance?`, a + b + c, 'μF', `Parallel: add them: ${a + b + c} μF.`, [1 / (1 / a + 1 / b + 1 / c), (a + b + c) / 3]); },
    () => { const Rk = R(1, 100), Cu = R(10, 1000, 10); return Q(`What is the time constant for a ${Cu} μF capacitor discharging through ${Rk} kΩ?`, Rk * 1e3 * Cu * 1e-6, 's', `τ = RC = ${Rk}×10³ × ${Cu}×10⁻⁶ = ${sf(Rk * 1e3 * Cu * 1e-6)} s.`, [Rk * Cu, Rk * 1e3 / (Cu * 1e-6) / 1e9]); },
    () => { const V0 = R(5, 20), tau = R(1, 10), t = R(1, 15); const V = V0 * Math.exp(-t / tau); return Q(`A capacitor charged to ${V0} V discharges with time constant ${tau} s. What is the p.d. after ${t} s?`, V, 'V', `V = V₀e^(−t/RC) = ${V0}×e^(−${t}/${tau}) = ${sf(V)} V.`, [V0 * (1 - Math.exp(-t / tau)), V0 * Math.exp(-tau / t)]); }
  ],
  mcq: [
    M('Capacitors in parallel…', 'Add directly: C = C₁ + C₂', ['Add as reciprocals', 'Multiply', 'Always equal the smallest'], 'Opposite to resistors.'),
    M('The time constant RC is the time for the charge on a discharging capacitor to fall to about…', '37% of its initial value', ['50%', '0%', '63%'], 'e⁻¹ ≈ 0.37.'),
    M('The energy stored in a capacitor equals…', 'The area under its Q–V graph', ['The gradient of its Q–V graph', 'QV', 'Q/V'], 'Area = ½QV.'),
    M('Doubling the p.d. across a capacitor multiplies the stored energy by…', '4', ['2', '√2', '8'], 'W = ½CV².'),
    M('One farad is equivalent to…', 'One coulomb per volt', ['One volt per coulomb', 'One joule per coulomb', 'One ohm second⁻¹'], 'C = Q/V.'),
    M('While a capacitor charges through a resistor, the current…', 'Decreases exponentially', ['Increases steadily', 'Stays constant', 'Increases exponentially'], 'As V across C rises, less p.d. drives current through R.')
  ],
  yt: ytSet('capacitance capacitors charging discharging time constant', [YT('Capacitor discharge experiment', 'capacitor discharge experiment A level physics', 'Practical')]),
  exp: [
    ['Discharge curve', 'Charge a large capacitor (e.g. 1000 μF), then discharge it through a 100 kΩ resistor while recording p.d. every 10 s. Plot ln V against t: gradient = −1/RC.', 'capacitor discharge ln V against t experiment'],
    ['Capacitor-powered LED', 'Charge a supercapacitor from a battery, disconnect, and watch it run an LED that slowly fades — exponential decay you can see.', 'supercapacitor LED demonstration']
  ],
  story: ['The Leyden jar', 'In 1745–46 experimenters in Germany and Leiden stored charge in a water-filled glass jar. Pieter van Musschenbroek touched one and received a shock so violent he said he would not repeat it "for the whole kingdom of France". It was the first capacitor.']
});
