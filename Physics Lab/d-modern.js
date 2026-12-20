/* Atoms, quanta & nuclei (15, 28, 29), applications (30, 31), practical skills (P1, P2) */
CH.push({
  id: '15', n: '15', ord: 15, sec: 'modern', lvl: 'AS', title: 'Atomic structure',
  tag: 'The nuclear atom, radioactive decay, quarks, leptons and the forces inside.',
  book: ['15.1–15.3 The nuclear atom', '15.4 Nucleons & electrons', '15.5 Forces in the nucleus', '15.6–15.9 Radioactivity', '15.10–15.11 Fundamental particles', '15.12 β decay again', '15.13 Another nuclear force'],
  learn: [
    ['Rutherford scattering', 'Alpha particles fired at gold foil: most went straight through, a few bounced back. So the atom is mostly empty space with a tiny, dense, positive nucleus.'],
    ['Nucleons and notation', 'Nucleus = protons + neutrons (nucleons). ᴬ_Z X: A = nucleon number, Z = proton number. Isotopes have the same Z but different numbers of neutrons.'],
    ['Radioactive decay', 'α: helium nucleus (A −4, Z −2), very ionising, stopped by paper. β⁻: electron + antineutrino (Z +1). β⁺: positron + neutrino (Z −1). γ: EM radiation, no change in A or Z.'],
    ['Quarks', 'Protons (uud) and neutrons (udd) are made of quarks: up +⅔e, down −⅓e. Hadrons are made of quarks: baryons (3 quarks) and mesons (quark + antiquark).'],
    ['Leptons and the weak force', 'Electrons and neutrinos are leptons — fundamental, not made of quarks. In β⁻ decay a down quark turns into an up quark via the weak interaction.']
  ],
  eq: [['ᴬ_Z X', 'A = protons + neutrons, Z = protons'], ['α: ⁴₂He', 'A −4, Z −2'], ['β⁻: n → p + e⁻ + ν̄', 'udd → uud'], ['β⁺: p → n + e⁺ + ν', 'uud → udd']],
  tip: 'In every decay equation, A and Z (and charge) must balance on both sides.',
  life: [
    ['Smoke detectors', 'Americium-241 emits alpha particles that ionise air. Smoke absorbs them, the current drops and the alarm sounds.'],
    ['Carbon dating', 'Living things keep a steady ratio of carbon-14; after death it decays, so the remaining amount dates bones and wood.'],
    ['Particle accelerators', 'CERN smashes protons together to study quarks, leptons and the forces between them.']
  ],
  comic: [
    P(`${C.box(220, 30, 12, 150, '#ffd84d', '')}${[50, 75, 100, 125, 150].map(y => C.arrow(20, y, 300, y, { w: 1.5, c: '#2bb3ff' })).join('')}${C.path('M20 100 L210 100 L60 160', { c: '#ff5a4e', w: 2.5 })}${C.guy(60, 30, { c: '#ff5a4e', mood: 'shock', s: 0.6 })}${C.say(90, 4, 'One BOUNCED BACK?!', { n: 20 })}`, 'Most α particles pass through — the nucleus is tiny and dense.'),
    P(`${C.ball(110, 100, 16, '#ff5a4e')}${C.ball(140, 100, 16, '#ff5a4e')}${C.ball(125, 75, 16, '#2bb3ff')}${C.txt(110, 105, 'u', { size: 13, c: '#fff' })}${C.txt(140, 105, 'u', { size: 13, c: '#fff' })}${C.txt(125, 80, 'd', { size: 13, c: '#fff' })}${C.txt(125, 140, 'proton = uud', { size: 13 })}${C.guy(250, 120, { c: '#3ee0a8', mood: 'happy', s: 0.8 })}${C.say(180, 20, '+⅔ +⅔ −⅓ = +1. Maths!', { n: 14 })}`, 'Protons and neutrons are made of quarks.')
  ],
  gen: [
    () => { const Z = R(84, 94), A = R(210, 240); return Q(`A nucleus ᴬX with A = ${A}, Z = ${Z} emits an alpha particle. What is the nucleon number of the daughter?`, A - 4, '', `α removes 2 protons + 2 neutrons: A = ${A} − 4 = ${A - 4}.`, [A - 2, A, A + 4]); },
    () => { const Z = R(6, 90), A = Z * 2 + R(0, 50); return Q(`A nucleus with Z = ${Z} and A = ${A} undergoes β⁻ decay. What is the proton number of the daughter?`, Z + 1, '', `β⁻: a neutron becomes a proton → Z = ${Z + 1}, A unchanged.`, [Z - 1, Z, Z + 2]); },
    () => { const Z = R(6, 92), A = Z * 2 + R(0, 50); return Q(`How many neutrons are in a nucleus with A = ${A} and Z = ${Z}?`, A - Z, '', `N = A − Z = ${A} − ${Z} = ${A - Z}.`, [A + Z, Z, A]); },
    () => { const q = pick([['uud', 1], ['udd', 0], ['uuu', 2], ['ddd', -1], ['uds', 0]]); return M(`What is the charge (in units of e) of a baryon made of ${q[0]}? (u = +⅔, d = s = −⅓)`, String(q[1]), [String(q[1] + 1), String(q[1] - 1), String(q[1] + 2)], `Add the quark charges for ${q[0]}: total ${q[1]}e.`); }
  ],
  mcq: [
    M('Rutherford\'s alpha-scattering experiment showed that…', 'The atom has a tiny, dense, positive nucleus', ['Electrons orbit in shells', 'Atoms are solid spheres', 'Neutrons exist'], 'Large deflections need a concentrated charge.'),
    M('Which radiation is stopped by a sheet of paper?', 'Alpha', ['Beta-minus', 'Gamma', 'Neutrinos'], 'Alpha is heavily ionising, short range.'),
    M('A neutron is made of…', 'udd', ['uud', 'uuu', 'ud̄'], 'Charge +⅔ −⅓ −⅓ = 0.'),
    M('In β⁻ decay, which particle is also emitted with the electron?', 'An electron antineutrino', ['A neutrino', 'A positron', 'A proton'], 'Needed to conserve lepton number and share energy.'),
    M('Which is a lepton?', 'Electron', ['Proton', 'Neutron', 'Pion'], 'Leptons are fundamental, not made of quarks.'),
    M('The force responsible for β decay is…', 'The weak interaction', ['The strong force', 'Gravity', 'The electromagnetic force'], 'It changes quark flavour.'),
    M('Why does β decay produce a continuous range of electron energies?', 'Energy is shared with a (anti)neutrino', ['Electrons lose energy in the nucleus', 'Nuclei have different masses', 'Gamma rays take some'], 'This is how the neutrino was predicted.')
  ],
  yt: ytSet('atomic structure radioactive decay quarks leptons', [YT('Rutherford gold foil experiment', 'Rutherford gold foil experiment explained animation', 'History')]),
  exp: [
    ['Cloud chamber', 'Cool alcohol vapour with dry ice: charged particles from a source (or cosmic rays) leave visible vapour trails. Alpha tracks are short and thick, beta tracks thin and wiggly.', 'cloud chamber alpha beta tracks'],
    ['Absorption of radiation', 'With a Geiger counter, place paper, aluminium and lead between a source and the tube to identify α, β and γ. (Schools use sealed sources and strict safety rules.)', 'alpha beta gamma absorption experiment Geiger counter']
  ],
  story: ['"Like firing a shell at tissue paper"', 'In 1909 Geiger and Marsden saw about 1 in 8000 alpha particles bounce back from gold foil. Rutherford said it was as incredible as firing a 15-inch shell at tissue paper and having it come back and hit you.']
});

