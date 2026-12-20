/* Matter & thermal (7, 19, 20) and Waves (12, 13, 14) */
CH.push({
  id: '7', n: '7', ord: 7, sec: 'matter', lvl: 'AS', title: 'Matter and materials',
  tag: 'Density, pressure, upthrust, stretching materials and elastic energy.',
  book: ['7.1 Density', '7.2 Pressure', '7.3 Archimedes\' principle', '7.4 Compressive & tensile forces', '7.5 Stretching materials', '7.6 Elastic potential energy'],
  learn: [
    ['Density and pressure', 'Density ρ = m/V (kg m⁻³). Pressure p = F/A (Pa = N m⁻²). In a fluid, pressure increases with depth: Δp = ρgΔh.'],
    ['Upthrust', 'A submerged object feels an upward force equal to the weight of fluid it displaces (Archimedes). Upthrust = ρ_fluid × V × g. It floats if upthrust can equal its weight.'],
    ['Hooke\'s law', 'For a spring, extension is proportional to force up to the limit of proportionality: F = kx, where k is the spring constant (N m⁻¹).'],
    ['Stress, strain, Young modulus', 'Stress σ = F/A, strain ε = x/L (no unit). Young modulus E = stress/strain describes the stiffness of the material itself, not the shape of the sample.'],
    ['Elastic and plastic', 'Elastic deformation is undone when the load is removed; plastic deformation is permanent. Elastic potential energy = area under the force–extension graph = ½Fx = ½kx² (in the Hooke\'s law region).']
  ],
  eq: [['ρ = m / V', 'density'], ['p = F / A', 'pressure'], ['Δp = ρgΔh', 'pressure change with depth'], ['F = kx', 'Hooke\'s law'], ['E = σ / ε = FL / Ax', 'Young modulus'], ['Eₚ = ½Fx = ½kx²', 'elastic potential energy']],
  tip: 'Young modulus questions: convert mm² areas to m² (× 10⁻⁶) — the most common lost mark.',
  life: [
    ['Ships made of steel', 'Steel is denser than water, but a hull shape displaces a huge volume of water, giving enough upthrust to float.'],
    ['Snowshoes and stilettos', 'Same weight, very different areas: snowshoes spread force (low pressure), stiletto heels concentrate it (high pressure — they dent floors).'],
    ['Bungee cords', 'The cord stores elastic potential energy as it stretches, decelerating the jumper smoothly.']
  ],
  comic: [
    P(`${C.path('M0 110 H320', { c: '#2bb3ff', w: 3 })}<rect x="0" y="110" width="320" height="90" fill="#2bb3ff" opacity=".25"/>${C.path('M90 110 L110 140 H210 L230 110 Z', { fill: '#ff5a4e' })}${C.guy(160, 88, { c: '#ffd84d', mood: 'cool', s: 0.8 })}${C.arrow(160, 190, 160, 150, { label: 'upthrust', dx: 30 })}${C.say(190, 10, 'Displace enough water and even steel floats.', { n: 16 })}`, 'Archimedes: upthrust = weight of fluid pushed aside.'),
    P(`${C.line(160, 10, 160, 22, { w: 5 })}<g transform="rotate(90 160 22)">${C.spring(160, 22, 260, 9)}</g>${C.box(140, 122, 40, 30, '#ffd84d', 'F')}${C.guy(250, 150, { c: '#3ee0a8', mood: 'happy' })}${C.say(200, 30, 'Double the force, double the stretch. Hooke!', { n: 14 })}`, 'Hooke\'s law: F = kx, until the limit of proportionality.')
  ],
  gen: [
    () => { const m = R(0.1, 50, 0.1), V = R(1, 50) / 1000; return Q(`A block of mass ${sf(m)} kg has volume ${sf(V)} m³. What is its density?`, m / V, 'kg m⁻³', `ρ = m/V = ${sf(m)}/${sf(V)} = ${sf(m / V)} kg m⁻³.`, [V / m, m * V]); },
    () => { const h = R(1, 100); return Q(`What is the extra pressure due to water at a depth of ${h} m? (ρ = 1000 kg m⁻³)`, 1000 * K.g * h, 'Pa', `Δp = ρgh = 1000×9.81×${h} = ${sf(1000 * K.g * h)} Pa.`, [1000 * h, K.g * h]); },
    () => { const F = R(1, 20), x = R(1, 20) / 100; return Q(`A spring extends ${x * 100} cm under a ${F} N load. What is the spring constant?`, F / x, 'N m⁻¹', `k = F/x = ${F}/${x} = ${sf(F / x)} N m⁻¹.`, [F * x, F / (x * 100)]); },
    () => { const k = R(20, 500, 10), x = R(1, 15) / 100; return Q(`A spring with k = ${k} N m⁻¹ is stretched ${x * 100} cm. How much elastic potential energy is stored?`, 0.5 * k * x * x, 'J', `E = ½kx² = ½×${k}×${x}² = ${sf(0.5 * k * x * x)} J.`, [k * x * x, 0.5 * k * x]); },
    () => { const F = R(50, 500, 10), A = R(0.1, 2, 0.1), L = R(1, 3, 0.5), x = R(0.5, 3, 0.1); const E = F * L / (A * 1e-6 * x * 1e-3); return Q(`A wire of length ${L} m and cross-section ${sf(A)} mm² stretches ${sf(x)} mm under ${F} N. What is its Young modulus?`, E, 'Pa', `E = FL/(Ax) = ${F}×${L} / (${sf(A)}×10⁻⁶ × ${sf(x)}×10⁻³) = ${sf(E)} Pa.`, [F * L / (A * x), E / 1000]); },
    () => { const V = R(1, 20) / 1000, rho = pick([1000, 1030, 800]); return Q(`An object of volume ${sf(V)} m³ is fully submerged in a liquid of density ${rho} kg m⁻³. What is the upthrust?`, rho * V * K.g, 'N', `Upthrust = ρVg = ${rho}×${sf(V)}×9.81 = ${sf(rho * V * K.g)} N.`, [rho * V, V * K.g]); }
  ],
  mcq: [
    M('The Young modulus depends on…', 'The material only', ['The length of the wire', 'The cross-sectional area', 'The load applied'], 'It is a property of the material; stress and strain remove the shape.'),
    M('Strain has units of…', 'None (it is a ratio)', ['Pa', 'N m⁻¹', 'm'], 'Extension ÷ original length.'),
    M('The area under a force–extension graph equals…', 'Work done / elastic energy stored', ['The spring constant', 'The Young modulus', 'The stress'], 'Area = ∫F dx = work done.'),
    M('Upthrust on a submerged object equals…', 'The weight of fluid displaced', ['The object\'s weight', 'The object\'s mass', 'The pressure at the bottom'], 'Archimedes\' principle.'),
    M('Plastic deformation means…', 'The material does not return to its original shape', ['The material obeys Hooke\'s law', 'The material is made of plastic', 'The material is very stiff'], 'Permanent change after the elastic limit.'),
    M('The pascal is equivalent to…', 'N m⁻²', ['N m', 'kg m⁻³', 'N m⁻¹'], 'Pressure = force/area.')
  ],
  yt: ytSet('Young modulus stress strain Hooke\'s law', [YT('Archimedes principle and upthrust', 'Archimedes principle upthrust A level physics', 'Upthrust')]),
  exp: [
    ['Young modulus of copper wire', 'Clamp a long thin wire, hang masses on it and measure extension with a vernier scale or marker. Measure the diameter with a micrometer in several places. Plot stress against strain — gradient = Young modulus.', 'Young modulus copper wire experiment'],
    ['Eureka can', 'Lower an object into a full displacement can and catch the overflow. Weigh the water: it equals the upthrust (and the drop in the object\'s apparent weight).', 'eureka can Archimedes experiment']
  ],
  story: ['Eureka!', 'Archimedes was asked whether a king\'s crown was pure gold. The story says he noticed water rising as he stepped into his bath, realised he could measure the crown\'s volume — and ran through the streets shouting "Eureka!" ("I have found it!").']
});

