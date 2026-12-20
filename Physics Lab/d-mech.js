/* Mechanics: chapters 1–6, 16–18 */
CH.push({
  id: '1', n: '1', ord: 1, sec: 'mech', lvl: 'AS', title: 'Kinematics',
  tag: 'Describing motion: speed, distance vs displacement, and why some quantities need a direction.',
  book: ['1.1 Speed', '1.2 Distance & displacement', '1.3 Speed & velocity', '1.4 s–t graphs', '1.5 Combining displacements', '1.6 Combining velocities', '1.7 Subtracting vectors', '1.8 Scalars & vectors'],
  learn: [
    ['Speed', 'Average speed is total distance divided by total time. A speedometer shows <em>instantaneous</em> speed — how fast you are going at that moment. Speed in SI units is m s⁻¹.'],
    ['Distance vs displacement', 'Distance is how far you travelled along your path. Displacement is how far you ended up from the start, in a straight line, <strong>with a direction</strong>. Run once round a 400 m track: distance 400 m, displacement 0.'],
    ['Scalars and vectors', 'A scalar has size only (mass, time, speed, energy). A vector has size and direction (displacement, velocity, force, acceleration). Vectors are drawn as arrows and added tip-to-tail.'],
    ['Displacement–time graphs', 'The gradient of an s–t graph is velocity. A straight line means constant velocity; a curve means the velocity is changing. A horizontal line means the object is stopped.'],
    ['Adding vectors', 'Two perpendicular vectors combine with Pythagoras for size and tan θ for direction. A boat crossing a river: the boat\'s velocity and the river\'s velocity add to give the real velocity over the ground.']
  ],
  eq: [['v = d / t', 'average speed = distance ÷ time'], ['v = Δs / Δt', 'velocity = change in displacement ÷ time (= gradient of s–t graph)'], ['R = √(a² + b²)', 'resultant of two perpendicular vectors; tan θ = b / a']],
  tip: 'Always convert to SI before calculating: km h⁻¹ ÷ 3.6 = m s⁻¹, and cm → m.',
  life: [
    ['Average-speed cameras', 'Some roads time your car between two cameras a known distance apart. Even if you slow down at each camera, your average speed gives you away.'],
    ['Planes and crosswinds', 'A pilot points the plane slightly into the wind. The plane\'s velocity through the air plus the wind\'s velocity gives the actual path over the ground.'],
    ['Phone GPS', 'Your phone measures how your position changes over time; the change in position per second is your velocity — with a direction, which is why maps can show which way you are heading.']
  ],
  comic: [
    P(`${C.ground(170)}${C.orbit(160, 120, 110, 40)}${C.guy(60, 140, { c: '#ff5a4e', mood: 'cool' })}${C.say(110, 18, 'I ran 400 m round the track!', { n: 18 })}${C.txt(255, 190, 'start = finish', { size: 11 })}`, 'Distance travelled: 400 m. Very sweaty.'),
    P(`${C.ground(170)}${C.guy(70, 140, { c: '#ff5a4e', mood: 'shock' })}${C.guy(230, 140, { c: '#2bb3ff', mood: 'evil' })}${C.say(150, 22, 'Displacement = 0 m. You went nowhere.', { n: 20, tail: 'r' })}${C.sweat(95, 118)}`, 'Displacement only cares where you END UP.')
  ],
  gen: [
    () => { const d = R(100, 5000, 50), t = R(20, 600, 5); return Q(`A cyclist travels ${d} m in ${t} s. What is her average speed?`, d / t, 'm s⁻¹', `v = d/t = ${d}/${t} = ${sf(d / t)} m s⁻¹.`, [t / d]); },
    () => { const k = R(18, 144, 9); return Q(`A car travels at ${k} km h⁻¹. What is this in m s⁻¹?`, k / 3.6, 'm s⁻¹', `Divide by 3.6: ${k} ÷ 3.6 = ${sf(k / 3.6)} m s⁻¹ (1000 m per 3600 s).`, [k * 3.6, k / 60]); },
    () => { const a = R(3, 12), b = R(3, 12); return Q(`A walker goes ${a} km north, then ${b} km east. What is the size of her displacement?`, Math.hypot(a, b), 'km', `Perpendicular vectors: √(${a}² + ${b}²) = ${sf(Math.hypot(a, b))} km.`, [a + b, Math.abs(a - b)]); },
    () => { const vb = R(1, 5, 0.5), vr = R(0.5, 3, 0.5); const ang = Math.atan(vr / vb) * 180 / Math.PI; return Q(`A boat heads straight across a river at ${vb} m s⁻¹. The river flows at ${vr} m s⁻¹. At what angle to the "straight across" direction does the boat actually move?`, ang, '°', `tan θ = ${vr}/${vb}, so θ = ${sf(ang)}°.`, [90 - ang, Math.atan(vb / vr) * 180 / Math.PI + 5]); },
    () => { const L = R(2, 10) / 100, t = R(5, 50) / 100; return Q(`A ${L * 100} cm card on a trolley blocks a single light gate for ${t} s. What is the trolley's average speed?`, L / t, 'm s⁻¹', `Convert to metres: ${L} m ÷ ${t} s = ${sf(L / t)} m s⁻¹.`, [L * 100 / t]); }
  ],
  mcq: [
    M('Which of these is a vector?', 'Velocity', ['Speed', 'Distance', 'Time'], 'Velocity has a direction; speed is just its size.'),
    M('An athlete runs exactly one lap of a 400 m track. Her displacement is…', '0 m', ['400 m', '200 m', '127 m'], 'She finishes where she started, so displacement is zero.'),
    M('What does the gradient of a displacement–time graph give?', 'Velocity', ['Acceleration', 'Distance', 'Force'], 'Gradient = Δs/Δt = velocity.'),
    M('A horizontal line on a displacement–time graph means the object is…', 'Stationary', ['Moving at constant velocity', 'Accelerating', 'Moving backwards'], 'Displacement is not changing, so velocity is zero.'),
    M('A car goes round a roundabout at a steady 20 km h⁻¹. Which is true?', 'Its speed is constant but its velocity changes', ['Its velocity is constant', 'Both speed and velocity are constant', 'Its speed changes'], 'Direction changes, so velocity (a vector) changes.'),
    M('Two forces of 3 N and 4 N act at right angles. The resultant is…', '5 N', ['7 N', '1 N', '12 N'], '√(3² + 4²) = 5 N — the classic 3-4-5 triangle.')
  ],
  yt: ytSet('kinematics speed velocity displacement', [YT('Vectors and scalars in 5 minutes', 'scalars and vectors A level physics', 'Quick revision')]),
  exp: [
    ['Ticker-tape timer', 'A ticker-timer marks dots every 0.02 s. Even spacing = constant speed; spacing getting bigger = speeding up. Measure every fifth dot to get positions every 0.1 s.', 'ticker timer experiment speed'],
    ['Light gates', 'A card on a trolley cuts a light beam; the timer measures how long it is blocked. Card length ÷ time = speed. Two gates give the average speed between them.', 'light gate speed trolley experiment']
  ],
  story: ['Galileo timed motion with his pulse', 'Before stopwatches, Galileo is said to have timed swinging lamps and rolling balls using his own heartbeat and water clocks. By rolling balls down gentle slopes he slowed motion enough to measure it — the start of kinematics as a science.']
});