CH.push({
  id: '28', n: '28', ord: 28, sec: 'modern', lvl: 'A', title: 'Quantum physics',
  tag: 'Photons, the photoelectric effect, line spectra and electron waves.',
  book: ['28.1 Particles & waves', '28.2 Particulate light', '28.3 Photoelectric effect', '28.4 Threshold frequency', '28.5 Photon momentum', '28.6–28.8 Line spectra', '28.9 Waves or particles?', '28.10 Electron waves'],
  learn: [
    ['Photons', 'Light comes in packets called photons: E = hf = hc/λ. Blue photons carry more energy than red ones. Photons also have momentum p = E/c.'],
    ['Photoelectric effect', 'Light can knock electrons out of a metal — but only above a threshold frequency, however bright the light. One photon frees one electron.'],
    ['Einstein\'s equation', 'hf = Φ + ½mv²_max. The work function Φ is the minimum energy to free an electron. Brighter light = more photons = more electrons, not faster electrons.'],
    ['Line spectra', 'Electrons in atoms have discrete energy levels. Dropping a level emits a photon with hf = E₁ − E₂. Each element has its own fingerprint of lines.'],
    ['Wave–particle duality', 'Electrons diffract through crystals — they behave like waves with λ = h/p (de Broglie). Light and matter both show wave and particle behaviour.']
  ],
  eq: [['E = hf = hc / λ', 'photon energy'], ['hf = Φ + ½mv²_max', 'photoelectric equation'], ['hf = E₁ − E₂', 'photon from an energy level change'], ['λ = h / p', 'de Broglie wavelength'], ['1 eV = 1.60 × 10⁻¹⁹ J', 'electronvolt']],
  tip: 'Convert eV to J (× 1.60 × 10⁻¹⁹) before using E = hf with h in J s.',
  life: [
    ['Solar panels', 'Photons free electrons in semiconductors — a cousin of the photoelectric effect — producing electric current.'],
    ['Neon signs and street lights', 'Each gas glows with its own line spectrum: neon red, sodium orange-yellow.'],
    ['Electron microscopes', 'Fast electrons have tiny de Broglie wavelengths, so they reveal details far smaller than light can.']
  ],
  comic: [
    P(`${C.box(30, 140, 260, 30, '#c9c9d9', 'metal')}${C.wave(40, 60, 90, 8, 3, '#ff5a4e', 2.5)}${C.wave(170, 60, 90, 8, 8, '#7b5cff', 2.5)}${C.txt(85, 40, 'red: nope', { size: 12 })}${C.txt(215, 40, 'UV: yes!', { size: 12 })}${C.guy(215, 112, { c: '#2bb3ff', mood: 'shock', s: 0.6 })}${C.arrow(230, 100, 260, 75)}${C.guy(85, 120, { c: '#2bb3ff', mood: 'sad', s: 0.6 })}`, 'Below threshold frequency, no electrons — however bright the light.'),
    P(`${[40, 90, 125, 145].map((y, i) => C.line(60, y, 200, y, { w: 3 })).join('')}${C.ball(100, 40, 8, '#2bb3ff')}${C.arrow(100, 48, 100, 140, { c: '#ff5a4e' })}${C.wave(110, 95, 100, 8, 4, '#ffd84d', 3)}${C.guy(260, 120, { c: '#3ee0a8', mood: 'happy', s: 0.8 })}${C.say(200, 14, 'Drop a level, throw a photon!', { n: 14 })}`, 'Energy levels give each element its own spectral lines.')
  ],
  gen: [
    () => { const l = R(300, 700, 10); const E = K.h * K.c / (l * 1e-9); return Q(`What is the energy of a photon of wavelength ${l} nm?`, E, 'J', `E = hc/λ = 6.63×10⁻³⁴×3.00×10⁸/(${l}×10⁻⁹) = ${sf(E)} J.`, [K.h * l * 1e-9 / K.c * 1e30, K.h * K.c / l]); },
    () => { const phi = R(1.8, 5, 0.1), l = R(150, 400, 10); const Ek = K.h * K.c / (l * 1e-9) - phi * K.e; if (Ek <= 0) return Q('A photon has energy 5.0 eV. What is this in joules?', 5 * K.e, 'J', '5.0 × 1.60×10⁻¹⁹ = 8.0×10⁻¹⁹ J.'); return Q(`Light of wavelength ${l} nm falls on a metal with work function ${sf(phi)} eV. What is the maximum kinetic energy of the photoelectrons?`, Ek, 'J', `hf = ${sf(K.h * K.c / (l * 1e-9))} J; Φ = ${sf(phi * K.e)} J; Eₖ = hf − Φ = ${sf(Ek)} J.`, [K.h * K.c / (l * 1e-9), K.h * K.c / (l * 1e-9) + phi * K.e]); },
    () => { const phi = R(1.8, 5.5, 0.1); return Q(`A metal has work function ${sf(phi)} eV. What is its threshold frequency?`, phi * K.e / K.h, 'Hz', `f₀ = Φ/h = ${sf(phi)}×1.60×10⁻¹⁹/6.63×10⁻³⁴ = ${sf(phi * K.e / K.h)} Hz.`, [phi / K.h / 1e19, K.h / (phi * K.e) * 1e30]); },
    () => { const v = R(1, 9) * 1e6; return Q(`What is the de Broglie wavelength of an electron moving at ${sf(v)} m s⁻¹?`, K.h / (K.me * v), 'm', `λ = h/mv = 6.63×10⁻³⁴/(9.11×10⁻³¹×${sf(v)}) = ${sf(K.h / (K.me * v))} m.`, [K.h * K.me * v * 1e60, K.h / v]); },
    () => { const e1 = -R(0.5, 3.4, 0.01), e2 = -R(3.5, 13.6, 0.1); const dE = (e1 - e2) * K.e; return Q(`An electron drops from the ${sf(e1)} eV level to the ${sf(e2)} eV level. What wavelength of light is emitted?`, K.h * K.c / dE, 'm', `ΔE = ${sf(e1 - e2)} eV = ${sf(dE)} J; λ = hc/ΔE = ${sf(K.h * K.c / dE)} m.`, [K.h * K.c / ((e1 + e2) * -K.e), K.h * K.c / dE * 10]); },
    () => { const eV = R(1, 10, 0.5); return Q(`Convert ${eV} eV to joules.`, eV * K.e, 'J', `${eV} × 1.60×10⁻¹⁹ = ${sf(eV * K.e)} J.`, [eV / K.e, eV * K.me]); }
  ],
  mcq: [
    M('Increasing the intensity of light above the threshold frequency…', 'Increases the number of photoelectrons per second', ['Increases their maximum kinetic energy', 'Lowers the threshold', 'Stops emission'], 'More photons, same energy each.'),
    M('The photoelectric effect is evidence that light…', 'Behaves as particles (photons)', ['Is a longitudinal wave', 'Has no energy', 'Travels slower in metal'], 'Wave theory cannot explain the threshold.'),
    M('Electron diffraction is evidence that electrons…', 'Have wave properties', ['Are positive', 'Have no mass', 'Travel at the speed of light'], 'Diffraction is a wave behaviour.'),
    M('An emission line spectrum is produced when electrons…', 'Fall to lower energy levels', ['Are absorbed by the nucleus', 'Rise to higher levels', 'Leave the atom'], 'Each drop emits a specific photon.'),
    M('The work function is…', 'The minimum energy needed to remove an electron from the metal surface', ['The energy of a photon', 'The kinetic energy of an electron', 'The threshold wavelength'], 'Definition.'),
    M('If an electron\'s speed doubles, its de Broglie wavelength…', 'Halves', ['Doubles', 'Stays the same', 'Quarters'], 'λ = h/mv.')
  ],
  yt: ytSet('photoelectric effect photons energy levels de Broglie', [YT('Double-slit with single electrons', 'double slit experiment single electrons explained', 'Quantum weirdness')]),
  exp: [
    ['Gold-leaf electroscope and UV', 'Charge a zinc plate on an electroscope negatively. Shine UV on it: the leaf falls as electrons escape. Visible light — however bright — does nothing.', 'photoelectric effect gold leaf electroscope zinc UV'],
    ['Look at spectra', 'Use a cheap diffraction grating or a spectroscope app to look at street lights and fluorescent tubes. You\'ll see bright separate lines, not a rainbow.', 'emission spectrum diffraction grating gas discharge tubes']
  ],
  story: ['Einstein\'s Nobel Prize wasn\'t for relativity', 'Albert Einstein won the 1921 Nobel Prize in Physics for explaining the photoelectric effect with photons (1905) — not for relativity. Robert Millikan spent ten years trying to prove him wrong and ended up confirming the equation precisely.']
});