CH.push({
  id: '19', n: '19', ord: 19, sec: 'matter', lvl: 'A', title: 'Thermal physics',
  tag: 'Changes of state, internal energy, temperature scales and heat capacity.',
  book: ['19.1 Changes of state', '19.2 Energy changes', '19.3 Internal energy', '19.4 Meaning of temperature', '19.5 Thermometers', '19.6 Calculating energy changes'],
  learn: [
    ['Internal energy', 'The sum of the random kinetic and potential energies of all the molecules. Heating raises kinetic energy (temperature rises) or potential energy (state changes).'],
    ['Changes of state', 'During melting or boiling the temperature stays constant: energy goes into breaking bonds (increasing potential energy), not speeding molecules up.'],
    ['First law of thermodynamics', 'ΔU = q + W: the increase in internal energy equals heat supplied to the system plus work done on it.'],
    ['Temperature and absolute zero', 'Thermodynamic temperature in kelvin: T(K) = θ(°C) + 273.15. Absolute zero (0 K) is where a system has minimum internal energy.'],
    ['Specific heat & latent heat', 'Specific heat capacity c: energy to raise 1 kg by 1 K (E = mcΔθ). Specific latent heat L: energy to change the state of 1 kg without temperature change (E = mL).']
  ],
  eq: [['ΔU = q + W', 'first law (W = work done ON the system)'], ['T / K = θ / °C + 273.15', 'kelvin conversion'], ['E = mcΔθ', 'specific heat capacity'], ['E = mL', 'specific latent heat'], ['W = pΔV', 'work done on/by a gas at constant pressure']],
  tip: 'A temperature CHANGE of 1 °C is the same as 1 K — no 273 needed for Δθ.',
  life: [
    ['Sweating', 'Evaporating sweat takes latent heat from your skin. The fastest molecules escape, lowering the average kinetic energy of the rest — you cool down.'],
    ['Coastal climates', 'Water\'s huge specific heat capacity (4200 J kg⁻¹ K⁻¹) means seas warm and cool slowly, keeping coastal towns milder.'],
    ['Steam burns', 'Steam at 100 °C burns worse than water at 100 °C because it releases its latent heat as it condenses on your skin.']
  ],
  comic: [
    P(`<rect x="40" y="20" width="240" height="160" fill="none"/>${C.path('M30 170 L80 110 L170 110 L210 60 L290 60', { w: 3, c: '#ff5a4e' })}${C.txt(125, 100, 'melting: flat!', { size: 12 })}${C.txt(250, 50, 'boiling: flat!', { size: 12 })}${C.guy(110, 150, { c: '#2bb3ff', mood: 'think', s: 0.8 })}${C.say(130, 130, 'Heating but not warming?', { n: 26 })}`, 'At a change of state, energy breaks bonds instead of raising temperature.'),
    P(`${C.guy(90, 120, { c: '#ff5a4e', mood: 'shock' })}${C.sweat(115, 95)}${C.sweat(65, 100)}${C.path('M90 70 q-6 -12 0 -24 q6 -12 0 -24', { c: '#9ad1ff', w: 2 })}${C.guy(230, 120, { c: '#3ee0a8', mood: 'cool' })}${C.say(150, 20, 'The fast ones escaped. You are now cooler.', { n: 16, tail: 'r' })}`, 'Evaporation cools: the most energetic molecules leave.')
  ],
  gen: [
    () => { const m = R(0.1, 5, 0.1), d = R(5, 80); const c = pick([4200, 900, 390, 2100]); return Q(`How much energy raises ${sf(m)} kg of a substance (c = ${c} J kg⁻¹ K⁻¹) by ${d} K?`, m * c * d, 'J', `E = mcΔθ = ${sf(m)}×${c}×${d} = ${sf(m * c * d)} J.`, [c * d, m * c * (d + 273)]); },
    () => { const m = R(0.05, 2, 0.05); const L = pick([[3.34e5, 'ice → water (L = 3.34 × 10⁵ J kg⁻¹)'], [2.26e6, 'water → steam (L = 2.26 × 10⁶ J kg⁻¹)']]); return Q(`How much energy is needed to change ${sf(m)} kg of ${L[1]} at constant temperature?`, m * L[0], 'J', `E = mL = ${sf(m)}×${sf(L[0])} = ${sf(m * L[0])} J.`, [L[0] / m, m * L[0] * 4.2]); },
    () => { const t = R(-200, 400); return Q(`Convert ${t} °C to kelvin.`, t + 273.15, 'K', `T = θ + 273.15 = ${sf(t + 273.15, 4)} K.`, [t - 273.15, t + 100]); },
    () => { const P = R(20, 2000, 10), t = R(60, 600, 30), m = R(0.2, 2, 0.1), d = R(5, 40); const c = P * t / (m * d); return Q(`A ${P} W heater warms ${sf(m)} kg of liquid by ${d} K in ${t} s. Assuming no losses, what is the specific heat capacity?`, c, 'J kg⁻¹ K⁻¹', `Pt = mcΔθ → c = ${P}×${t}/(${sf(m)}×${d}) = ${sf(c)} J kg⁻¹ K⁻¹.`, [P / (m * d), P * t / m]); },
    () => { const q = R(450, 900, 50), W = R(50, 400, 50) * pick([1, -1]); return Q(`A gas is given ${q} J of heat and ${W >= 0 ? W + ' J of work is done on it' : -W + ' J of work is done BY it'}. What is the change in internal energy?`, q + W, 'J', `ΔU = q + W = ${q} + (${W}) = ${q + W} J.`, [q - W, q]); }
  ],
  mcq: [
    M('During melting, the temperature of a pure substance…', 'Stays constant', ['Rises steadily', 'Falls', 'Rises then falls'], 'Energy goes into potential energy of molecules.'),
    M('Internal energy is…', 'The sum of random kinetic and potential energies of the molecules', ['The temperature of the object', 'The kinetic energy of the whole object', 'The heat in the object'], 'Definition.'),
    M('Absolute zero is…', '0 K, the temperature of minimum internal energy', ['0 °C', '−100 °C', 'Where all matter disappears'], '−273.15 °C.'),
    M('Evaporation cools a liquid because…', 'The fastest molecules escape, lowering the mean kinetic energy', ['The liquid loses mass', 'Air is cold', 'Bonds are formed'], 'Only high-energy molecules leave the surface.'),
    M('In ΔU = q + W, W is…', 'Work done on the system', ['Work done by the system', 'Weight', 'Power'], 'Cambridge convention.'),
    M('Two objects are in thermal equilibrium when…', 'They are at the same temperature', ['They have the same internal energy', 'They have the same mass', 'No heat has ever flowed'], 'No net energy flows between them.')
  ],
  yt: ytSet('thermal physics specific heat capacity latent heat internal energy', [YT('First law of thermodynamics', 'first law of thermodynamics A level physics', 'Thermodynamics')]),
  exp: [
    ['Specific heat capacity of a metal block', 'Put an electric heater and thermometer into holes in an insulated aluminium block. Measure energy supplied (VIt) and temperature rise; c = E/(mΔθ).', 'specific heat capacity aluminium block experiment'],
    ['Heating curve of ice', 'Heat crushed ice steadily and record temperature every 30 s until it boils. You\'ll see flat sections at 0 °C and 100 °C.', 'heating curve ice to steam experiment']
  ],
  story: ['Joule and the waterfall', 'James Joule believed heat was energy, not a fluid. On his honeymoon in Switzerland he reportedly tried to measure the temperature difference between the top and bottom of a waterfall — falling water should warm up slightly!']
});