CH.push({
  id: '2', n: '2', ord: 2, sec: 'mech', lvl: 'AS', title: 'Accelerated motion',
  tag: 'Acceleration, velocity–time graphs, the suvat equations, free fall and projectiles.',
  book: ['2.1–2.3 Acceleration', '2.4–2.5 Using v–t graphs', '2.6–2.7 Measuring', '2.8–2.9 Equations of motion', '2.11–2.12 Gravity & g', '2.13–2.14 Projectiles'],
  learn: [
    ['What acceleration means', 'Acceleration is the rate of change of velocity: a = Δv/Δt, in m s⁻². Slowing down is acceleration too (negative, opposite to motion).'],
    ['Velocity–time graphs', 'Gradient of a v–t graph = acceleration. <strong>Area under</strong> a v–t graph = displacement. These two facts solve most graph questions.'],
    ['The suvat equations', 'For <em>constant</em> acceleration only. List s, u, v, a, t — you know three, want a fourth, and choose the equation without the fifth one.'],
    ['Free fall', 'Near Earth, with no air resistance, everything accelerates downwards at g = 9.81 m s⁻² — a feather and a hammer fall together on the Moon.'],
    ['Projectiles', 'Split the motion: horizontal velocity stays constant (no horizontal force), vertical motion has acceleration g. The two parts only share the time.']
  ],
  eq: [['a = (v − u) / t', 'acceleration'], ['v = u + at', ''], ['s = ut + ½at²', ''], ['v² = u² + 2as', ''], ['s = ½(u + v)t', 'all four: constant acceleration only']],
  tip: 'Pick a positive direction and stick to it. If up is positive, g = −9.81 m s⁻².',
  life: [
    ['Car 0–100 tests', 'A car that goes from 0 to 27.8 m s⁻¹ (100 km h⁻¹) in 4 s has an average acceleration of about 7 m s⁻² — around 0.7 g pushing you into your seat.'],
    ['Stopping distances', 'v² = u² + 2as shows braking distance grows with speed <em>squared</em>: double your speed and you need four times the braking distance.'],
    ['Basketball shots', 'The ball keeps its horizontal speed while gravity curves it into a parabola. Players learn the launch angle by feel — you can calculate it.']
  ],
  comic: [
    P(`${C.ground(180)}${C.ball(110, 40, 12, '#ff5a4e')}${C.ball(110, 140, 12, '#ff5a4e')}${C.arrow(140, 50, 140, 130, { label: 'g', dx: 10 })}${C.guy(230, 150, { c: '#2bb3ff', mood: 'think' })}${C.say(170, 20, 'Why does it go faster and faster?', { n: 16 })}`, 'Each second, a falling ball gains about 9.8 m s⁻¹.'),
    P(`${C.ground(180)}${C.path('M30 160 Q160 -20 290 160', { c: '#ff5a4e', w: 3 })}${C.ball(160, 72, 10, '#ffd84d')}${C.arrow(172, 72, 222, 72, { label: 'vx stays', dy: -12, dx: 10 })}${C.arrow(160, 90, 160, 135, { c: '#ff5a4e', label: 'g', dx: 12 })}${C.guy(40, 152, { c: '#3ee0a8', mood: 'cool' })}`, 'Projectiles: sideways speed stays the same, gravity only pulls down.')
  ],
  gen: [
    () => { const u = R(0, 10), v = R(12, 40), t = R(2, 10); return Q(`A car speeds up from ${u} m s⁻¹ to ${v} m s⁻¹ in ${t} s. What is its acceleration?`, (v - u) / t, 'm s⁻²', `a = (v − u)/t = (${v} − ${u})/${t} = ${sf((v - u) / t)} m s⁻².`, [(v + u) / t, v / t === (v - u) / t ? v * t : v / t]); },
    () => { const u = R(0, 8), a = R(1, 6, 0.5), t = R(2, 12); const s = u * t + 0.5 * a * t * t; return Q(`An object starts at ${u} m s⁻¹ and accelerates at ${a} m s⁻² for ${t} s. How far does it travel?`, s, 'm', `s = ut + ½at² = ${u}×${t} + ½×${a}×${t}² = ${sf(s)} m.`, [u * t + a * t * t, 0.5 * a * t * t + 1]); },
    () => { const h = R(5, 80); const t = Math.sqrt(2 * h / K.g); return Q(`A stone is dropped from rest from a ${h} m cliff. How long does it take to hit the sea? (ignore air resistance)`, t, 's', `s = ½gt² → t = √(2s/g) = √(2×${h}/9.81) = ${sf(t)} s.`, [h / K.g, Math.sqrt(h / K.g)]); },
    () => { const u = R(10, 40), a = R(4, 9); const s = u * u / (2 * a); return Q(`A car travelling at ${u} m s⁻¹ brakes with a deceleration of ${a} m s⁻². What is its braking distance?`, s, 'm', `v² = u² + 2as with v = 0: s = u²/2a = ${u}²/(2×${a}) = ${sf(s)} m.`, [u * u / a, u / a]); },
    () => { const v = R(5, 25), h = R(5, 45); const t = Math.sqrt(2 * h / K.g); return Q(`A ball is thrown horizontally at ${v} m s⁻¹ from a ${h} m high cliff. How far from the base does it land?`, v * t, 'm', `Fall time t = √(2h/g) = ${sf(t)} s. Horizontal distance = ${v} × ${sf(t)} = ${sf(v * t)} m.`, [v * h / K.g, v * Math.sqrt(h / K.g)]); },
    () => { const u = R(5, 30); const H = u * u / (2 * K.g); return Q(`A ball is thrown straight up at ${u} m s⁻¹. What maximum height does it reach?`, H, 'm', `At the top v = 0: h = u²/2g = ${u}²/(2×9.81) = ${sf(H)} m.`, [u * u / K.g, u / K.g]); }
  ],
  mcq: [
    M('The area under a velocity–time graph gives…', 'Displacement', ['Acceleration', 'Speed', 'Force'], 'Area = velocity × time = displacement.'),
    M('The gradient of a velocity–time graph gives…', 'Acceleration', ['Displacement', 'Jerk', 'Distance'], 'Gradient = Δv/Δt = acceleration.'),
    M('In a vacuum, a hammer and a feather are dropped together. Which lands first?', 'They land together', ['The hammer', 'The feather', 'It depends on their shape'], 'With no air resistance both accelerate at g.'),
    M('For a horizontally thrown projectile (no air resistance), the horizontal velocity…', 'Stays constant', ['Increases', 'Decreases to zero', 'Equals the vertical velocity'], 'No horizontal force, so no horizontal acceleration.'),
    M('The suvat equations can only be used when…', 'Acceleration is constant', ['Velocity is constant', 'The object starts from rest', 'Motion is vertical'], 'They are derived assuming uniform acceleration.'),
    M('At the very top of a ball\'s vertical flight, its acceleration is…', '9.81 m s⁻² downwards', ['Zero', '9.81 m s⁻² upwards', 'Changing direction'], 'Gravity never switches off — only the velocity is momentarily zero.')
  ],
  yt: ytSet('acceleration suvat equations of motion', [YT('Projectile motion problems', 'projectile motion A level physics worked examples', 'Projectiles')]),
  exp: [
    ['Measure g with a falling ball', 'Drop a steel ball through a trapdoor or two light gates. Time the fall over several heights, plot 2s against t² — the gradient is g.', 'measuring g free fall experiment'],
    ['Slow-motion projectile', 'Film a thrown ball in slow motion with a ruler in shot. Step through the frames: horizontal steps stay equal, vertical steps grow.', 'projectile motion slow motion experiment']
  ],
  story: ['The feather and the hammer on the Moon', 'In 1971, Apollo 15 astronaut David Scott dropped a hammer and a falcon feather together on the Moon. With no air to slow the feather, they hit the dust at the same moment — exactly as Galileo had predicted over 300 years earlier.']
});