CH.push({
  id: '29', n: '29', ord: 29, sec: 'modern', lvl: 'A', title: 'Nuclear physics',
  tag: 'Mass–energy, binding energy, fission and fusion, and the maths of radioactive decay.',
  book: ['29.1 Balanced equations', '29.2 Mass & energy', '29.3 Energy in decay', '29.4 Binding energy & stability', '29.5 Randomness', '29.6–29.7 Decay maths & graphs', '29.8 λ and half-life'],
  learn: [
    ['Mass is energy', 'E = mc². In nuclear reactions the products have slightly less mass than the reactants; the missing mass appears as energy.'],
    ['Binding energy', 'The energy needed to separate a nucleus into its protons and neutrons. Mass defect = mass of separate nucleons − mass of nucleus.'],
    ['Binding energy per nucleon', 'Iron-56 is the most stable nucleus (about 8.8 MeV per nucleon). Fusion of light nuclei and fission of heavy nuclei both move towards iron and release energy.'],
    ['Random and spontaneous decay', 'You can\'t predict when one nucleus will decay, and nothing outside affects it. But for huge numbers, activity A = λN.'],
    ['Exponential decay', 'N = N₀e^(−λt). Half-life t½ is the time for half the nuclei to decay: λt½ = ln 2 ≈ 0.693.']
  ],
  eq: [['E = mc²', 'mass–energy'], ['A = λN', 'activity'], ['N = N₀ e^(−λt)', 'decay (also A and count rate)'], ['λ = ln 2 / t½', 'decay constant and half-life'], ['1 u ≈ 1.660 × 10⁻²⁷ kg', 'atomic mass unit']],
  tip: 'Keep units consistent: if t½ is in years, λ is per year; for A in Bq you need λ in s⁻¹.',
  life: [
    ['Nuclear power stations', 'Fission of uranium-235 releases about 200 MeV per nucleus — millions of times more than burning a carbon atom.'],
    ['The Sun', 'Fuses about 600 million tonnes of hydrogen into helium every second, converting about 4 million tonnes of mass into energy.'],
    ['Medical tracers', 'Technetium-99m has a half-life of 6 hours: long enough to scan, short enough to leave the body quickly.']
  ],
  comic: [
    P(`${C.ball(80, 100, 28, '#2bb3ff')}${C.arrow(115, 100, 155, 100)}${C.ball(195, 70, 18, '#ff5a4e')}${C.ball(200, 135, 18, '#ffd84d')}${C.star(255, 100, 16)}${C.txt(255, 150, 'energy!', { size: 13 })}${C.say(20, 10, 'Some mass went missing — it became energy. E = mc²', { n: 26 })}`, 'Fission: a heavy nucleus splits and loses a little mass.'),
    P(`${C.line(40, 170, 300, 170)}${C.line(40, 170, 40, 20)}${C.path('M40 30 Q100 110 300 162', { c: '#ff5a4e', w: 3 })}${C.line(40, 100, 92, 100, { dash: 1 })}${C.line(92, 100, 92, 170, { dash: 1 })}${C.txt(92, 188, 't½', { size: 12 })}${C.txt(25, 104, 'N₀/2', { size: 11 })}${C.guy(230, 70, { c: '#3ee0a8', mood: 'cool', s: 0.7 })}${C.say(170, 14, 'Half gone every half-life.', { n: 14 })}`, 'Exponential decay: same fraction lost in equal times.')
  ],
  gen: [
    () => { const t = R(1, 100); return Q(`An isotope has a half-life of ${t} days. What is its decay constant?`, Math.LN2 / t, 'day⁻¹', `λ = ln 2/t½ = 0.693/${t} = ${sf(Math.LN2 / t)} day⁻¹.`, [t / Math.LN2, 1 / t]); },
    () => { const N0 = R(1, 9) * 1000, n = R(1, 5), t = R(2, 30); return Q(`A sample starts with an activity of ${N0} Bq. Its half-life is ${t} h. What is its activity after ${n * t} h?`, N0 / 2 ** n, 'Bq', `${n * t} h = ${n} half-lives → ${N0}/2^${n} = ${sf(N0 / 2 ** n)} Bq.`, [N0 / (2 * n), N0 * Math.exp(-n)]); },
    () => { const m = R(1, 50) / 1000 * K.u; const E = m * K.c ** 2; return Q(`A nuclear reaction has a mass defect of ${sf(m)} kg. How much energy is released?`, E, 'J', `E = mc² = ${sf(m)}×(3.00×10⁸)² = ${sf(E)} J.`, [m * K.c, m * K.c ** 2 / 1000]); },
    () => { const N = R(1, 9) * 1e15, t = R(1, 30); const lam = Math.LN2 / (t * 86400); return Q(`A sample contains ${sf(N)} nuclei with half-life ${t} days. What is its activity?`, lam * N, 'Bq', `λ = 0.693/(${t}×86400 s) = ${sf(lam)} s⁻¹; A = λN = ${sf(lam * N)} Bq.`, [Math.LN2 / t * N, lam * N * 86400]); },
    () => { const N0 = R(1, 9) * 1e6, lam = R(0.01, 0.5, 0.01), t = R(1, 20); return Q(`N₀ = ${sf(N0)} and λ = ${sf(lam)} s⁻¹. How many nuclei remain after ${t} s?`, N0 * Math.exp(-lam * t), '', `N = N₀e^(−λt) = ${sf(N0)}×e^(−${sf(lam * t)}) = ${sf(N0 * Math.exp(-lam * t))}.`, [N0 * (1 - Math.exp(-lam * t)), N0 * lam * t]); },
    () => { const mu = R(0.01, 0.5, 0.001); const E = mu * 1.66e-27 * K.c ** 2; return Q(`A nuclear reaction has a mass defect of ${sf(mu)} u. How much energy is released? (1 u = 1.66 × 10⁻²⁷ kg)`, E, 'J', `Δm = ${sf(mu)} × 1.66×10⁻²⁷ = ${sf(mu * 1.66e-27)} kg; ΔE = Δmc² = ${sf(E)} J.`, [mu * 1.66e-27 * K.c, E / 1000]); }
  ],
  mcq: [
    M('The most stable nucleus (highest binding energy per nucleon) is around…', 'Iron-56', ['Hydrogen-1', 'Uranium-235', 'Helium-4'], 'Peak of the binding-energy curve.'),
    M('Radioactive decay is described as random because…', 'You cannot predict when a particular nucleus will decay', ['All nuclei decay at once', 'It depends on temperature', 'Activity is constant'], 'Each nucleus has a constant probability per unit time.'),
    M('After three half-lives, the fraction of nuclei remaining is…', '1/8', ['1/3', '1/6', '1/9'], '(½)³ = 1/8.'),
    M('Mass defect is…', 'The mass of separate nucleons minus the mass of the nucleus', ['The mass lost in chemical reactions', 'The mass of the electrons', 'The mass of a neutron'], 'It accounts for binding energy.'),
    M('Fusion releases energy because…', 'The products have higher binding energy per nucleon', ['The products have more mass', 'Electrons are released', 'It absorbs heat'], 'Light nuclei move up the curve towards iron.'),
    M('The decay constant λ is…', 'The probability per unit time that a nucleus decays', ['The half-life', 'The number of nuclei', 'The activity'], 'A = λN.')
  ],
  yt: ytSet('nuclear physics binding energy half-life decay constant', [YT('Binding energy per nucleon curve', 'binding energy per nucleon curve fission fusion explained', 'The key graph')]),
  exp: [
    ['Dice decay model', 'Roll 100 dice; remove every six ("decayed"). Repeat and plot the number left against throw number. It\'s exponential — with a half-life of about 4 throws.', 'radioactive decay dice simulation'],
    ['Protactinium half-life', 'A school experiment separates protactinium-234 (half-life about 70 s) and measures its count rate falling with a Geiger counter.', 'protactinium half life experiment']
  ],
  story: ['Lise Meitner explains fission in the snow', 'In December 1938, exiled physicist Lise Meitner and her nephew Otto Frisch sat on a log in the Swedish snow, working out why uranium seemed to split in two. Using E = mc² they calculated about 200 MeV per split — nuclear fission.']
});