CH.push({
  id: '20', n: '20', ord: 20, sec: 'matter', lvl: 'A', title: 'Ideal gases',
  tag: 'The mole, gas laws, pV = nRT and the kinetic model of a gas.',
  book: ['20.1 Particles of a gas', '20.2 Explaining pressure', '20.3 Measuring gases', '20.4 Boyle\'s law', '20.5 Changing temperature', '20.6 Ideal gas equation', '20.7 Kinetic model', '20.8 Temperature & KE'],
  learn: [
    ['The mole', 'One mole contains N_A = 6.02 × 10²³ particles. Number of molecules N = n × N_A.'],
    ['Gas laws', 'Boyle: pV = constant (fixed T). Charles: V ∝ T (fixed p). Pressure law: p ∝ T (fixed V). T must be in kelvin.'],
    ['Ideal gas equation', 'pV = nRT (n moles, R = 8.31 J mol⁻¹ K⁻¹) or pV = NkT (N molecules, k = 1.38 × 10⁻²³ J K⁻¹).'],
    ['Kinetic model', 'Gas pressure comes from molecules colliding with the walls and changing momentum. pV = ⅓Nm⟨c²⟩ where ⟨c²⟩ is the mean square speed.'],
    ['Temperature means energy', 'Average kinetic energy of a molecule = (3/2)kT. Double the kelvin temperature and the molecules have double the average kinetic energy.']
  ],
  eq: [['pV = nRT', 'ideal gas equation (moles)'], ['pV = NkT', 'ideal gas equation (molecules)'], ['pV = ⅓Nm⟨c²⟩', 'kinetic theory'], ['½m⟨c²⟩ = (3/2)kT', 'mean KE of a molecule'], ['k = R / N_A', 'Boltzmann constant']],
  tip: 'Convert to kelvin and to m³ (1 cm³ = 10⁻⁶ m³, 1 litre = 10⁻³ m³) before using pV = nRT.',
  life: [
    ['Tyre pressure', 'Tyres are checked cold: after a long drive the air inside is hotter, so its pressure is higher (pressure law).'],
    ['Hot-air balloons', 'Heating the air makes it expand; the balloon holds less mass of air than the cool air it displaces, so upthrust lifts it.'],
    ['Aerosol warnings', '"Do not heat": a sealed can at constant volume — raising T raises p until the can could burst.']
  ],
  comic: [
    P(`<rect x="60" y="30" width="200" height="140" fill="none" stroke="#1b1640" stroke-width="3"/>${[[90, 60], [180, 140], [230, 70], [120, 130], [200, 100]].map(p => C.ball(p[0], p[1], 7, '#ff5a4e')).join('')}${C.arrow(230, 70, 255, 50)}${C.arrow(90, 60, 70, 80)}${C.guy(160, 95, { c: '#ffd84d', mood: 'shock', s: 0.6 })}${C.say(170, 4, 'Bonk! Bonk! That is pressure.', { n: 18 })}`, 'Pressure = molecules hitting the walls and bouncing off.'),
    P(`${C.guy(80, 130, { c: '#2bb3ff', mood: 'sad' })}${C.txt(80, 185, '100 K: slow', { size: 12 })}${C.guy(240, 130, { c: '#ff5a4e', mood: 'shock' })}${C.lines(220, 110, 3)}${C.txt(240, 185, '200 K: 2× KE', { size: 12 })}${C.say(110, 14, 'Temperature is just average molecular zoom.', { n: 22 })}`, 'Mean kinetic energy ∝ kelvin temperature.')
  ],
  gen: [
    () => { const n = R(0.5, 5, 0.5), T = R(250, 400), V = R(5, 50) / 1000; return Q(`${n} mol of an ideal gas at ${T} K occupies ${sf(V)} m³. What is its pressure?`, n * K.Rg * T / V, 'Pa', `p = nRT/V = ${n}×8.31×${T}/${sf(V)} = ${sf(n * K.Rg * T / V)} Pa.`, [n * K.Rg * (T - 273) / V, n * T / V]); },
    () => { const p1 = R(100, 300, 10), V1 = R(1, 10), V2 = R(1, 10); return Q(`A gas at ${p1} kPa has volume ${V1} litres. At constant temperature it is changed to ${V2} litres. What is the new pressure?`, p1 * V1 / V2, 'kPa', `Boyle: p₁V₁ = p₂V₂ → p₂ = ${p1}×${V1}/${V2} = ${sf(p1 * V1 / V2)} kPa.`, [p1 * V2 / V1, p1]); },
    () => { const T = R(200, 1000, 10); const E = 1.5 * K.kB * T; return Q(`What is the mean kinetic energy of a molecule in a gas at ${T} K?`, E, 'J', `⟨E⟩ = (3/2)kT = 1.5×1.38×10⁻²³×${T} = ${sf(E)} J.`, [K.kB * T, 0.5 * K.kB * T]); },
    () => { const p = R(1, 3, 0.5) * 1e5, T1 = R(270, 300), T2 = R(310, 400); return Q(`A sealed tyre is at ${sf(p)} Pa at ${T1} K. What is its pressure at ${T2} K? (constant volume)`, p * T2 / T1, 'Pa', `p ∝ T: p₂ = ${sf(p)} × ${T2}/${T1} = ${sf(p * T2 / T1)} Pa.`, [p * (T2 - 273) / (T1 - 273), p * T1 / T2]); },
    () => { const n = R(0.1, 10, 0.1); return Q(`How many molecules are in ${sf(n)} mol of gas?`, n * K.NA, '', `N = n × N_A = ${sf(n)}×6.02×10²³ = ${sf(n * K.NA)}.`, [n / K.NA, n * K.NA / 1000]); }
  ],
  mcq: [
    M('In pV = nRT, the temperature must be in…', 'Kelvin', ['Degrees Celsius', 'Fahrenheit', 'Any unit'], 'Only kelvin is proportional to molecular KE.'),
    M('Which is NOT an assumption of the kinetic model?', 'Molecules attract each other strongly', ['Collisions are elastic', 'Molecular volume is negligible', 'Motion is random'], 'Ideal gas: no intermolecular forces (except during collisions).'),
    M('Gas pressure on a wall is caused by…', 'Change of momentum of molecules hitting it', ['Weight of the gas', 'Molecules sticking to it', 'Heat flowing into it'], 'Force = rate of change of momentum.'),
    M('If kelvin temperature doubles, the mean kinetic energy of the molecules…', 'Doubles', ['Quadruples', 'Stays the same', 'Increases by √2'], '½m⟨c²⟩ = (3/2)kT.'),
    M('Boyle\'s law applies when…', 'Temperature and amount of gas are constant', ['Pressure is constant', 'Volume is constant', 'Gas is heated'], 'pV = constant.'),
    M('The Boltzmann constant k equals…', 'R / N_A', ['R × N_A', 'N_A / R', 'R / T'], 'Gas constant per molecule.')
  ],
  yt: ytSet('ideal gas equation kinetic theory', [YT('Boyle\'s law experiment', 'Boyle\'s law experiment A level physics', 'Gas laws')]),
  exp: [
    ['Boyle\'s law apparatus', 'Trap air in a sealed tube above oil and increase pressure with a pump. Plot p against 1/V — a straight line through the origin.', 'Boyle\'s law experiment oil column'],
    ['Absolute zero from a flask', 'Heat a sealed flask of air in a water bath and measure pressure at several temperatures. Extend the p–θ line back to p = 0: it hits about −273 °C.', 'pressure law absolute zero experiment']
  ],
  story: ['Brownian motion and proof of atoms', 'In 1827 botanist Robert Brown saw pollen grains jiggle randomly in water. In 1905 Einstein explained it as constant bombardment by invisible water molecules — and Jean Perrin\'s measurements finally convinced doubters that atoms are real.']
});