CH.push({
  id: '3', n: '3', ord: 3, sec: 'mech', lvl: 'AS', title: 'Dynamics',
  tag: 'Newton\'s laws: why things speed up, slow down, and push back.',
  book: ['3.1 F = ma', '3.2 Identifying forces', '3.3 Weight, friction, gravity', '3.4 Mass & inertia', '3.5 Moving through fluids', '3.6 Newton\'s third law', '3.7 SI units'],
  learn: [
    ['Newton\'s first law', 'An object stays at rest or keeps moving at constant velocity unless a resultant force acts on it. Mass measures this laziness — called <em>inertia</em>.'],
    ['Newton\'s second law', 'Resultant force = mass × acceleration (F = ma). One newton is the force that gives 1 kg an acceleration of 1 m s⁻².'],
    ['Weight is a force', 'Weight W = mg, measured in newtons. Mass (kg) is the same on the Moon; weight is about one-sixth.'],
    ['Drag and terminal velocity', 'Air resistance grows with speed. A falling skydiver speeds up until drag equals weight; then resultant force is zero and she falls at constant terminal velocity.'],
    ['Newton\'s third law', 'If A pushes B, B pushes A with an equal and opposite force. The pair act on <strong>different</strong> objects and are the same type of force.']
  ],
  eq: [['F = ma', 'resultant force = mass × acceleration'], ['W = mg', 'weight = mass × g'], ['1 N = 1 kg m s⁻²', 'base units of the newton']],
  tip: 'In F = ma, F is the RESULTANT force. Draw a free-body diagram and subtract opposing forces first.',
  life: [
    ['Seat belts', 'In a crash the car stops but your body keeps going (first law). The belt supplies the force to decelerate you over a longer distance.'],
    ['Rocket launch', 'Hot gas is pushed out downwards; the gas pushes the rocket upwards (third law). As fuel burns, mass drops and acceleration increases.'],
    ['Skydiving', 'Opening a parachute massively increases drag, so the diver decelerates to a new, much lower terminal velocity — safe for landing.']
  ],
  comic: [
    P(`${C.ground(175)}${C.box(40, 120, 70, 55, '#ffd84d', 'fridge')}${C.guy(160, 145, { c: '#ff5a4e', mood: 'shock' })}${C.arrow(140, 145, 115, 145, { label: 'push' })}${C.sweat(185, 125)}${C.say(150, 22, 'It is not moving! Is it broken?', { n: 17 })}`, 'Friction balances the push: resultant force = 0, so no acceleration.'),
    P(`${C.ground(175)}${C.guy(110, 145, { c: '#2bb3ff', mood: 'happy' })}${C.guy(200, 145, { c: '#ff5a4e', mood: 'shock' })}${C.arrow(130, 140, 170, 140, { label: 'A on B' })}${C.arrow(180, 158, 140, 158, { label: 'B on A', dy: 16 })}${C.say(40, 18, 'Every push comes with a push back. Same size!', { n: 22 })}`, 'Newton\'s third law: the forces act on DIFFERENT objects.')
  ],
  gen: [
    () => { const m = R(2, 1500, 1), a = R(0.5, 8, 0.5); return Q(`What resultant force gives a ${m} kg object an acceleration of ${a} m s⁻²?`, m * a, 'N', `F = ma = ${m} × ${a} = ${sf(m * a)} N.`, [m / a, a / m]); },
    () => { const m = R(40, 120); return Q(`What is the weight of a ${m} kg person on Earth?`, m * K.g, 'N', `W = mg = ${m} × 9.81 = ${sf(m * K.g)} N.`, [m, m / K.g]); },
    () => { const m = R(500, 2000, 50), F = R(1000, 6000, 100), f = R(200, 900, 50); return Q(`A ${m} kg car has a driving force of ${F} N and total resistive force of ${f} N. What is its acceleration?`, (F - f) / m, 'm s⁻²', `Resultant = ${F} − ${f} = ${F - f} N; a = ${F - f}/${m} = ${sf((F - f) / m)} m s⁻².`, [F / m, (F + f) / m]); },
    () => { const m = R(50, 90), a = R(1, 4, 0.5); const T = m * (K.g + a); return Q(`A ${m} kg person stands in a lift accelerating upwards at ${a} m s⁻². What force does the floor exert on them?`, T, 'N', `R − mg = ma → R = m(g + a) = ${m}×(9.81 + ${a}) = ${sf(T)} N.`, [m * K.g, m * (K.g - a)]); },
    () => { const m = R(1, 10), w = R(2, 6); return Q(`On a planet, a ${m} kg mass weighs ${sf(m * w)} N. What is g on that planet?`, w, 'N kg⁻¹', `g = W/m = ${sf(m * w)}/${m} = ${sf(w)} N kg⁻¹.`, [m * w * m, w * K.g]); }
  ],
  mcq: [
    M('A skydiver falls at terminal velocity. The resultant force on her is…', 'Zero', ['Equal to her weight', 'Upwards', 'Downwards and decreasing'], 'Drag = weight, so resultant force is zero and velocity is constant.'),
    M('Which pair is a Newton\'s third law pair?', 'Earth pulls you down; you pull Earth up', ['Your weight and the floor\'s push on you', 'Thrust and drag on a plane', 'Friction and push on a box'], 'Third-law pairs act on different objects and are the same type of force.'),
    M('The SI base units of force are…', 'kg m s⁻²', ['kg m s⁻¹', 'kg m² s⁻²', 'kg s⁻²'], 'F = ma: kg × m s⁻².'),
    M('An astronaut goes from Earth to the Moon. Her mass…', 'Stays the same', ['Becomes one-sixth', 'Becomes zero', 'Increases'], 'Mass is the amount of matter; only weight changes.'),
    M('An object moves at constant velocity. What can you say?', 'The resultant force on it is zero', ['There are no forces on it', 'A constant force pushes it forward', 'It must be in space'], 'Forces can act — they just balance.'),
    M('Inertia depends on…', 'Mass', ['Speed', 'Weight only', 'Volume'], 'More mass = harder to change motion.')
  ],
  yt: ytSet('Newton\'s laws of motion dynamics', [YT('Terminal velocity explained', 'terminal velocity skydiver physics', 'Terminal velocity')]),
  exp: [
    ['F = ma with a trolley', 'Pull a trolley with a falling mass over a pulley and measure acceleration with light gates. Keep total mass constant by moving masses from trolley to hanger — a graph of a against F is a straight line.', 'Newton second law trolley experiment'],
    ['Terminal velocity in oil', 'Drop ball bearings into a tall tube of oil and mark the tube with rubber bands. Once the time between bands is constant, the ball has reached terminal velocity.', 'terminal velocity ball bearing glycerol experiment']
  ],
  story: ['Newton and the plague year', 'When Cambridge closed in 1665–66 because of plague, young Isaac Newton went home to Woolsthorpe. In those months he developed early ideas on motion, gravity and light. The laws of motion were published in his Principia in 1687.']
});