CH.push({
  id: '30', n: '30', ord: 30, sec: 'apps', lvl: 'A', title: 'Medical imaging',
  tag: 'X-rays and CT, ultrasound scanning and PET scans.',
  book: ['30.1 Producing X-rays', '30.2 X-ray attenuation', '30.3 Better X-ray images', '30.4 CT scans', '30.5–30.7 Ultrasound', '30.8 PET'],
  learn: [
    ['Producing X-rays', 'Electrons accelerated through a high p.d. hit a metal target. Most energy becomes heat; a little becomes X-ray photons. Minimum wavelength λ_min = hc/(eV).'],
    ['Attenuation', 'X-ray intensity falls exponentially through matter: I = I₀e^(−μx). Bone has a much bigger attenuation coefficient μ than soft tissue — so bones show up white.'],
    ['CT scans', 'An X-ray tube rotates around the patient, taking many slices. A computer builds 3D images from many 2D measurements.'],
    ['Ultrasound', 'Sound above 20 kHz (scans use MHz) reflects at boundaries between tissues. Acoustic impedance Z = ρc; the bigger the difference in Z, the more reflects. Gel removes air for good transmission.'],
    ['PET scans', 'A tracer emits positrons, which annihilate with electrons, producing two gamma photons travelling in opposite directions. Detectors find where they came from — showing body function, not just structure.']
  ],
  eq: [['I = I₀ e^(−μx)', 'X-ray attenuation'], ['Z = ρc', 'acoustic impedance'], ['I_R / I₀ = (Z₂ − Z₁)² / (Z₂ + Z₁)²', 'fraction of ultrasound reflected'], ['λ_min = hc / eV', 'shortest X-ray wavelength'], ['E = mc² = 0.511 MeV', 'each annihilation photon (electron rest energy)']],
  tip: 'In PET, the two photons go in opposite directions to conserve momentum — say this in exam answers.',
  life: [
    ['Broken bones', 'A simple X-ray shows fractures clearly because bone attenuates X-rays far more than muscle.'],
    ['Pregnancy scans', 'Ultrasound is used because it doesn\'t ionise — no risk to the developing baby.'],
    ['Cancer and brain scans', 'PET shows where cells use lots of glucose — tumours and active brain regions glow brightly.']
  ],
  comic: [
    P(`${C.guy(160, 120, { c: '#ffd84d', mood: 'shock', s: 1.6 })}<g opacity=".85"><rect x="125" y="80" width="70" height="80" rx="20" fill="#1b1640"/>${C.line(160, 90, 160, 150, { c: '#fff', w: 5 })}${[100, 115, 130].map(y => C.line(140, y, 180, y, { c: '#fff', w: 3 })).join('')}</g>${C.say(200, 14, 'Bones absorb more X-rays. Very spooky.', { n: 15 })}`, 'Bone attenuates X-rays strongly, so it shows white.'),
    P(`${C.guy(80, 120, { c: '#ff7ac8', mood: 'happy', s: 1.2 })}${C.box(150, 95, 30, 50, '#9ad1ff', '')}${C.wave(185, 120, 70, 10, 4, '#2bb3ff', 2.5)}${C.say(170, 20, 'Gel! Air reflects nearly all the ultrasound.', { n: 18 })}`, 'Coupling gel matches impedance so ultrasound gets in.')
  ],
  gen: [
    () => { const mu = R(0.1, 5, 0.1), x = R(0.5, 10, 0.5), I0 = 100; return Q(`X-rays pass through ${x} cm of material with μ = ${sf(mu)} cm⁻¹. What percentage of the intensity is transmitted?`, I0 * Math.exp(-mu * x), '%', `I/I₀ = e^(−μx) = e^(−${sf(mu * x)}) = ${sf(Math.exp(-mu * x))} → ${sf(100 * Math.exp(-mu * x))}%.`, [100 * (1 - Math.exp(-mu * x)), 100 * Math.exp(-mu / x)]); },
    () => { const rho = R(900, 2000, 50), c = R(1400, 4000, 100); return Q(`A tissue has density ${rho} kg m⁻³ and speed of sound ${c} m s⁻¹. What is its acoustic impedance?`, rho * c, 'kg m⁻² s⁻¹', `Z = ρc = ${rho}×${c} = ${sf(rho * c)} kg m⁻² s⁻¹.`, [rho / c, c / rho]); },
    () => { const Z1 = R(1.3, 1.7, 0.01) * 1e6, Z2 = R(5, 8, 0.1) * 1e6; const f = ((Z2 - Z1) / (Z2 + Z1)) ** 2; return Q(`Ultrasound meets a boundary from soft tissue (Z = ${sf(Z1)}) to bone (Z = ${sf(Z2)}). What fraction of intensity is reflected?`, f, '', `(Z₂ − Z₁)²/(Z₂ + Z₁)² = ${sf(f)}.`, [(Z2 - Z1) / (Z2 + Z1), 1 - f]); },
    () => { const V = R(20, 150, 5) * 1000; return Q(`An X-ray tube operates at ${V / 1000} kV. What is the minimum X-ray wavelength produced?`, K.h * K.c / (K.e * V), 'm', `λ_min = hc/(eV) = ${sf(K.h * K.c / (K.e * V))} m.`, [K.h * K.c / V, K.h / (K.e * V)]); },
    () => { const t = R(10, 200, 5), c = 1540; return Q(`An ultrasound pulse returns ${t} μs after leaving the probe. If sound travels at 1540 m s⁻¹ in tissue, how deep is the boundary?`, c * t * 1e-6 / 2, 'm', `Distance there and back = ${sf(c * t * 1e-6)} m; depth = half = ${sf(c * t * 1e-6 / 2)} m.`, [c * t * 1e-6, c * t * 1e-6 / 4]); }
  ],
  mcq: [
    M('Why is coupling gel used in ultrasound scans?', 'To avoid an air gap, which would reflect almost all the ultrasound', ['To cool the probe', 'To kill germs', 'To make X-rays'], 'Air–skin impedance mismatch is huge.'),
    M('PET scans detect…', 'Pairs of gamma photons from positron–electron annihilation', ['Reflected ultrasound', 'X-rays through the body', 'Radio waves from hydrogen'], 'Two 0.511 MeV photons in opposite directions.'),
    M('Bone appears white on an X-ray because it…', 'Has a higher attenuation coefficient than soft tissue', ['Emits X-rays', 'Reflects visible light', 'Is less dense'], 'Fewer X-rays reach the detector behind bone.'),
    M('A CT scan differs from a simple X-ray because it…', 'Combines many slices from different angles into a 3D image', ['Uses ultrasound', 'Uses no radiation', 'Uses positrons'], 'Computerised axial tomography.'),
    M('Increasing the accelerating voltage in an X-ray tube…', 'Decreases the minimum wavelength', ['Increases the minimum wavelength', 'Has no effect', 'Stops X-ray production'], 'λ_min = hc/eV.'),
    M('Which imaging method uses non-ionising waves?', 'Ultrasound', ['CT', 'PET', 'X-ray'], 'Sound waves don\'t ionise.')
  ],
  yt: ytSet('medical imaging X-ray attenuation ultrasound PET', [YT('How a CT scanner works', 'how CT scanner works animation', 'Hospital tech')]),
  exp: [
    ['Echo sounding model', 'Use an ultrasonic distance sensor (like on Arduino kits) to measure how far away a wall is from echo times — the same idea as ultrasound scanning.', 'ultrasonic sensor echo distance measuring'],
    ['Attenuation with light', 'Shine a light through more and more sheets of tracing paper and measure intensity with a light sensor. Plot ln I against thickness — a straight line, like X-ray attenuation.', 'light attenuation exponential experiment']
  ],
  story: ['Röntgen\'s mysterious rays', 'In 1895 Wilhelm Röntgen noticed a screen glowing across his lab while working with a covered cathode-ray tube. Weeks later he X-rayed his wife Anna\'s hand. Seeing her bones and wedding ring, she reportedly said: "I have seen my death."']
});