CH.push({
  id: '12', n: '12', ord: 12, sec: 'waves', lvl: 'AS', title: 'Waves',
  tag: 'Describing waves, wave speed, intensity, the Doppler effect, EM waves and polarisation.',
  book: ['12.1 Describing waves', '12.2 Longitudinal & transverse', '12.3 Wave energy', '12.4 Wave speed', '12.5 Doppler effect', '12.6–12.9 EM waves', '12.10 Polarisation'],
  learn: [
    ['Describing a wave', 'Displacement, amplitude A, wavelength λ, period T, frequency f = 1/T, and phase difference. Waves transfer energy without transferring matter.'],
    ['Transverse vs longitudinal', 'Transverse: oscillations perpendicular to energy transfer (light, waves on strings). Longitudinal: oscillations parallel, with compressions and rarefactions (sound).'],
    ['Wave speed and intensity', 'v = fλ. Intensity = power per unit area (W m⁻²) and is proportional to amplitude squared: double the amplitude, four times the intensity.'],
    ['Doppler effect', 'A moving source squashes waves in front (higher frequency) and stretches them behind (lower frequency): f_o = f_s v/(v ± v_s), with + when the source moves away.'],
    ['EM spectrum and polarisation', 'All EM waves travel at c = 3.00 × 10⁸ m s⁻¹ in a vacuum: radio, microwave, IR, visible (400–700 nm), UV, X-ray, gamma. Only transverse waves can be polarised; Malus\'s law I = I₀cos²θ.']
  ],
  eq: [['v = fλ', 'wave equation'], ['f = 1 / T', 'frequency'], ['I = P / A, I ∝ A²', 'intensity'], ['f_o = f_s v / (v ± v_s)', 'Doppler (+ receding, − approaching)'], ['I = I₀ cos² θ', 'Malus\'s law']],
  tip: 'Doppler sign check: approaching source → observed frequency must be HIGHER, so use the minus sign.',
  life: [
    ['Ambulance sirens', 'The siren\'s pitch drops as the ambulance passes you — the Doppler effect in your own street.'],
    ['Polarised sunglasses', 'Glare from water and roads is partly polarised horizontally; vertical polarising lenses block it.'],
    ['Speed guns and weather radar', 'Microwaves bounced off a moving car or raindrops come back Doppler-shifted, revealing their speed.']
  ],
  comic: [
    P(`${C.ground(175)}${C.car(160, 168, '#ffffff')}${C.box(150, 128, 20, 8, '#ff5a4e', '')}${[0, 1, 2].map(i => `<path d="M${200 + i * 10} 110 q8 22 0 44" stroke="#1b1640" stroke-width="2" fill="none"/>`).join('')}${[0, 1, 2].map(i => `<path d="M${115 - i * 22} 110 q-10 22 0 44" stroke="#1b1640" stroke-width="2" fill="none"/>`).join('')}${C.guy(290, 150, { c: '#ff5a4e', mood: 'shock', s: 0.7 })}${C.guy(30, 150, { c: '#2bb3ff', mood: 'sad', s: 0.7 })}${C.say(90, 12, 'Front: NEEE! Back: nooowww...', { n: 18 })}`, 'Doppler: squashed waves ahead, stretched waves behind.'),
    P(`${C.wave(20, 100, 280, 40, 2, '#2bb3ff', 4)}${C.arrow(55, 140, 155, 140, { label: 'λ', dy: 16 })}${C.arrow(30, 100, 30, 60, { label: 'A', dx: -12 })}${C.guy(260, 160, { c: '#ffd84d', mood: 'happy', s: 0.8 })}${C.say(170, 6, 'Energy moves. The water mostly bobs.', { n: 18 })}`, 'Wavelength, amplitude — and energy travelling without the medium.')
  ],
  gen: [
    () => { const f = R(100, 2000, 10), l = R(0.1, 3.4, 0.1); return Q(`A sound wave has frequency ${f} Hz and wavelength ${sf(l)} m. What is its speed?`, f * l, 'm s⁻¹', `v = fλ = ${f}×${sf(l)} = ${sf(f * l)} m s⁻¹.`, [f / l, l / f]); },
    () => { const l = R(400, 700, 10); return Q(`Light of wavelength ${l} nm travels at 3.00 × 10⁸ m s⁻¹. What is its frequency?`, 3e8 / (l * 1e-9), 'Hz', `f = c/λ = 3.00×10⁸ / ${l}×10⁻⁹ = ${sf(3e8 / (l * 1e-9))} Hz.`, [3e8 * l * 1e-9, 3e8 / l]); },
    () => { const fs = R(300, 1000, 10), vs = R(10, 40), app = Math.random() < 0.5; const fo = fs * 340 / (340 + (app ? -vs : vs)); return Q(`A siren of frequency ${fs} Hz moves ${app ? 'towards' : 'away from'} you at ${vs} m s⁻¹. Speed of sound 340 m s⁻¹. What frequency do you hear?`, fo, 'Hz', `f_o = f_s v/(v ${app ? '−' : '+'} v_s) = ${fs}×340/(340 ${app ? '−' : '+'} ${vs}) = ${sf(fo)} Hz.`, [fs * 340 / (340 + (app ? vs : -vs)), fs]); },
    () => { const I0 = R(10, 200, 10), th = pick([30, 45, 60, 20, 70]); const I = I0 * Math.cos(th * Math.PI / 180) ** 2; return Q(`Polarised light of intensity ${I0} W m⁻² passes through an analyser at ${th}° to its plane of polarisation. What intensity gets through?`, I, 'W m⁻²', `Malus: I = I₀cos²θ = ${I0}×cos²${th}° = ${sf(I)} W m⁻².`, [I0 * Math.cos(th * Math.PI / 180), I0 * Math.sin(th * Math.PI / 180) ** 2]); },
    () => { const I = R(2, 50), k = pick([2, 3, 0.5]); return Q(`A wave has intensity ${I} W m⁻². Its amplitude is multiplied by ${k}. What is the new intensity?`, I * k * k, 'W m⁻²', `I ∝ A²: ${I} × ${k}² = ${sf(I * k * k)} W m⁻².`, [I * k, I / k]); },
    () => { const T = R(1, 50) / 1000; return Q(`An oscilloscope shows a wave with period ${T * 1000} ms. What is its frequency?`, 1 / T, 'Hz', `f = 1/T = 1/${T} = ${sf(1 / T)} Hz.`, [T, 1000 / T]); }
  ],
  mcq: [
    M('Which type of wave can be polarised?', 'Transverse waves only', ['Longitudinal waves only', 'Both', 'Sound waves'], 'Polarisation restricts oscillations to one plane perpendicular to travel.'),
    M('Sound is a…', 'Longitudinal wave', ['Transverse wave', 'Electromagnetic wave', 'Stationary wave always'], 'Air particles oscillate along the direction of travel.'),
    M('If amplitude doubles, intensity…', 'Quadruples', ['Doubles', 'Halves', 'Stays the same'], 'I ∝ A².'),
    M('Which EM waves have the shortest wavelength?', 'Gamma rays', ['Radio waves', 'Microwaves', 'Visible light'], 'Gamma rays: below about 10⁻¹¹ m.'),
    M('An ambulance moves away from you. The pitch you hear is…', 'Lower than the siren\'s actual frequency', ['Higher', 'The same', 'Zero'], 'Wavefronts are stretched behind a receding source.'),
    M('Two points on a wave one wavelength apart have a phase difference of…', '2π rad (in phase)', ['π rad', 'π/2 rad', '0.5 rad'], 'One full cycle = 360° = 2π rad.')
  ],
  yt: ytSet('waves transverse longitudinal Doppler effect', [YT('Polarisation and Malus\'s law', 'polarisation Malus law A level physics', 'Polarisation')]),
  exp: [
    ['Measure the speed of sound', 'Stand 100 m from a wall and clap, matching your claps to the echoes. Time 20 claps: speed = 2 × 100 m × 20 ÷ time.', 'speed of sound echo clapping experiment'],
    ['Polaroid filters', 'Look at a phone screen (LCDs give out polarised light) through polarised sunglasses and rotate them. The screen goes dark at 90°.', 'polarisation filter LCD screen demonstration']
  ],
  story: ['Christian Doppler and the trumpet train', 'Doppler predicted the effect in 1842. In 1845 Buys Ballot tested it in the Netherlands by putting trumpeters on a moving train while musicians with perfect pitch stood beside the track and noted the change in pitch.']
});