CH.push({
  id: '4', n: '4', ord: 4, sec: 'mech', lvl: 'AS', title: 'Forces',
  tag: 'Combining forces, components, centre of gravity, moments and couples.',
  book: ['4.1 Combining forces', '4.2 Components of vectors', '4.3 Centre of gravity', '4.4 Turning effect (moments)', '4.5 Torque of a couple'],
  learn: [
    ['Resolving forces', 'Any force can be split into two perpendicular components: F cos θ along the direction at angle θ, and F sin θ perpendicular to it. This makes slopes and angled ropes easy.'],
    ['Equilibrium', 'An object is in equilibrium when the resultant force is zero <strong>and</strong> the resultant moment is zero. Three forces in equilibrium form a closed triangle when drawn tip-to-tail.'],
    ['Moments', 'Moment = force × perpendicular distance from the pivot. Principle of moments: in equilibrium, total clockwise moment = total anticlockwise moment.'],
    ['Centre of gravity', 'The point where the whole weight seems to act. Objects topple when the line of their weight falls outside their base.'],
    ['Couples and torque', 'A couple is two equal, opposite, parallel forces not in line — they cause turning but no overall movement. Torque = one force × the perpendicular distance between them.']
  ],
  eq: [['Fx = F cos θ, Fy = F sin θ', 'components of a force'], ['moment = F × d', 'd measured perpendicular to the line of the force'], ['torque = F × d', 'for a couple, d = separation of the two forces'], ['W∥ = mg sin θ', 'weight component down a slope at angle θ']],
  tip: 'On a slope, resolve along and perpendicular to the slope — not horizontally and vertically.',
  life: [
    ['See-saws and spanners', 'A long spanner gives a bigger moment for the same force — that\'s why stuck nuts need a long handle.'],
    ['Tightrope walkers', 'A long pole lowers the walker\'s centre of gravity and makes small balance corrections easier.'],
    ['Steering wheels', 'Your two hands on opposite sides form a couple: they turn the wheel without pushing it sideways.']
  ],
  comic: [
    P(`${C.ground(175)}${C.path('M160 160 L150 175 L170 175 Z', { fill: '#1b1640' })}${C.line(40, 158, 280, 158, { w: 6 })}${C.guy(70, 130, { c: '#ff5a4e', mood: 'happy', s: 1.3 })}${C.guy(260, 136, { c: '#2bb3ff', mood: 'shock', s: 0.8 })}${C.say(100, 12, 'Sit further out, little one. Moments!', { n: 18 })}`, 'Big force × short distance = small force × long distance.'),
    P(`${C.ground(178)}${C.box(120, 70, 60, 108, '#ffd84d', '')}${C.line(150, 100, 150, 178, { dash: 1, c: '#ff5a4e' })}${C.txt(150, 95, 'c.g.', { size: 11 })}${C.guy(240, 150, { c: '#3ee0a8', mood: 'think' })}${C.say(200, 20, 'Weight line inside the base = no topple', { n: 15 })}`, 'Low and wide = stable. Tall and thin = wobbly.')
  ],
  gen: [
    () => { const F = R(10, 200, 5), th = R(15, 75, 5); return Q(`A ${F} N force acts at ${th}° to the horizontal. What is its horizontal component?`, F * Math.cos(th * Math.PI / 180), 'N', `Fx = F cos θ = ${F} cos ${th}° = ${sf(F * Math.cos(th * Math.PI / 180))} N.`, [F * Math.sin(th * Math.PI / 180), F / Math.cos(th * Math.PI / 180)]); },
    () => { const F = R(5, 80), d = R(5, 60) / 100; return Q(`A ${F} N force acts perpendicular to a spanner, ${d * 100} cm from the nut. What is the moment?`, F * d, 'N m', `Moment = F × d = ${F} × ${d} = ${sf(F * d)} N m (convert cm to m!).`, [F * d * 100, F / d]); },
    () => { const w1 = R(200, 600, 50), d1 = R(0.5, 2, 0.25), d2 = R(1, 3, 0.25); return Q(`On a see-saw, a child of weight ${w1} N sits ${d1} m from the pivot. Where must a ${sf(w1 * d1 / d2)} N child sit on the other side to balance?`, d2, 'm', `Principle of moments: ${w1} × ${d1} = ${sf(w1 * d1 / d2)} × d → d = ${d2} m.`, [d1, d2 * 2]); },
    () => { const m = R(2, 50), th = R(10, 50, 5); const F = m * K.g * Math.sin(th * Math.PI / 180); return Q(`A ${m} kg box rests on a smooth slope at ${th}°. What is the component of its weight down the slope?`, F, 'N', `mg sin θ = ${m}×9.81×sin ${th}° = ${sf(F)} N.`, [m * K.g * Math.cos(th * Math.PI / 180), m * Math.sin(th * Math.PI / 180)]); },
    () => { const F = R(5, 40), d = R(20, 60) / 100; return Q(`A driver applies two equal and opposite ${F} N forces to a steering wheel of diameter ${d * 100} cm. What is the torque of the couple?`, F * d, 'N m', `Torque = F × separation = ${F} × ${d} = ${sf(F * d)} N m.`, [2 * F * d, F * d / 2]); }
  ],
  mcq: [
    M('An object is in equilibrium when…', 'Resultant force and resultant moment are both zero', ['Resultant force is zero only', 'It is not moving', 'Clockwise moments are larger'], 'Both conditions are needed.'),
    M('The moment of a force is measured in…', 'N m', ['N m⁻¹', 'J s', 'N s'], 'Force × distance.'),
    M('A couple produces…', 'Turning only, no resultant force', ['A resultant force only', 'Both turning and a resultant force', 'No effect'], 'The two forces cancel but are not in line.'),
    M('Three forces in equilibrium, drawn tip-to-tail, form…', 'A closed triangle', ['A straight line', 'An open triangle', 'A square'], 'The resultant is zero, so you end where you started.'),
    M('Why is a racing car built low and wide?', 'Low centre of gravity and wide base resist toppling', ['To reduce its mass', 'To increase friction', 'To increase drag'], 'Its weight line stays inside the base at larger tilt angles.'),
    M('The component of a force F at angle θ to the horizontal, in the vertical direction, is…', 'F sin θ', ['F cos θ', 'F tan θ', 'F / sin θ'], 'Vertical is opposite the angle → sine.')
  ],
  yt: ytSet('moments torque couples equilibrium', [YT('Resolving forces on a slope', 'resolving forces inclined plane A level', 'Slopes')]),
  exp: [
    ['Find centre of gravity of a card', 'Hang an irregular card from a pin with a plumb line, draw the line; repeat from another hole. The lines cross at the centre of gravity.', 'centre of gravity plumb line experiment'],
    ['Principle of moments with a metre rule', 'Balance a metre rule on a pivot and hang masses on both sides. Check that clockwise and anticlockwise moments match.', 'principle of moments metre rule experiment']
  ],
  story: ['Archimedes: "Give me a lever…"', 'Archimedes understood levers so well that he reportedly claimed: give me a place to stand and I will move the Earth. Legend says he dragged a fully loaded ship onto land by himself using levers and pulleys.']
});

CH.push({
  id: '5', n: '5', ord: 5, sec: 'mech', lvl: 'AS', title: 'Work, energy and power',
  tag: 'Doing work, kinetic and potential energy, efficiency and power.',
  book: ['5.1 Work', '5.2 Gravitational PE', '5.3 Kinetic energy', '5.4–5.5 PE ↔ KE', '5.6 Energy transfers', '5.7 Power'],
  learn: [
    ['Work done', 'Work is done when a force moves its point of application: W = Fs cos θ, where θ is the angle between force and displacement. Work done = energy transferred, in joules.'],
    ['Kinetic and potential energy', 'Kinetic energy Eₖ = ½mv². Change in gravitational potential energy ΔEₚ = mgΔh. Falling objects swap Eₚ for Eₖ.'],
    ['Conservation of energy', 'Energy is never created or destroyed — only transferred. "Lost" energy usually becomes internal (thermal) energy because of friction or drag.'],
    ['Efficiency', 'Efficiency = useful energy out ÷ total energy in (× 100%). No real machine is 100% efficient.'],
    ['Power', 'Power is the rate of doing work: P = W/t, in watts (1 W = 1 J s⁻¹). For a vehicle at steady speed, P = Fv.']
  ],
  eq: [['W = Fs cos θ', 'work done by a force'], ['Eₖ = ½mv²', 'kinetic energy'], ['ΔEₚ = mgΔh', 'change in gravitational PE'], ['P = W / t = Fv', 'power'], ['η = useful out / total in', 'efficiency']],
  tip: 'Watch the v² in kinetic energy: doubling speed quadruples Eₖ.',
  life: [
    ['Roller coasters', 'The first hill gives the cars all their energy as Eₚ. Every later hill must be lower because some energy goes to friction and sound.'],
    ['Climbing stairs', 'Run up 3 m of stairs in 3 s and a 60 kg person develops about 600 W of useful power — the same as a strong microwave.'],
    ['Regenerative braking', 'Electric cars turn kinetic energy back into chemical energy in the battery instead of wasting it as heat in the brakes.']
  ],
  comic: [
    P(`${C.ground(178)}${C.path('M10 178 L10 60 Q60 60 120 150 Q170 200 220 120 Q260 80 310 178', { w: 3 })}${C.box(4, 44, 22, 16, '#ff5a4e', '')}${C.guy(170, 150, { c: '#ffd84d', mood: 'shock', s: 0.8 })}${C.say(60, 8, 'Top: all Ep. Bottom: all Ek. Me: all screaming.', { n: 24 })}`, 'Gravitational PE turns into kinetic energy and back again.'),
    P(`${C.ground(175)}${C.box(140, 60, 40, 30, '#2bb3ff', '10 kg')}${C.arrow(160, 120, 160, 95, { label: 'F' })}${C.guy(160, 145, { c: '#ff5a4e', mood: 'shock' })}${C.sweat(185, 125)}${C.say(200, 30, 'Holding it still = zero work. Physics is rude.', { n: 15 })}`, 'No displacement → no work done (even if your arms hurt).')
  ],
  gen: [
    () => { const m = R(0.5, 1500, 0.5), v = R(2, 30); return Q(`What is the kinetic energy of a ${m} kg object moving at ${v} m s⁻¹?`, 0.5 * m * v * v, 'J', `Eₖ = ½mv² = ½ × ${m} × ${v}² = ${sf(0.5 * m * v * v)} J.`, [m * v * v, 0.5 * m * v]); },
    () => { const m = R(1, 80), h = R(1, 50); return Q(`A ${m} kg object is lifted ${h} m. What is the gain in gravitational potential energy?`, m * K.g * h, 'J', `ΔEₚ = mgΔh = ${m} × 9.81 × ${h} = ${sf(m * K.g * h)} J.`, [m * h, 0.5 * m * h * h]); },
    () => { const h = R(1, 40); const v = Math.sqrt(2 * K.g * h); return Q(`A ball is dropped from ${h} m. Ignoring air resistance, what is its speed just before landing?`, v, 'm s⁻¹', `mgh = ½mv² → v = √(2gh) = √(2×9.81×${h}) = ${sf(v)} m s⁻¹.`, [2 * K.g * h, Math.sqrt(K.g * h)]); },
    () => { const F = R(20, 300, 10), s = R(2, 30), th = R(0, 60, 10); const W = F * s * Math.cos(th * Math.PI / 180); return Q(`A ${F} N force pulls a sledge ${s} m along flat ground. The rope is at ${th}° to the ground. How much work is done by the force?`, W, 'J', `W = Fs cos θ = ${F}×${s}×cos ${th}° = ${sf(W)} J.`, [F * s * Math.sin(th * Math.PI / 180) || F * s * 2, F * s / Math.max(0.2, Math.cos(th * Math.PI / 180)) + 1]); },
    () => { const F = R(200, 3000, 50), v = R(5, 35); return Q(`A car travels at a steady ${v} m s⁻¹ against total resistive forces of ${F} N. What power does the engine provide?`, F * v, 'W', `At steady speed driving force = ${F} N; P = Fv = ${F}×${v} = ${sf(F * v)} W.`, [F / v, 0.5 * F * v * v]); },
    () => { const ein = R(200, 2000, 50), eff = R(20, 90, 5); return Q(`A motor is ${eff}% efficient. It is supplied with ${ein} J. How much useful energy does it output?`, ein * eff / 100, 'J', `Useful = ${eff}/100 × ${ein} = ${sf(ein * eff / 100)} J.`, [ein * (100 - eff) / 100, ein / (eff / 100)]); }
  ],
  mcq: [
    M('A weightlifter holds a barbell still above her head. The work she does on it is…', 'Zero', ['Equal to its weight', 'Increasing every second', 'Equal to mgh per second'], 'No movement in the direction of the force → no work.'),
    M('If a car\'s speed doubles, its kinetic energy…', 'Is four times bigger', ['Doubles', 'Stays the same', 'Halves'], 'Eₖ ∝ v².'),
    M('One watt equals…', 'One joule per second', ['One newton per metre', 'One joule per metre', 'One newton second'], 'P = W/t.'),
    M('A satellite moves in a circle at constant speed. The work done on it by gravity is…', 'Zero', ['Positive', 'Negative', 'Equal to its Eₖ'], 'Gravity is perpendicular to its motion (cos 90° = 0).'),
    M('Which is the base-unit form of the joule?', 'kg m² s⁻²', ['kg m s⁻²', 'kg m² s⁻³', 'kg m s⁻¹'], 'J = N m = kg m s⁻² × m.'),
    M('Where does "lost" energy usually go when a ball bounces lower each time?', 'Internal (thermal) energy and sound', ['It is destroyed', 'Into gravitational PE', 'Into the ball\'s mass'], 'Energy is conserved but dissipated.')
  ],
  yt: ytSet('work energy power', [YT('Roller coaster energy physics', 'roller coaster energy conservation physics', 'Energy in action')]),
  exp: [
    ['Your own power output', 'Time yourself running up a flight of stairs. Measure the vertical height. Power = mgh ÷ t. Compare walking and running.', 'measuring human power stairs experiment'],
    ['Bouncing ball efficiency', 'Drop a ball from a measured height and record the bounce height (slow-mo video helps). Efficiency of the bounce = bounce height ÷ drop height.', 'bouncing ball energy loss experiment']
  ],
  story: ['James Watt and the horse', 'To sell steam engines, James Watt needed to compare them with horses. He estimated a horse could do about 33 000 foot-pounds of work per minute — about 746 W. We still rate car engines in "horsepower", and the SI unit of power is named after Watt.']
});