CH.push({
  id: '31', n: '31', ord: 31, sec: 'apps', lvl: 'A', title: 'Astronomy and cosmology',
  tag: 'Standard candles, luminosity, Wien\'s law, star sizes and the expanding Universe.',
  book: ['31.1 Standard candles', '31.2 Luminosity & flux', '31.3 Stellar radii', '31.4 Expanding Universe'],
  learn: [
    ['Luminosity and flux', 'Luminosity L is a star\'s total power output (W). Radiant flux intensity F = L/(4πd²) is what reaches us — it falls with distance squared.'],
    ['Standard candles', 'Objects of known luminosity (Cepheid variables, type 1a supernovae). Measure F, know L → calculate distance d.'],
    ['Wien\'s law', 'Hotter stars peak at shorter wavelengths: λ_max T = 2.9 × 10⁻³ m K. Blue stars are hotter than red ones.'],
    ['Stefan–Boltzmann law', 'L = 4πσr²T⁴. Knowing L (from distance) and T (from Wien) lets us calculate a star\'s radius.'],
    ['The expanding Universe', 'Light from distant galaxies is redshifted: Δλ/λ ≈ v/c. Hubble\'s law v = H₀d says further galaxies recede faster — evidence for the Big Bang.']
  ],
  eq: [['F = L / 4πd²', 'radiant flux intensity'], ['λ_max T = 2.9 × 10⁻³ m K', 'Wien\'s displacement law'], ['L = 4πσr²T⁴', 'Stefan–Boltzmann law'], ['Δλ / λ ≈ Δf / f ≈ v / c', 'redshift'], ['v = H₀d', 'Hubble\'s law']],
  tip: 'σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴. T is to the FOURTH power — small temperature changes matter a lot.',
  life: [
    ['Star colours', 'Betelgeuse looks orange-red (cooler, ~3500 K); Rigel looks blue-white (hotter, ~12 000 K) — Wien\'s law with your own eyes.'],
    ['Measuring the cosmos', 'Henrietta Leavitt\'s Cepheid variables let astronomers measure distances to other galaxies for the first time.'],
    ['Cosmic microwave background', 'The faint microwave glow from every direction is the cooled afterglow of the hot early Universe.']
  ],
  comic: [
    P(`${C.star(70, 90, 34, '#ff7a3d')}${C.star(240, 90, 30, '#9ad1ff')}${C.txt(70, 150, 'cool & red', { size: 12, c: '#fff' })}${C.txt(240, 150, 'hot & blue', { size: 12, c: '#fff' })}${C.guy(160, 160, { c: '#ff7ac8', mood: 'think', s: 0.6 })}`.replace(/^/, '<rect width="320" height="200" fill="#1f1a5c"/>'), 'Wien\'s law: blue stars are hotter than red stars.'),
    P(`<rect width="320" height="200" fill="#1f1a5c"/>${C.guy(60, 110, { c: '#ffd84d', mood: 'cool', s: 0.8 })}${C.planet(160, 100, 14, '#b48cff')}${C.planet(250, 80, 10, '#3ee0a8')}${C.arrow(178, 100, 210, 100, { c: '#fff' })}${C.arrow(264, 80, 305, 80, { c: '#fff' })}${C.say(40, 140, 'Further away = running away faster. Rude.', { n: 22 })}`, 'Hubble\'s law: v = H₀d. The Universe is expanding.')
  ],
  gen: [
    () => { const T = R(3000, 30000, 500); return Q(`A star has surface temperature ${T} K. At what wavelength is its emission peak?`, 2.9e-3 / T, 'm', `λ_max = 2.9×10⁻³/T = ${sf(2.9e-3 / T)} m.`, [2.9e-3 * T, 2.9 / T]); },
    () => { const L = R(1, 9) * 1e26, d = R(1, 9) * 1e17; return Q(`A star of luminosity ${sf(L)} W is ${sf(d)} m away. What radiant flux intensity reaches Earth?`, L / (4 * Math.PI * d * d), 'W m⁻²', `F = L/(4πd²) = ${sf(L / (4 * Math.PI * d * d))} W m⁻².`, [L / (4 * Math.PI * d), L / (d * d)]); },
    () => { const r = R(1, 9) * 1e8, T = R(3000, 10000, 500); const L = 4 * Math.PI * 5.67e-8 * r * r * T ** 4; return Q(`A star has radius ${sf(r)} m and surface temperature ${T} K. What is its luminosity? (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴)`, L, 'W', `L = 4πσr²T⁴ = ${sf(L)} W.`, [4 * Math.PI * 5.67e-8 * r * T ** 4, 4 * Math.PI * 5.67e-8 * r * r * T ** 2]); },
    () => { const l0 = R(400, 700, 1), z = R(1, 30) / 100; const dl = l0 * z; return Q(`A spectral line normally at ${l0} nm is observed at ${sf(l0 + dl)} nm in a galaxy's light. What is the galaxy's recession speed?`, z * K.c, 'm s⁻¹', `v = cΔλ/λ = 3.00×10⁸ × ${sf(dl)}/${l0} = ${sf(z * K.c)} m s⁻¹.`, [K.c * l0 / (l0 + dl), z * K.c / 1000]); },
    () => { const H = R(65, 75), d = R(10, 500, 10); return Q(`Taking H₀ = ${H} km s⁻¹ Mpc⁻¹, how fast is a galaxy ${d} Mpc away receding?`, H * d, 'km s⁻¹', `v = H₀d = ${H}×${d} = ${H * d} km s⁻¹.`, [H / d, d / H]); }
  ],
  mcq: [
    M('A standard candle is an object with…', 'A known luminosity', ['A known distance', 'A known temperature only', 'Constant brightness from Earth'], 'Compare known L with measured F.'),
    M('Radiant flux intensity from a star falls with distance as…', '1/d²', ['1/d', '1/d³', 'It does not change'], 'Power spread over a sphere 4πd².'),
    M('According to Wien\'s law, a hotter star…', 'Peaks at a shorter wavelength', ['Peaks at a longer wavelength', 'Is always bigger', 'Looks red'], 'λ_max ∝ 1/T.'),
    M('Redshift of distant galaxies shows that they are…', 'Moving away from us', ['Moving towards us', 'Getting hotter', 'Made of hydrogen only'], 'Wavelengths stretched by recession.'),
    M('Doubling a star\'s surface temperature (same radius) multiplies its luminosity by…', '16', ['2', '4', '8'], 'L ∝ T⁴.'),
    M('Hubble\'s law suggests that…', 'The Universe is expanding', ['The Universe is shrinking', 'Galaxies are stationary', 'Earth is at the centre'], 'Recession speed ∝ distance everywhere.')
  ],
  yt: ytSet('astronomy cosmology luminosity Wien Hubble law', [YT('How we measure distances in space', 'cosmic distance ladder explained', 'Space')]),
  exp: [
    ['Inverse-square law with a lamp', 'Measure light intensity from a small bulb at different distances with a light meter (phone sensor apps work). Plot I against 1/d² — a straight line.', 'inverse square law light experiment'],
    ['Star colours in the night sky', 'On a clear night find Orion: compare orange Betelgeuse with blue-white Rigel. Estimate which is hotter using Wien\'s law.', 'Betelgeuse Rigel colour temperature stars']
  ],
  story: ['Henrietta Leavitt\'s ruler for the Universe', 'Working as a "computer" at Harvard in 1908–12, paid a tiny wage to study photographic plates, Henrietta Leavitt found that brighter Cepheid stars pulse more slowly. That relationship became the first ruler for measuring distances to other galaxies.']
});