CH.push({
  id: '13', n: '13', ord: 13, sec: 'waves', lvl: 'AS', title: 'Superposition of waves',
  tag: 'Superposition, diffraction, interference, Young\'s slits and diffraction gratings.',
  book: ['13.1 Principle of superposition', '13.2 Diffraction', '13.3 Interference', '13.4 Young double-slit', '13.5 Diffraction gratings'],
  learn: [
    ['Superposition', 'When two waves meet, the resultant displacement is the sum of the individual displacements. Waves pass through each other unchanged afterwards.'],
    ['Diffraction', 'Waves spread out when they pass through a gap or round an edge. Most spreading when the gap is about the same size as the wavelength.'],
    ['Interference and coherence', 'Coherent sources have a constant phase difference. Path difference nλ → constructive (bright/loud); (n + ½)λ → destructive (dark/quiet).'],
    ['Young\'s double slits', 'Light through two narrow slits gives evenly spaced bright and dark fringes. Fringe spacing x = λD/a. This proved light is a wave.'],
    ['Diffraction gratings', 'Thousands of slits per mm give sharp, widely spaced bright maxima: d sin θ = nλ, with d = 1/(lines per metre). Used to measure wavelengths precisely.']
  ],
  eq: [['path diff = nλ', 'constructive interference'], ['path diff = (n + ½)λ', 'destructive interference'], ['λ = ax / D', 'double slit (fringe spacing x)'], ['d sin θ = nλ', 'diffraction grating']],
  tip: 'For gratings, find the maximum order with sin θ ≤ 1: n_max = d/λ rounded DOWN.',
  life: [
    ['Noise-cancelling headphones', 'A microphone hears outside noise and the headphones play the same wave inverted — destructive superposition makes it quiet.'],
    ['Rainbow colours on CDs', 'The tightly packed tracks act as a diffraction grating, splitting white light into colours.'],
    ['Radio round hills', 'Long-wave radio (λ in km) diffracts around hills, reaching valleys that TV signals (short λ) cannot.']
  ],
  comic: [
    P(`${C.wave(20, 70, 280, 22, 3, '#2bb3ff', 3)}${C.wave(20, 70, 280, 22, 3, '#ff5a4e', 2)}${C.txt(160, 120, 'in phase → BIG', { size: 13 })}${C.wave(20, 160, 280, 0.1, 3, '#1b1640', 3)}${C.txt(160, 190, 'antiphase → silence', { size: 13 })}${C.guy(290, 30, { c: '#ffd84d', mood: 'cool', s: 0.55 })}`, 'Add the displacements: crests + crests grow, crest + trough cancel.'),
    P(`${C.line(110, 20, 110, 70, { w: 6 })}${C.line(110, 90, 110, 110, { w: 6 })}${C.line(110, 130, 110, 180, { w: 6 })}${[0, 1, 2, 3, 4].map(i => `<line x1="280" y1="${30 + i * 35}" x2="300" y2="${30 + i * 35}" stroke="#ff5a4e" stroke-width="8"/>`).join('')}${C.guy(50, 100, { c: '#ff5a4e', mood: 'think', s: 0.8 })}${C.say(130, 6, 'Two slits, many bright lines. Light is a wave!', { n: 18 })}`, 'Young\'s slits: bright and dark fringes from interference.')
  ],
  gen: [
    () => { const l = R(400, 700, 10), D = R(1, 3, 0.5), a = R(0.2, 1, 0.1); const x = l * 1e-9 * D / (a * 1e-3); return Q(`Light of wavelength ${l} nm passes through slits ${sf(a)} mm apart onto a screen ${D} m away. What is the fringe spacing?`, x, 'm', `x = λD/a = ${l}×10⁻⁹×${D}/(${sf(a)}×10⁻³) = ${sf(x)} m.`, [l * 1e-9 * a * 1e-3 / D, l * 1e-9 / (a * 1e-3)]); },
    () => { const N = pick([100, 300, 500, 600]), l = R(400, 700, 10); const d = 1e-3 / N; const th = Math.asin(l * 1e-9 / d) * 180 / Math.PI; return Q(`Light of wavelength ${l} nm falls on a grating with ${N} lines per mm. At what angle is the first-order maximum?`, th, '°', `d = 1/${N} mm = ${sf(d)} m; sin θ = λ/d = ${sf(l * 1e-9 / d)} → θ = ${sf(th)}°.`, [Math.asin(Math.min(1, 2 * l * 1e-9 / d)) * 180 / Math.PI, th * 2]); },
    () => { const N = pick([300, 500, 600, 800]), l = R(400, 700, 10); const d = 1e-3 / N; const n = Math.floor(d / (l * 1e-9)); return Q(`What is the highest order maximum visible for ${l} nm light with a grating of ${N} lines per mm?`, n, '', `n_max = d/λ = ${sf(d / (l * 1e-9))}, rounded down = ${n}.`, [n + 1, Math.max(1, n - 1) === n ? n + 2 : n - 1, 2 * n + 1]); },
    () => { const x = R(1, 5, 0.5), D = R(1, 3, 0.5), a = R(0.2, 1, 0.1); const l = a * 1e-3 * x * 1e-3 / D; return Q(`Fringes ${x} mm apart are seen ${D} m from slits ${sf(a)} mm apart. What is the wavelength?`, l, 'm', `λ = ax/D = ${sf(a)}×10⁻³ × ${x}×10⁻³ / ${D} = ${sf(l)} m.`, [x * 1e-3 * D / (a * 1e-3), l * 1000]); }
  ],
  mcq: [
    M('Two waves arrive with a path difference of 2.5λ. The result is…', 'Destructive interference', ['Constructive interference', 'No interference', 'Diffraction'], '(n + ½)λ with n = 2.'),
    M('Coherent sources have…', 'A constant phase difference', ['The same amplitude', 'Different frequencies', 'Zero phase difference only'], 'Constant phase difference (and same frequency).'),
    M('Diffraction is most noticeable when the gap width is…', 'Similar to the wavelength', ['Much larger than the wavelength', 'Zero', 'Much smaller than the amplitude'], 'Maximum spreading when gap ≈ λ.'),
    M('Increasing the slit separation a in Young\'s experiment makes the fringes…', 'Closer together', ['Further apart', 'Brighter only', 'Disappear'], 'x = λD/a.'),
    M('Compared with double slits, a diffraction grating gives maxima that are…', 'Sharper and brighter', ['Wider and dimmer', 'Closer together', 'Identical'], 'Many slits reinforce precisely.'),
    M('Superposition principle: the resultant displacement equals…', 'The sum of the individual displacements', ['The larger displacement', 'The product of displacements', 'The average amplitude'], 'Vector sum at each point.')
  ],
  yt: ytSet('superposition interference diffraction grating Young double slit', [YT('Double slit with a laser at home', 'double slit experiment laser at home', 'Try at home')]),
  exp: [
    ['Laser and a diffraction grating', 'Shine a laser through a grating onto a wall. Measure the distance to the wall and the spacing of the dots, find θ and calculate λ with d sin θ = nλ.', 'diffraction grating laser wavelength experiment'],
    ['Ripple tank interference', 'Two dippers vibrating together on water make a beautiful pattern of calm and choppy lines — interference you can see.', 'ripple tank two source interference']
  ],
  story: ['Thomas Young vs Newton', 'Newton thought light was made of particles, and his reputation was huge. In 1801 Thomas Young — a doctor who also helped decode Egyptian hieroglyphs — showed interference fringes from two slits. Many British scientists refused to accept it for years.']
});