CH.push({
  id: '6', n: '6', ord: 6, sec: 'mech', lvl: 'AS', title: 'Momentum',
  tag: 'Momentum, collisions, explosions and the link with force.',
  book: ['6.1 Momentum', '6.2–6.3 Collisions', '6.4 Explosions & crash-landings', '6.5 Collisions in 2D', '6.6 Momentum & Newton\'s laws', '6.7 Understanding motion'],
  learn: [
    ['Momentum', 'Momentum p = mv, a vector, unit kg m s⁻¹ (or N s). A slow truck can have more momentum than a fast bullet.'],
    ['Conservation of momentum', 'In a closed system (no external forces), total momentum before = total momentum after. This works for every collision and explosion.'],
    ['Elastic vs inelastic', 'In a perfectly elastic collision kinetic energy is also conserved, and the relative speed of approach = relative speed of separation. In inelastic collisions some Eₖ becomes heat, sound or deformation.'],
    ['Force is rate of change of momentum', 'Newton\'s second law in full: F = Δp/Δt. Spreading the change over more time means a smaller force — the idea behind airbags and crumple zones.'],
    ['Explosions', 'Start with zero momentum, end with zero momentum: the pieces fly apart with equal and opposite momenta. Guns recoil for this reason.']
  ],
  eq: [['p = mv', 'momentum'], ['m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'conservation of momentum'], ['F = Δp / Δt', 'resultant force = rate of change of momentum'], ['u₁ − u₂ = v₂ − v₁', 'perfectly elastic collisions only']],
  tip: 'Give one direction positive. A ball bouncing back from a wall has Δp = m(v − (−u)) = m(u + v), not zero.',
  life: [
    ['Airbags and crumple zones', 'Your momentum must drop to zero in a crash. Making the stop last longer reduces the force on you.'],
    ['Catching an egg', 'Move your hands back as you catch — the egg stops over a longer time and survives.'],
    ['Rocket in space', 'There is nothing to push against in space; the rocket gains forward momentum equal to the backward momentum of its exhaust gas.']
  ],
  comic: [
    P(`${C.ground(175)}${C.car(80, 168, '#ff5a4e')}${C.arrow(125, 140, 165, 140, { label: '20 m/s' })}${C.car(250, 168, '#2bb3ff')}${C.say(110, 20, 'Total momentum before = total after. Always.', { n: 20 })}`, 'Collisions: momentum is shared, never lost.'),
    P(`${C.ground(175)}${C.guy(100, 145, { c: '#ffd84d', mood: 'shock' })}${C.ball(210, 140, 8, '#1b1640')}${C.arrow(220, 140, 290, 140, { label: 'ball' })}${C.arrow(75, 160, 30, 160, { label: 'recoil', dy: 16 })}${C.say(130, 30, 'Why did I fly backwards?!', { n: 14 })}`, 'Throw something forward and you get pushed back: total momentum stays zero.')
  ],
  gen: [
    () => { const m = R(0.05, 2000, 0.05), v = R(1, 40); return Q(`What is the momentum of a ${sf(m)} kg object moving at ${v} m s⁻¹?`, m * v, 'kg m s⁻¹', `p = mv = ${sf(m)} × ${v} = ${sf(m * v)} kg m s⁻¹.`, [0.5 * m * v * v, m / v]); },
    () => { const m1 = R(1, 5), u1 = R(2, 10), m2 = R(1, 5); const v = m1 * u1 / (m1 + m2); return Q(`A ${m1} kg trolley moving at ${u1} m s⁻¹ hits a stationary ${m2} kg trolley and they stick together. What is their common velocity?`, v, 'm s⁻¹', `m₁u₁ = (m₁ + m₂)v → v = ${m1}×${u1}/${m1 + m2} = ${sf(v)} m s⁻¹.`, [m1 * u1 / m2, u1 / 2 === v ? u1 : u1 / 2]); },
    () => { const mg = R(2, 6), mb = R(10, 60) / 1000, vb = R(200, 900, 50); return Q(`A ${mg} kg gun fires a ${mb * 1000} g bullet at ${vb} m s⁻¹. What is the recoil speed of the gun?`, mb * vb / mg, 'm s⁻¹', `Total p = 0: ${mg}v = ${mb}×${vb} → v = ${sf(mb * vb / mg)} m s⁻¹.`, [mb * 1000 * vb / mg, mg * vb / mb / 1e5]); },
    () => { const m = R(0.1, 0.6, 0.05), u = R(5, 25), v = R(3, 20), t = R(5, 50) / 1000; const F = m * (u + v) / t; return Q(`A ${sf(m)} kg ball hits a wall at ${u} m s⁻¹ and rebounds at ${v} m s⁻¹. Contact lasts ${t * 1000} ms. What is the average force on the ball?`, F, 'N', `Δp = m(u + v) = ${sf(m)}×${u + v} = ${sf(m * (u + v))} N s (it reverses!). F = Δp/Δt = ${sf(F)} N.`, [m * (u - v) / t, m * u / t]); },
    () => { const m = R(50, 90), v = R(5, 15), t = R(0.05, 0.5, 0.05); return Q(`A ${m} kg crash-test dummy moving at ${v} m s⁻¹ is stopped by an airbag in ${t} s. What average force acts on it?`, m * v / t, 'N', `F = Δp/Δt = ${m}×${v}/${t} = ${sf(m * v / t)} N.`, [m * v * t, 0.5 * m * v * v / t]); }
  ],
  mcq: [
    M('Momentum is conserved in a collision when…', 'No external resultant force acts', ['Kinetic energy is conserved', 'The objects stick together', 'The collision is elastic'], 'It is a closed-system law, true for all collision types.'),
    M('In a perfectly elastic collision…', 'Momentum and kinetic energy are both conserved', ['Only momentum is conserved', 'Only kinetic energy is conserved', 'Neither is conserved'], 'Elastic means no Eₖ is lost.'),
    M('The unit N s is equivalent to…', 'kg m s⁻¹', ['kg m s⁻²', 'J', 'W s'], 'N s = kg m s⁻² × s.'),
    M('Airbags reduce injury because they…', 'Increase the time over which momentum changes', ['Reduce the change in momentum', 'Increase the passenger\'s momentum', 'Absorb momentum completely'], 'Same Δp, longer Δt → smaller F.'),
    M('Before an explosion a firework is at rest. After, the total momentum of the fragments is…', 'Zero', ['Very large', 'Equal to the chemical energy', 'Upwards'], 'Momentum before was zero.'),
    M('Force equals…', 'Rate of change of momentum', ['Momentum × time', 'Change in kinetic energy', 'Mass × velocity'], 'Newton\'s second law: F = Δp/Δt.')
  ],
  yt: ytSet('momentum conservation collisions', [YT('Elastic vs inelastic collisions', 'elastic inelastic collisions A level physics', 'Collisions')]),
  exp: [
    ['Air-track collisions', 'Gliders on an air track move with almost no friction. Time them through light gates before and after collisions and check total momentum.', 'air track collision momentum experiment'],
    ['Newton\'s cradle', 'Lift one ball and release: one ball flies out the other end. Only that pattern conserves both momentum and kinetic energy.', 'Newton\'s cradle physics explained slow motion']
  ],
  story: ['Descartes vs Leibniz: what is "quantity of motion"?', 'In the 1600s scientists argued whether motion was measured by mv (Descartes) or mv² (Leibniz). Both were right — they had found two different conserved quantities: momentum and (twice) kinetic energy.']
});

CH.push({
  id: '16', n: '16', ord: 16, sec: 'mech', lvl: 'A', title: 'Circular motion',
  tag: 'Radians, angular speed and the centripetal force that bends paths into circles.',
  book: ['16.1 Describing circular motion', '16.2 Radians', '16.3 Changing velocity', '16.4 Angular speed', '16.5 Centripetal forces', '16.6 Acceleration & force', '16.7 Origins of centripetal forces'],
  learn: [
    ['Radians', 'An angle in radians = arc length ÷ radius. A full circle is 2π rad = 360°, so 1 rad ≈ 57.3°.'],
    ['Angular speed ω', 'ω = Δθ/Δt in rad s⁻¹. For one revolution ω = 2π/T. Linear speed v = ωr.'],
    ['Constant speed, changing velocity', 'In a circle the direction keeps changing, so the velocity changes — the object is accelerating towards the centre even at steady speed.'],
    ['Centripetal force', 'A resultant force towards the centre is needed: F = mv²/r = mω²r. It is not a new force — it is provided by tension, gravity, friction or a normal force.'],
    ['No "centrifugal force"', 'When a car turns and you slide outward, nothing pushes you out. Your body simply tries to carry on in a straight line (first law).']
  ],
  eq: [['θ = s / r', 'angle in radians'], ['ω = 2π / T = 2πf', 'angular speed'], ['v = ωr', 'linear speed'], ['a = v²/r = ω²r', 'centripetal acceleration'], ['F = mv²/r = mω²r', 'centripetal force']],
  tip: 'Always identify WHICH real force provides the centripetal force — examiners ask for it.',
  life: [
    ['Cars on bends', 'Friction between tyres and road provides the centripetal force. On ice there is little friction, so cars slide straight on.'],
    ['Washing machine spin', 'The drum pushes clothes in a circle, but water passes through the holes and continues in straight lines — clothes come out drier.'],
    ['Loop-the-loop', 'At the top, gravity and the track push you towards the centre. Go fast enough and the track still pushes on you — you stay in your seat upside down.']
  ],
  comic: [
    P(`${C.orbit(160, 105, 80, 80)}${C.ball(240, 105, 12, '#ff5a4e')}${C.line(160, 105, 228, 105, { w: 2 })}${C.arrow(240, 105, 240, 40, { label: 'v', dx: 12 })}${C.arrow(228, 120, 190, 120, { c: '#ff5a4e', label: 'F', dy: 16 })}${C.guy(160, 108, { c: '#ffd84d', mood: 'cool', s: 0.8 })}`, 'The force points to the centre; the velocity points along the circle.'),
    P(`${C.ground(175)}${C.path('M20 175 Q200 175 240 60', { w: 3 })}${C.car(150, 150, '#2bb3ff')}${C.arrow(190, 130, 280, 130, { c: '#ff5a4e', label: 'goes straight', dy: -8 })}${C.say(10, 18, 'No friction on ice = no centripetal force!', { n: 20 })}`, 'Without a centre-pointing force, objects carry on in a straight line.')
  ],
  gen: [
    () => { const T = R(0.5, 10, 0.5); return Q(`An object turns in a circle once every ${T} s. What is its angular speed?`, 2 * Math.PI / T, 'rad s⁻¹', `ω = 2π/T = 2π/${T} = ${sf(2 * Math.PI / T)} rad s⁻¹.`, [T / (2 * Math.PI), 360 / T]); },
    () => { const m = R(0.1, 2, 0.1), v = R(2, 15), r = R(0.3, 3, 0.1); return Q(`A ${sf(m)} kg ball on a string moves in a circle of radius ${sf(r)} m at ${v} m s⁻¹. What is the tension (centripetal force)?`, m * v * v / r, 'N', `F = mv²/r = ${sf(m)}×${v}²/${sf(r)} = ${sf(m * v * v / r)} N.`, [m * v / r, m * v * v * r]); },
    () => { const m = R(800, 1500, 50), v = R(10, 30), r = R(30, 200, 10); return Q(`A ${m} kg car takes a bend of radius ${r} m at ${v} m s⁻¹. What friction force is needed?`, m * v * v / r, 'N', `Friction provides F = mv²/r = ${m}×${v}²/${r} = ${sf(m * v * v / r)} N.`, [m * v / r, m * K.g]); },
    () => { const deg = pick([30, 45, 60, 90, 120, 180, 270]); return Q(`Convert ${deg}° to radians.`, deg * Math.PI / 180, 'rad', `rad = deg × π/180 = ${sf(deg * Math.PI / 180)} rad.`, [deg * 180 / Math.PI / 100, deg / 360]); },
    () => { const w = R(1, 20), r = R(0.1, 2, 0.1); return Q(`A point on a wheel of radius ${sf(r)} m turns at ${w} rad s⁻¹. What is its linear speed?`, w * r, 'm s⁻¹', `v = ωr = ${w}×${sf(r)} = ${sf(w * r)} m s⁻¹.`, [w / r, w * r * r]); }
  ],
  mcq: [
    M('An object moves in a circle at constant speed. Its acceleration is…', 'Towards the centre', ['Zero', 'Along the direction of motion', 'Away from the centre'], 'Velocity changes direction, so it accelerates centripetally.'),
    M('How many radians are in a full circle?', '2π', ['π', '360', 'π/2'], '2π rad = 360°.'),
    M('For a satellite in circular orbit, the centripetal force is provided by…', 'Gravity', ['Its engines', 'Centrifugal force', 'Air resistance'], 'Gravitational attraction towards Earth.'),
    M('If speed doubles at the same radius, the centripetal force needed…', 'Quadruples', ['Doubles', 'Halves', 'Stays the same'], 'F ∝ v².'),
    M('The work done by a centripetal force on an object in uniform circular motion is…', 'Zero', ['mv²', 'Positive', 'Negative'], 'Force is perpendicular to velocity.'),
    M('Which is NOT a real force?', 'Centrifugal force (in an inertial frame)', ['Tension', 'Friction', 'Gravity'], 'The outward "push" is just inertia.')
  ],
  yt: ytSet('circular motion centripetal force', [YT('Bucket of water swung overhead', 'bucket of water vertical circle physics', 'Demo')]),
  exp: [
    ['Whirling bung', 'Whirl a rubber bung on a string through a glass tube, with masses hanging from the other end providing the tension. Measure the period for different radii and check F = mω²r.', 'whirling bung centripetal force experiment'],
    ['Bucket over the head', 'Swing a bucket of water in a vertical circle fast enough and the water stays in at the top, because gravity alone is not enough to give the required centripetal acceleration.', 'bucket of water swing physics']
  ],
  story: ['Huygens beats Newton to the formula', 'Christiaan Huygens worked out the formula for centripetal force (v²/r) around 1659 while studying pendulum clocks — years before Newton used it to explain the orbit of the Moon.']
});

CH.push({
  id: '17', n: '17', ord: 17, sec: 'mech', lvl: 'A', title: 'Gravitational fields',
  tag: 'Newton\'s law of gravitation, field strength, potential and orbits.',
  book: ['17.1 Representing a field', '17.2 Field strength g', '17.3 Energy in a field', '17.4 Gravitational potential', '17.5 Orbiting under gravity', '17.6 Orbital period', '17.7 Orbiting the Earth'],
  learn: [
    ['Newton\'s law of gravitation', 'Every two masses attract: F = GMm/r², where r is the distance between their centres. Double the distance, quarter the force (inverse square law).'],
    ['Field strength g', 'Gravitational field strength = force per unit mass, g = F/m = GM/r² for a point or spherical mass. Near Earth\'s surface the field is nearly uniform at 9.81 N kg⁻¹.'],
    ['Gravitational potential φ', 'φ = −GM/r: the work done per unit mass bringing a mass from infinity to that point. It is negative because gravity attracts — you need to do work to escape.'],
    ['Orbits', 'For a circular orbit gravity provides the centripetal force: GMm/r² = mv²/r. This gives T² ∝ r³: the square of the orbital period is proportional to the cube of the orbit radius.'],
    ['Geostationary satellites', 'Period 24 h, orbiting above the equator, moving west to east. They stay above one point on Earth — perfect for TV and weather satellites.']
  ],
  eq: [['F = GMm / r²', 'Newton\'s law of gravitation'], ['g = GM / r²', 'field strength of a point mass'], ['φ = −GM / r', 'gravitational potential'], ['T² = (4π² / GM) r³', 'orbital period'], ['ΔEₚ = mΔφ', 'change in potential energy']],
  tip: 'r is measured from the CENTRE of the planet: r = planet radius + height of orbit.',
  life: [
    ['GPS satellites', 'About 30 satellites orbit at ~20 000 km. Your phone times signals from several to find your position.'],
    ['Tides', 'The Moon\'s pull is slightly stronger on the side of Earth facing it, which stretches the oceans into two bulges.'],
    ['Astronauts "weightless"', 'On the ISS gravity is still about 90% as strong as on the ground. Astronauts float because they and the station are falling around Earth together.']
  ],
  comic: [
    P(`${C.planet(110, 110, 46, '#2bb3ff')}${C.orbit(110, 110, 95, 75)}${C.box(196, 100, 22, 14, '#ffd84d', '')}${C.guy(207, 80, { c: '#ff5a4e', mood: 'cool', s: 0.6 })}${C.say(190, 14, 'I am falling... I just keep missing.', { n: 14 })}`, 'An orbit is free fall with enough sideways speed to miss the ground.'),
    P(`${C.planet(60, 110, 30, '#3ee0a8')}${C.guy(140, 115, { c: '#ff5a4e', mood: 'happy', s: 0.9 })}${C.guy(260, 115, { c: '#ff5a4e', mood: 'sad', s: 0.6 })}${C.txt(140, 160, 'r', { size: 14 })}${C.txt(260, 160, '2r → F/4', { size: 14 })}${C.say(150, 14, 'Double the distance? Quarter the hug.', { n: 18 })}`, 'Inverse square law: F ∝ 1/r².')
  ],
  gen: [
    () => { const M = R(1, 9) * 1e24, r = R(3, 9) * 1e6; return Q(`A planet has mass ${sf(M)} kg. What is the gravitational field strength at a distance ${sf(r)} m from its centre? (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`, K.G * M / (r * r), 'N kg⁻¹', `g = GM/r² = 6.67×10⁻¹¹ × ${sf(M)} / (${sf(r)})² = ${sf(K.G * M / (r * r))} N kg⁻¹.`, [K.G * M / r, K.G * M / (r * r * r) * 1e6]); },
    () => { const k = pick([2, 3, 4, 5, 10]), F = R(100, 900, 50); return Q(`Two masses attract with a force of ${F} N. The distance between them is multiplied by ${k}. What is the new force?`, F / (k * k), 'N', `Inverse square: F/${k}² = ${F}/${k * k} = ${sf(F / (k * k))} N.`, [F / k, F * k]); },
    () => { const M = 5.97e24, h = R(200, 2000, 100) * 1e3, Re = 6.37e6; const r = Re + h; const v = Math.sqrt(K.G * M / r); return Q(`A satellite orbits ${h / 1000} km above Earth's surface. Earth: mass 5.97 × 10²⁴ kg, radius 6370 km. What is its orbital speed?`, v, 'm s⁻¹', `v = √(GM/r) with r = 6.37×10⁶ + ${sf(h)} = ${sf(r)} m → v = ${sf(v)} m s⁻¹.`, [Math.sqrt(K.G * M / h), Math.sqrt(2 * K.G * M / r)]); },
    () => { const M = 5.97e24, r = R(7, 42, 1) * 1e6; const T = 2 * Math.PI * Math.sqrt(r ** 3 / (K.G * M)); return Q(`A satellite has a circular orbit of radius ${sf(r)} m around Earth (mass 5.97 × 10²⁴ kg). What is its period in hours?`, T / 3600, 'h', `T = 2π√(r³/GM) = ${sf(T)} s = ${sf(T / 3600)} h.`, [T / 60, T / 3600 * 2]); },
    () => { const M = R(1, 9) * 1e24, r = R(3, 9) * 1e6; return Q(`What is the gravitational potential at ${sf(r)} m from the centre of a ${sf(M)} kg planet?`, -K.G * M / r, 'J kg⁻¹', `φ = −GM/r = ${sf(-K.G * M / r)} J kg⁻¹ (always negative).`, [K.G * M / r, -K.G * M / (r * r)]); }
  ],
  mcq: [
    M('Gravitational potential at infinity is defined as…', 'Zero', ['Infinite', '9.81 J kg⁻¹', 'Negative infinity'], 'Potentials get less negative as you move away, reaching 0 at infinity.'),
    M('A geostationary satellite has a period of…', '24 hours', ['90 minutes', '12 hours', '27 days'], 'It matches Earth\'s rotation.'),
    M('For satellites in circular orbits around the same planet, the period T and orbit radius r are related by…', 'T² ∝ r³', ['T ∝ r', 'T² ∝ r²', 'T ∝ r³'], 'From GMm/r² = mω²r.'),
    M('The unit of gravitational field strength N kg⁻¹ is equivalent to…', 'm s⁻²', ['m s⁻¹', 'J kg⁻¹', 'kg m s⁻²'], 'N/kg = (kg m s⁻²)/kg.'),
    M('Gravitational field lines around Earth point…', 'Radially inwards', ['Radially outwards', 'Along the equator', 'In circles'], 'They show the direction of the force on a mass.'),
    M('Astronauts on the ISS feel weightless because…', 'They are in free fall with the station', ['There is no gravity in orbit', 'They are beyond Earth\'s field', 'The station shields gravity'], 'Gravity there is about 0.9 g.')
  ],
  yt: ytSet('gravitational fields potential orbits', [YT('Geostationary orbit explained', 'geostationary orbit A level physics', 'Satellites')]),
  exp: [
    ['Cavendish experiment', 'Henry Cavendish used a torsion balance with lead spheres to measure the tiny attraction between masses in a lab — and so found G (and Earth\'s mass).', 'Cavendish experiment gravity torsion balance'],
    ['Model an orbit on a stretchy sheet', 'Stretch a lycra sheet, put a heavy ball in the middle and roll marbles around it. They spiral like orbits (with friction).', 'gravity well spandex demonstration']
  ],
  story: ['Weighing the Earth', 'In 1798 Henry Cavendish, a shy aristocrat, measured the attraction between lead balls in a sealed shed, watching through a telescope so his body heat would not disturb it. His result let scientists calculate the mass of the whole Earth.']
});

CH.push({
  id: '18', n: '18', ord: 18, sec: 'mech', lvl: 'A', title: 'Oscillations',
  tag: 'Simple harmonic motion, its graphs and energy, damping and resonance.',
  book: ['18.1 Free & forced', '18.2–18.3 Describing oscillations', '18.4 s.h.m.', '18.5 s.h.m. graphs', '18.6 Angular frequency', '18.7 Equations of s.h.m.', '18.8 Energy', '18.9 Damping', '18.10 Resonance'],
  learn: [
    ['Describing oscillations', 'Amplitude x₀ (max displacement), period T, frequency f = 1/T, and phase difference (how far "out of step" two oscillations are, in radians).'],
    ['Simple harmonic motion', 'Acceleration is proportional to displacement and directed towards the equilibrium position: a = −ω²x. Pendulums (small swings) and masses on springs do this.'],
    ['The s.h.m. graphs', 'x = x₀ sin ωt. Velocity is greatest at the centre and zero at the ends; acceleration is greatest at the ends. Each graph is a quarter-cycle shifted from the previous.'],
    ['Energy in s.h.m.', 'Energy swaps between kinetic and potential, total constant (if undamped). Eₖ is max at the centre; Eₚ is max at the extremes.'],
    ['Damping and resonance', 'Damping removes energy and reduces amplitude. Resonance: when the driving frequency equals the natural frequency, amplitude becomes very large. Damping lowers and broadens the resonance peak.']
  ],
  eq: [['a = −ω²x', 'definition of s.h.m.'], ['x = x₀ sin ωt', 'displacement (or cos)'], ['v = ±ω√(x₀² − x²)', 'speed at displacement x'], ['v₀ = ωx₀', 'maximum speed'], ['E = ½mω²x₀²', 'total energy'], ['ω = 2πf = 2π/T', 'angular frequency']],
  tip: 'Learn the shapes: if x is a sine curve, v is a cosine and a is a negative sine.',
  life: [
    ['Car suspension', 'Shock absorbers critically damp the springs so the car returns to level quickly without bouncing.'],
    ['Tacoma Narrows & Millennium Bridge', 'Bridges can wobble dangerously when forces push them near a natural frequency. London\'s Millennium Bridge needed dampers after crowds made it sway.'],
    ['Microwave ovens and MRI', 'Resonance is useful too: radio tuners, microwave heating of water and MRI scanners all depend on matching a natural frequency.']
  ],
  comic: [
    P(`${C.line(160, 10, 160, 22, { w: 4 })}${C.line(160, 22, 90, 130, { w: 2 })}${C.ball(90, 140, 14, '#ff5a4e')}${C.path('M70 160 Q160 200 250 160', { dash: 1, w: 2 })}${C.guy(230, 140, { c: '#2bb3ff', mood: 'happy' })}${C.say(180, 30, 'Fastest in the middle, stops at the ends!', { n: 15 })}`, 'In s.h.m. the speed is max at equilibrium, zero at the extremes.'),
    P(`${C.ground(178)}${C.line(40, 178, 40, 60, { w: 3 })}${C.line(280, 178, 280, 60, { w: 3 })}${C.path('M40 80 Q160 150 280 80', { w: 4, c: '#ff5a4e' })}${C.guy(160, 95, { c: '#ffd84d', mood: 'shock', s: 0.8 })}${C.say(80, 14, 'We matched its natural frequency. Oops.', { n: 22 })}`, 'Resonance: small pushes at the right frequency build huge amplitude.')
  ],
  gen: [
    () => { const f = R(0.5, 20, 0.5), x0 = R(1, 20) / 100; const v0 = 2 * Math.PI * f * x0; return Q(`An object oscillates in s.h.m. with frequency ${f} Hz and amplitude ${x0 * 100} cm. What is its maximum speed?`, v0, 'm s⁻¹', `v₀ = ωx₀ = 2π×${f}×${x0} = ${sf(v0)} m s⁻¹.`, [f * x0, 2 * Math.PI * f * x0 * 100]); },
    () => { const f = R(0.5, 10, 0.5), x0 = R(1, 20) / 100; const a = (2 * Math.PI * f) ** 2 * x0; return Q(`For s.h.m. with frequency ${f} Hz and amplitude ${x0 * 100} cm, what is the maximum acceleration?`, a, 'm s⁻²', `a_max = ω²x₀ = (2π×${f})² × ${x0} = ${sf(a)} m s⁻².`, [2 * Math.PI * f * x0, (2 * Math.PI * f) * x0 * x0]); },
    () => { const T = R(0.2, 5, 0.1); return Q(`An oscillator has period ${sf(T)} s. What is its angular frequency?`, 2 * Math.PI / T, 'rad s⁻¹', `ω = 2π/T = ${sf(2 * Math.PI / T)} rad s⁻¹.`, [1 / T, 2 * Math.PI * T]); },
    () => { const m = R(0.1, 2, 0.1), f = R(1, 5, 0.5), x0 = R(2, 15) / 100; const E = 0.5 * m * (2 * Math.PI * f) ** 2 * x0 * x0; return Q(`A ${sf(m)} kg mass oscillates at ${f} Hz with amplitude ${x0 * 100} cm. What is its total energy?`, E, 'J', `E = ½mω²x₀² = ½×${sf(m)}×(2π×${f})²×${x0}² = ${sf(E)} J.`, [0.5 * m * (2 * Math.PI * f) * x0, m * (2 * Math.PI * f) ** 2 * x0]); },
    () => { const x0 = R(5, 20), x = R(1, 4); const w = R(2, 10); const v = w * Math.sqrt(x0 * x0 - x * x) / 100; return Q(`In s.h.m. with ω = ${w} rad s⁻¹ and amplitude ${x0} cm, what is the speed when the displacement is ${x} cm?`, v, 'm s⁻¹', `v = ω√(x₀² − x²) = ${w}×√(${x0}² − ${x}²) cm s⁻¹ = ${sf(v)} m s⁻¹.`, [w * (x0 - x) / 100, w * x0 / 100]); }
  ],
  mcq: [
    M('In s.h.m., acceleration is…', 'Proportional to displacement and opposite in direction', ['Constant', 'Proportional to velocity', 'Zero at the extremes'], 'a = −ω²x.'),
    M('Where is the speed of an object in s.h.m. greatest?', 'At the equilibrium position', ['At maximum displacement', 'Half-way out', 'It is constant'], 'All energy is kinetic there.'),
    M('Resonance occurs when…', 'Driving frequency equals natural frequency', ['Damping is zero', 'Amplitude is small', 'Driving frequency is twice natural frequency'], 'Maximum energy transfer at matching frequencies.'),
    M('Increasing damping in a forced oscillator makes the resonance peak…', 'Lower and broader', ['Higher and narrower', 'Move to higher frequency', 'Disappear instantly'], 'Damping removes energy each cycle.'),
    M('Critical damping means the system…', 'Returns to equilibrium in the shortest time without oscillating', ['Oscillates forever', 'Never returns', 'Oscillates with increasing amplitude'], 'Used in car suspension.'),
    M('If displacement x = x₀ sin ωt, then velocity is…', 'v = ωx₀ cos ωt', ['v = −ωx₀ sin ωt', 'v = ω²x₀ sin ωt', 'v = x₀ cos ωt'], 'Velocity leads displacement by π/2.')
  ],
  yt: ytSet('simple harmonic motion damping resonance', [YT('Tacoma Narrows bridge footage', 'Tacoma Narrows bridge collapse footage physics', 'Resonance in real life')]),
  exp: [
    ['Mass on a spring', 'Hang masses on a spring, time 10 oscillations for each and plot T² against m. A straight line confirms T = 2π√(m/k).', 'mass spring oscillation period experiment'],
    ['Barton\'s pendulums', 'Several pendulums of different lengths hang from one string, driven by a heavy pendulum. The one with the same length swings hugely — resonance you can see.', 'Barton\'s pendulums resonance demonstration']
  ],
  story: ['Soldiers break step on bridges', 'In 1831 the Broughton Suspension Bridge near Manchester collapsed as 74 soldiers marched across in step, possibly setting it vibrating. Ever since, soldiers have been told to break step when crossing bridges.']
});