CH.push({
  id: 'p1', n: 'P1', ord: 15.5, sec: 'prac', lvl: 'AS', title: 'Practical skills at AS Level',
  tag: 'Measuring, uncertainties, recording and analysing results, and improving experiments.',
  book: ['P1.1–P1.3 Practical work & evidence', 'P1.4 Precision, accuracy, errors', 'P1.5–P1.6 Uncertainty & % uncertainty', 'P1.7–P1.8 Recording & analysing', 'P1.9 Testing a relationship', 'P1.10 Combining uncertainties', 'P1.11 Limitations & improvements'],
  learn: [
    ['Accuracy vs precision', 'Accurate = close to the true value. Precise = repeated readings close together. You can be precise but inaccurate (e.g. a zero error).'],
    ['Errors', 'Random errors scatter readings either way — reduce them by repeating and averaging. Systematic errors shift all readings the same way (zero error, wrong calibration) — repeating doesn\'t help.'],
    ['Uncertainty', 'Absolute uncertainty: e.g. ±0.5 mm on a ruler, or half the range of repeat readings. Percentage uncertainty = (absolute ÷ value) × 100%.'],
    ['Combining uncertainties', 'Adding or subtracting: add absolute uncertainties. Multiplying or dividing: add percentage uncertainties. Powers: multiply the percentage by the power.'],
    ['Tables, graphs, improvements', 'Columns headed quantity / unit; consistent decimal places. Straight-line graphs test relationships. Limitations should be specific (e.g. "hard to judge the end of the swing") with matching improvements (e.g. "use a fiducial marker").']
  ],
  eq: [['% unc = (Δx / x) × 100%', 'percentage uncertainty'], ['Δ(a ± b) = Δa + Δb', 'add/subtract: add absolutes'], ['%(ab) = %a + %b', 'multiply/divide: add percentages'], ['%(aⁿ) = n × %a', 'powers']],
  tip: 'Never write a limitation like "human error". Say exactly what was difficult and how to fix it.',
  life: [
    ['Speed cameras', 'Police speed readings include a stated tolerance — that is an uncertainty, built into the law.'],
    ['Medicine doses', 'Drug labs measure masses with tiny uncertainties because a few percent can matter.'],
    ['Sports timing', 'Olympic times are given to 0.01 s because hand timing (reaction ~0.2 s) would add too much uncertainty.']
  ],
  comic: [
    P(`${[0, 1, 2].map(i => `<circle cx="${70 + i * 90}" cy="100" r="36" fill="#fff" stroke="#1b1640" stroke-width="2"/><circle cx="${70 + i * 90}" cy="100" r="20" fill="none" stroke="#1b1640" stroke-width="2"/><circle cx="${70 + i * 90}" cy="100" r="5" fill="#ff5a4e"/>`).join('')}${[[64, 96], [74, 104], [70, 92]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#1b1640"/>`).join('')}${[[175, 75], [180, 80], [172, 78]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#1b1640"/>`).join('')}${[[240, 80], [270, 120], [250, 115]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#1b1640"/>`).join('')}${C.txt(70, 160, 'accurate + precise', { size: 10 })}${C.txt(160, 160, 'precise only', { size: 10 })}${C.txt(250, 160, 'neither', { size: 10 })}`, 'Accuracy = close to the true value. Precision = close together.'),
    P(`${C.box(60, 120, 200, 16, '#ffd84d', '')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => C.line(60 + i * 20, 120, 60 + i * 20, 128, { w: 1.5 })).join('')}${C.line(60, 145, 60, 160, { c: '#ff5a4e' })}${C.txt(60, 175, '0?', { size: 12, c: '#ff5a4e' })}${C.guy(230, 70, { c: '#3ee0a8', mood: 'think' })}${C.say(40, 14, 'Check for zero error before you measure!', { n: 20 })}`, 'Zero errors are systematic: repeating won\'t remove them.')
  ],
  gen: [
    () => { const x = R(10, 200, 0.5), d = pick([0.5, 1, 0.1, 0.05]); return Q(`A length is measured as ${x} ± ${d} cm. What is the percentage uncertainty?`, d / x * 100, '%', `% = ${d}/${x} × 100 = ${sf(d / x * 100)}%.`, [x / d, d / x]); },
    () => { const pa = R(1, 5), pb = R(1, 5); return Q(`Q = A × B. A has ${pa}% uncertainty and B has ${pb}%. What is the percentage uncertainty in Q?`, pa + pb, '%', `Multiplying: add percentages: ${pa} + ${pb} = ${pa + pb}%.`, [Math.abs(pa - pb) || pa * pb, pa * pb + 1]); },
    () => { const p = R(1, 4, 0.5), n = pick([2, 3]); return Q(`The radius of a sphere has ${p}% uncertainty. What is the percentage uncertainty in its volume (V ∝ r³)?`, p * n === p * 3 ? p * 3 : p * 3, '%', `Power of 3: 3 × ${p}% = ${p * 3}%.`, [p, p * 2]); },
    () => { const a = R(10, 50), da = R(1, 5) / 10, b = R(1, 9), db = R(1, 5) / 10; return Q(`Two lengths are (${a} ± ${da}) cm and (${b} ± ${db}) cm. What is the absolute uncertainty in their difference?`, da + db, 'cm', `Subtracting: add absolute uncertainties: ${da} + ${db} = ${sf(da + db)} cm.`, [Math.abs(da - db) || da / 2, da * db]); },
    () => { const v = [R(200, 230), R(200, 230), R(200, 230), R(200, 230)]; const rng = Math.max(...v) - Math.min(...v); return Q(`Repeat readings of a time are ${v.join(', ')} ms. Using half the range, what is the absolute uncertainty?`, rng / 2 || 0.5, 'ms', `Range = ${Math.max(...v)} − ${Math.min(...v)} = ${rng} ms; half = ${rng / 2} ms.`, [rng || 1, rng / 4 || 2]); }
  ],
  mcq: [
    M('A systematic error can be reduced by…', 'Calibrating the instrument / correcting zero error', ['Repeating readings', 'Averaging', 'Using a larger sample'], 'Repeating doesn\'t remove a consistent shift.'),
    M('Repeating readings and averaging reduces…', 'Random errors', ['Systematic errors', 'Zero errors', 'Calibration errors'], 'Random scatter averages out.'),
    M('Readings that are close together but far from the true value are…', 'Precise but not accurate', ['Accurate but not precise', 'Both', 'Neither'], 'Classic systematic error picture.'),
    M('When quantities are multiplied, the uncertainties…', 'Have their percentages added', ['Have their absolute values added', 'Are multiplied', 'Cancel'], 'Rule for products and quotients.'),
    M('A good table heading looks like…', 'length / m', ['length (in metres)', 'm', 'length m'], 'Quantity / unit is the Cambridge convention.'),
    M('Which is a good limitation statement?', '"The pendulum\'s swing was hard to time because it was fast"', ['"Human error"', '"Not enough time"', '"The equipment was bad"'], 'Specific and linked to an improvement.')
  ],
  yt: ytSet('A level physics uncertainties practical skills', [YT('Cambridge Paper 3 practical tips', 'Cambridge 9702 paper 3 practical tips', 'Paper 3')]),
  exp: [
    ['Simple pendulum done properly', 'Time 20 swings, repeat three times, use a fiducial marker at the centre. Calculate g from T = 2π√(L/g) with an uncertainty.', 'simple pendulum experiment g uncertainty A level'],
    ['Micrometer and vernier practice', 'Measure the diameter of a wire with a micrometer at several points and rotations; check for zero error first.', 'how to read micrometer screw gauge vernier caliper']
  ],
  story: ['The faster-than-light neutrinos that weren\'t', 'In 2011 the OPERA experiment seemed to find neutrinos travelling faster than light. Physicists searched for systematic errors — and found a loose fibre-optic cable in the timing system. A perfect lesson in checking your apparatus.']
});

CH.push({
  id: 'p2', n: 'P2', ord: 31.5, sec: 'prac', lvl: 'A', title: 'Practical skills at A Level',
  tag: 'Planning investigations, linearising data, error bars and evaluating conclusions.',
  book: ['P2.1 Planning & analysis', 'P2.2 Planning', 'P2.3 Analysis of data', 'P2.4 Treatment of uncertainties', 'P2.5 Conclusions & evaluation'],
  learn: [
    ['Planning', 'Identify the independent, dependent and control variables. Describe how to measure each, with instruments, and include safety and ways to improve accuracy.'],
    ['Linearising', 'Rearrange the expected equation into y = mx + c. For y = axⁿ, plot lg y against lg x: gradient = n. For y = ae^(kx), plot ln y against x: gradient = k.'],
    ['Error bars', 'Draw error bars from each point\'s uncertainty. Draw the best-fit line and the worst acceptable line through all the bars.'],
    ['Gradient uncertainty', 'Uncertainty in gradient = |best gradient − worst gradient|. Same idea for the y-intercept.'],
    ['Conclusions', 'Say whether the data supports the relationship, using the graph (straight line through origin? within error bars?) and compare with an accepted value.']
  ],
  eq: [['y = mx + c', 'straight-line form'], ['lg y = n lg x + lg a', 'for y = axⁿ'], ['ln y = kx + ln a', 'for y = ae^(kx)'], ['Δm = |m_best − m_worst|', 'gradient uncertainty']],
  tip: 'In planning questions, name instruments AND say how you\'d use them (e.g. "measure diameter with a micrometer at several points and average").',
  life: [
    ['Drug trials', 'Medical trials control variables and use repeat measurements and uncertainties to decide if a treatment really works.'],
    ['Engineering testing', 'Car safety tests plan exactly what to vary and measure, then plot data to find relationships.'],
    ['Climate data', 'Scientists include error bars on temperature graphs to show what conclusions the data can really support.']
  ],
  comic: [
    P(`${C.line(40, 170, 300, 170)}${C.line(40, 170, 40, 20)}${[[80, 140], [130, 115], [180, 90], [230, 68], [280, 40]].map(p => `${C.line(p[0], p[1] - 12, p[0], p[1] + 12, { w: 2 })}<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#1b1640"/>`).join('')}${C.line(60, 154, 295, 36, { c: '#ff5a4e', w: 2.5 })}${C.line(60, 145, 295, 46, { c: '#2bb3ff', w: 2, dash: 1 })}${C.txt(255, 190, 'best & worst lines', { size: 11 })}`, 'Best-fit and worst-acceptable lines give the gradient uncertainty.'),
    P(`${C.guy(80, 120, { c: '#ffd84d', mood: 'shock' })}${C.say(110, 10, 'It is a curve! I cannot use it!', { n: 16 })}${C.guy(240, 120, { c: '#3ee0a8', mood: 'cool' })}${C.say(170, 140, 'Take logs. Now it is a line.', { n: 15, tail: 'r' })}`, 'Linearise: lg–lg plots reveal powers; ln–x plots reveal exponentials.')
  ],
  gen: [
    () => { const n = pick([0.5, 1, 1.5, 2, 3, -1, -2]); return M(`Data fits y = axⁿ. A graph of lg y against lg x has gradient ${n}. What is n?`, String(n), [String(-n), String(n * 2), sf(10 ** n)], `For lg y = n lg x + lg a, the gradient is n = ${n}.`); },
    () => { const mb = R(1, 5, 0.01), mw = mb + R(0.05, 0.5, 0.01); return Q(`The best-fit gradient is ${sf(mb)} and the worst acceptable gradient is ${sf(mw)}. What is the uncertainty in the gradient?`, mw - mb, '', `Δm = |${sf(mw)} − ${sf(mb)}| = ${sf(mw - mb)}.`, [(mw - mb) / 2, mw + mb]); },
    () => { const k = R(-3, -0.1, 0.1); return M(`For y = ae^(kx), a graph of ln y against x has gradient ${sf(k)}. What is k?`, sf(k), [sf(-k), sf(Math.exp(k)), sf(k / 2)], `ln y = kx + ln a, so gradient = k = ${sf(k)}.`); },
    () => { const c = R(0.5, 3, 0.1); return M(`A graph of ln y against x has y-intercept ${sf(c)}. What is a in y = ae^(kx)?`, sf(Math.exp(c)), [sf(c), sf(Math.log(c)), sf(10 ** c)], `Intercept = ln a → a = e^${sf(c)} = ${sf(Math.exp(c))}.`); }
  ],
  mcq: [
    M('The variable you deliberately change is the…', 'Independent variable', ['Dependent variable', 'Control variable', 'Random variable'], 'It goes on the x-axis.'),
    M('To test T = 2π√(L/g), you should plot…', 'T² against L', ['T against L', 'T against L²', 'lg T against L'], 'T² = (4π²/g)L — straight line through the origin.'),
    M('To find n in y = axⁿ, plot…', 'lg y against lg x', ['y against x', 'ln y against x', 'y against 1/x'], 'Gradient = n.'),
    M('A worst acceptable line should…', 'Pass through all the error bars with the steepest or shallowest gradient', ['Join the first and last points', 'Go through the origin', 'Ignore error bars'], 'Definition used by Cambridge.'),
    M('A control variable is one that…', 'Is kept constant throughout', ['Is measured each time', 'Is changed', 'Causes random error'], 'So it can\'t affect the result.'),
    M('A graph of y against x is a straight line through the origin. This shows…', 'y is directly proportional to x', ['y = x²', 'y is inversely proportional to x', 'No relationship'], 'Proportionality.')
  ],
  yt: ytSet('A level physics planning question error bars gradient uncertainty', [YT('Logarithmic graphs for physics', 'log graphs A level physics lg y lg x', 'Linearising')]),
  exp: [
    ['Plan: does a spring\'s period depend on mass?', 'Independent: mass; dependent: period (time 10 oscillations); control: same spring. Plot T² vs m; predict a straight line.', 'mass spring period experiment plan A level'],
    ['Cooling curve with logs', 'Record the temperature of cooling water every minute. Plot ln(θ − θ_room) against time — a straight line shows exponential cooling.', 'Newton law of cooling experiment ln graph']
  ],
  story: ['Tycho\'s data, Kepler\'s laws', 'Tycho Brahe spent 20 years measuring planet positions with record precision. After his death, Johannes Kepler analysed the data — trying shape after shape until he found the orbits were ellipses. Careful measurements plus clever analysis changed astronomy.']
});