CH.push({
  id: '14', n: '14', ord: 14, sec: 'waves', lvl: 'AS', title: 'Stationary waves',
  tag: 'How standing waves form, nodes and antinodes, and measuring the speed of sound.',
  book: ['14.1 Moving to stationary', '14.2 Nodes & antinodes', '14.3 Formation of stationary waves', '14.4 Wavelength & speed of sound'],
  learn: [
    ['How they form', 'Two waves of the same frequency and amplitude travelling in opposite directions superpose to make a stationary (standing) wave — often a wave and its reflection.'],
    ['Nodes and antinodes', 'Nodes: zero amplitude. Antinodes: maximum amplitude. Neighbouring nodes are λ/2 apart; a node to the next antinode is λ/4.'],
    ['Stationary vs progressive', 'Stationary waves store energy rather than transfer it. All points between two nodes oscillate in phase; points either side of a node are in antiphase.'],
    ['Strings', 'A string fixed at both ends has nodes at the ends. The fundamental is L = λ/2; harmonics have L = nλ/2.'],
    ['Air columns', 'Closed end = node, open end = antinode. Closed tube fundamental: L = λ/4. A resonance tube lets you measure λ and so the speed of sound.']
  ],
  eq: [['node–node = λ / 2', 'distance between adjacent nodes'], ['L = nλ / 2', 'string fixed at both ends'], ['L = λ / 4 (fundamental)', 'tube closed at one end'], ['v = fλ', 'speed from frequency and wavelength']],
  tip: 'Draw the wave in the tube or string first — then read off how many quarter- or half-wavelengths fit.',
  life: [
    ['Guitars and violins', 'Pressing a string shortens the vibrating length, raising the frequency of the stationary wave — a higher note.'],
    ['Flutes and organ pipes', 'Air columns resonate; longer pipes give lower notes.'],
    ['Microwave oven hot spots', 'Stationary microwaves form inside; the turntable moves food through the antinodes so it heats evenly.']
  ],
  comic: [
    P(`${C.line(20, 100, 40, 100, { w: 6 })}${C.line(280, 100, 300, 100, { w: 6 })}${C.wave(40, 100, 240, 40, 1, '#ff5a4e', 3)}${C.wave(40, 100, 240, -40, 1, '#2bb3ff', 3)}${C.txt(40, 135, 'N', { size: 14 })}${C.txt(160, 135, 'N', { size: 14 })}${C.txt(280, 135, 'N', { size: 14 })}${C.txt(100, 50, 'A', { size: 14 })}${C.txt(220, 50, 'A', { size: 14 })}${C.guy(160, 170, { c: '#ffd84d', mood: 'happy', s: 0.7 })}`, 'Nodes never move; antinodes swing the most.'),
    P(`<rect x="130" y="40" width="60" height="140" fill="#9ad1ff" opacity=".4" stroke="#1b1640" stroke-width="2.5"/>${C.line(130, 180, 190, 180, { w: 5 })}${C.path('M140 180 Q150 110 140 40', { c: '#ff5a4e' })}${C.path('M180 180 Q170 110 180 40', { c: '#ff5a4e' })}${C.guy(60, 120, { c: '#3ee0a8', mood: 'think' })}${C.say(200, 30, 'Closed end: node. Open end: antinode. L = λ/4', { n: 14 })}`, 'Resonance tube: the fundamental fits a quarter wavelength.')
  ],
  gen: [
    () => { const d = R(5, 50) / 100; return Q(`Adjacent nodes on a stationary wave are ${d * 100} cm apart. What is the wavelength?`, 2 * d, 'm', `node–node = λ/2 → λ = 2×${d} = ${sf(2 * d)} m.`, [d, d / 2, 4 * d]); },
    () => { const L = R(0.3, 1.5, 0.1), f = R(50, 400, 10); return Q(`A string ${sf(L)} m long vibrates at its fundamental frequency of ${f} Hz. What is the wave speed on the string?`, 2 * L * f, 'm s⁻¹', `Fundamental: λ = 2L = ${sf(2 * L)} m; v = fλ = ${sf(2 * L * f)} m s⁻¹.`, [L * f, 4 * L * f]); },
    () => { const f = R(256, 1024, 2), L = 340 / f / 4; return Q(`A ${f} Hz tuning fork gives its first resonance above a tube closed at one end when the air column is ${sf(L * 100)} cm long. What is the speed of sound? (ignore end correction)`, 4 * L * f, 'm s⁻¹', `L = λ/4 → λ = ${sf(4 * L)} m; v = fλ = ${sf(4 * L * f)} m s⁻¹.`, [2 * L * f, L * f]); },
    () => { const L = R(0.5, 2, 0.1), n = R(1, 4), v = R(100, 400, 10); const f = n * v / (2 * L); return Q(`A string of length ${sf(L)} m (wave speed ${v} m s⁻¹) vibrates with ${n} loop${n > 1 ? 's' : ''}. What is the frequency?`, f, 'Hz', `L = nλ/2 → λ = ${sf(2 * L / n)} m; f = v/λ = ${sf(f)} Hz.`, [v / L, n * v / L]); }
  ],
  mcq: [
    M('The distance between a node and the next antinode is…', 'λ/4', ['λ/2', 'λ', '2λ'], 'Half of node-to-node.'),
    M('Points between two adjacent nodes on a stationary wave oscillate…', 'In phase with different amplitudes', ['With equal amplitude', 'In antiphase', 'Not at all'], 'All rise and fall together.'),
    M('A stationary wave is formed by…', 'Two waves of equal frequency travelling in opposite directions', ['Two waves in the same direction', 'One wave slowing down', 'A wave and a diffraction grating'], 'Usually incident + reflected.'),
    M('At the closed end of a resonance tube there is…', 'A displacement node', ['An antinode', 'Maximum displacement', 'A compression only'], 'Air cannot move at the closed end.'),
    M('Compared with a progressive wave, a stationary wave…', 'Does not transfer energy along it', ['Transfers more energy', 'Has no wavelength', 'Moves faster'], 'Energy stays stored in the pattern.'),
    M('A string fixed at both ends vibrates in its fundamental mode. Its length is…', 'λ/2', ['λ', 'λ/4', '2λ'], 'One loop = half a wavelength.')
  ],
  yt: ytSet('stationary waves nodes antinodes', [YT('Chladni plates and standing waves', 'Chladni plate standing waves', 'Cool demo')]),
  exp: [
    ['Melde\'s experiment', 'A vibration generator drives a string over a pulley with hanging masses. Change the frequency to see 1, 2, 3… loops — measure node spacing to find λ.', 'Melde experiment standing waves string'],
    ['Resonance tube', 'Hold a tuning fork over a tube in water and raise it until the sound gets loud. The air length is about λ/4; find the next resonance at 3λ/4 for an accurate λ.', 'resonance tube speed of sound experiment']
  ],
  story: ['Ernst Chladni\'s sand pictures', 'In the 1780s Chladni sprinkled sand on metal plates and bowed their edges. The sand gathered along the nodal lines into stunning patterns. Napoleon was so impressed he funded a prize to explain the mathematics.']
});
