/* app.js — routing, pages and the endless quiz */
{
  const view = document.getElementById('view');
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('pl:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('pl:' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const order = ['mech', 'matter', 'waves', 'elec', 'fields', 'modern', 'apps', 'prac'];
  const chs = CH.slice().sort((a, b) => a.ord - b.ord);
  const byId = Object.fromEntries(chs.map(c => [c.id, c]));
  const secOf = id => SECTIONS.find(s => s.id === id);

  const heroArt = () => `<svg viewBox="0 0 420 300" role="img" aria-label="Cartoon mascot Quarky juggling a planet, an atom and a light wave">
    <circle cx="210" cy="150" r="128" fill="#2a2470"/>
    ${C.orbit(210, 150, 150, 60)}
    ${C.planet(80, 70, 26, '#2bb3ff')}${C.atom(330, 80, 1)}${C.wave(270, 230, 120, 12, 2.5, '#ffd84d', 4)}
    ${C.star(60, 210, 10)}${C.star(370, 160, 8, '#ff7ac8')}${C.star(150, 40, 7, '#3ee0a8')}
    ${C.path('M150 160 Q120 110 100 92', { c: '#fff', w: 2 })}${C.path('M260 160 Q300 110 312 96', { c: '#fff', w: 2 })}
    <g transform="translate(0 20)">${C.guy(210, 170, { c: '#ff5a4e', s: 2.6, mood: 'happy' })}</g>
    ${C.say(236, 40, "Physics is just the universe's rulebook. Let's read it!", { n: 20 })}
  </svg>`;

  // contact card: Quarky sends a paper plane to rara's Telegram
  const tgCard = () => `<a class="tg" href="https://t.me/vyrrae" target="_blank" rel="noopener" aria-label="Message rara on Telegram, @vyrrae (opens Telegram)">
    <svg viewBox="0 0 150 120" aria-hidden="true">
      <circle cx="75" cy="64" r="52" fill="#2a2470"/>
      <path d="M44 66 Q66 22 106 32" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round"/>
      <g transform="translate(104 18) rotate(-12)"><path d="M0 14 L30 0 L22 30 L14 20 Z" fill="#2bb3ff" stroke="#1b1640" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 20 L30 0" stroke="#1b1640" stroke-width="2"/></g>
      ${C.star(22, 30, 6, '#ffd84d')}${C.star(130, 92, 5, '#ff7ac8')}
      <g transform="translate(-4 -6)">${C.guy(70, 78, { c: '#ff5a4e', s: 1.35, mood: 'happy' })}</g>
    </svg>
    <span class="tg-text"><b>Got a question? Say hi!</b><span>Feel completely free to reach out about the program, physics, anything you like.</span><em>✈ @vyrrae on Telegram</em></span>
  </a>`;

  function home() {
    const done = chs.filter(c => store.get('best:' + c.id)).length;
    view.innerHTML = `
    <section class="hero"><div class="wrap"><div>
      <h1>A Level Physics, one topic at a time</h1>
      <p>Every chapter of your coursebook has its own page: a clear explanation, real-life examples, a cartoon, an endless quiz you can stop whenever you like, YouTube tutorials, experiments and a story from physics history.</p>
      <div class="chips"><span>${chs.length} topics</span><span>${SECTIONS.length} big sections</span><span>${done ? done + ' topics practised' : 'Unlimited practice'}</span></div>
      <button class="cta" data-go="${store.get('last') || chs[0].id}">${store.get('last') ? 'Continue: ' + esc(byId[store.get('last')]?.title || '') : 'Start with Kinematics'}</button>
    </div><div>${heroArt()}${tgCard()}</div></div></section>
    ${order.map(sid => {
      const s = secOf(sid); const list = chs.filter(c => c.sec === sid); if (!list.length) return '';
      return `<section class="sec"><div class="wrap"><h2><b style="background:${s.col}"></b>${esc(s.name)}</h2><p>${esc(s.blurb)}</p>
      <div class="grid">${list.map(card).join('')}</div></div></section>`;
    }).join('')}`;
    document.title = 'A Level Physics Lab';
  }
  function card(c) {
    const b = store.get('best:' + c.id);
    return `<a class="card" href="#ch-${c.id}"><span class="n" style="color:${secOf(c.sec).col}">${esc(c.n)}</span><h3>${esc(c.title)}</h3><span class="lvl">${c.lvl === 'AS' ? 'AS Level' : 'A Level'}</span><p>${esc(c.tag)}</p>
      <div class="best">${b ? `Quiz: ${b.right}/${b.total} right last time` : 'Not practised yet'}</div><div class="meter"><i style="width:${b ? Math.round(100 * b.right / Math.max(1, b.total)) : 0}%"></i></div></a>`;
  }

  const secsOf = c => Object.keys(BOOK).filter(k => k.split('.')[0] === c.n).sort((x, y) => +x.split('.')[1] - +y.split('.')[1]);
  const allSecs = chs.flatMap(c => secsOf(c));
  const panel = document.getElementById('secpanel');
  let lastFocus = null;
  function openSec(k) {
    const d = BOOK[k]; if (!d) return; const i = allSecs.indexOf(k), pv = allSecs[i - 1], nx = allSecs[i + 1];
    const ch = chs.find(c => secsOf(c).includes(k));
    panel.querySelector('.sp-body').innerHTML = `
      <small>${esc(ch.n)}. ${esc(ch.title)} · PDF page ${d.p}</small>
      <h2 id="sp-title">${k} ${esc(BOOKT[k] || '')}</h2>
      <ul>${d.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${d.eq ? `<div class="sp-eq">${d.eq.map(e => `<b>${esc(e)}</b>`).join('')}</div>` : ''}
      <p class="sp-note">Written in our own words from this section of the coursebook. Open page ${d.p} of your PDF for the diagrams, worked examples and questions.</p>
      <div class="sp-nav">${pv ? `<button data-sec="${pv}">← ${pv} ${esc(BOOKT[pv] || '')}</button>` : '<span></span>'}${nx ? `<button data-sec="${nx}">${nx} ${esc(BOOKT[nx] || '')} →</button>` : ''}</div>`;
    if (panel.hidden) lastFocus = document.activeElement;
    panel.hidden = false; document.body.style.overflow = 'hidden';
    panel.querySelector('.sp-card').scrollTop = 0; panel.querySelector('.sp-x').focus();
  }
  function closeSec() { panel.hidden = true; document.body.style.overflow = ''; lastFocus?.focus?.(); }
  panel.addEventListener('click', e => { if (e.target === panel || e.target.closest('.sp-x')) closeSec(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) closeSec(); });

  window.ALLSECS = allSecs;
  const sid = k => 's-' + k.toLowerCase().replace('.', '-');
  const secByHash = Object.fromEntries(allSecs.map(k => [sid(k), k]));
  const chOfSec = k => chs.find(c => secsOf(c).includes(k));
  function toon(t, col) {
    if (!t) return '';
    const [prop, mood, say, reply] = t;
    const P = {
      ball: C.ball(225, 120, 18, '#ff5a4e'), car: C.car(230, 145, '#2bb3ff'), wave: C.wave(170, 110, 140, 22, 2, '#2bb3ff', 4),
      bolt: C.bolt(230, 110, 2.2), atom: C.atom(235, 110, 1.1), planet: C.planet(235, 110, 34, '#2bb3ff'), spring: `<g transform="rotate(90 235 40)">${C.spring(235, 40, 333, 8)}</g>${C.box(215, 138, 40, 22, '#ffd84d')}`,
      magnet: C.magnet(200, 105), star: C.star(235, 105, 34), bulb: C.bulb(235, 105, true), box: C.box(195, 100, 70, 50, '#ffd84d'), battery: `<rect x="200" y="90" width="70" height="40" rx="6" fill="#3ee0a8" stroke="#1b1640" stroke-width="2.5"/><rect x="270" y="100" width="8" height="20" fill="#1b1640"/>${C.txt(235, 116, '+  −', { size: 14 })}`,
      graph: `${C.line(185, 150, 305, 150)}${C.line(185, 150, 185, 60)}${C.path('M185 145 Q245 140 300 70', { c: '#ff5a4e', w: 3 })}`, ruler: `<rect x="180" y="120" width="130" height="22" fill="#ffd84d" stroke="#1b1640" stroke-width="2"/>${Array.from({ length: 12 }, (_, i) => C.line(186 + i * 10.5, 120, 186 + i * 10.5, i % 5 ? 128 : 134, { w: 1.5 })).join('')}`,
      rocket: `<path d="M235 60 q14 20 14 55 h-28 q0 -35 14 -55z" fill="#fff" stroke="#1b1640" stroke-width="2.5"/><path d="M228 115 l7 22 l7 -22z" fill="#ffb020" stroke="#1b1640" stroke-width="2"/><circle cx="235" cy="88" r="6" fill="#2bb3ff" stroke="#1b1640" stroke-width="2"/>`,
      sun: `<circle cx="240" cy="100" r="30" fill="#ffd84d" stroke="#1b1640" stroke-width="2.5"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return C.line(240 + 38 * Math.cos(a), 100 + 38 * Math.sin(a), 240 + 50 * Math.cos(a), 100 + 50 * Math.sin(a), { c: '#ffb020', w: 3 }); }).join('')}`,
      thermo: `<rect x="228" y="50" width="16" height="90" rx="8" fill="#fff" stroke="#1b1640" stroke-width="2.5"/><circle cx="236" cy="145" r="14" fill="#ff5a4e" stroke="#1b1640" stroke-width="2.5"/><rect x="232" y="80" width="8" height="62" fill="#ff5a4e"/>`,
      gas: `<rect x="190" y="60" width="110" height="90" rx="8" fill="none" stroke="#1b1640" stroke-width="3"/>${[[210, 80], [260, 130], [280, 75], [225, 125], [250, 100]].map(q => C.ball(q[0], q[1], 7, '#ff5a4e')).join('')}`,
      lens: `<ellipse cx="240" cy="105" rx="14" ry="45" fill="#cfefff" stroke="#1b1640" stroke-width="2.5"/>${C.line(170, 85, 226, 85, { c: '#ffb020' })}${C.line(170, 125, 226, 125, { c: '#ffb020' })}${C.line(254, 85, 310, 125, { c: '#ffb020' })}${C.line(254, 125, 310, 85, { c: '#ffb020' })}`,
      coil: Array.from({ length: 6 }, (_, i) => `<ellipse cx="${205 + i * 13}" cy="105" rx="7" ry="32" fill="none" stroke="#d9822b" stroke-width="4"/>`).join(''),
      xray: `<rect x="200" y="50" width="90" height="110" rx="10" fill="#1f1a5c"/>${C.line(245, 62, 245, 148, { c: '#fff', w: 5 })}${[80, 98, 116].map(y => C.line(222, y, 268, y, { c: '#fff', w: 3 })).join('')}`,
      clock: `<circle cx="240" cy="105" r="40" fill="#fff" stroke="#1b1640" stroke-width="3"/>${C.line(240, 105, 240, 75, { w: 3 })}${C.line(240, 105, 262, 112, { w: 3 })}`,
      none: ''
    };
    return `<svg viewBox="0 0 320 180" role="img" aria-label="${esc(say)}"><rect width="320" height="180" fill="#fffbea"/>${C.ground(165)}${reply ? `<g transform="translate(262 128) scale(.6) translate(-235 -110)">${P[prop] ?? ''}</g>` : P[prop] ?? ''}${C.guy(reply ? 60 : 80, 135, { c: col, mood: mood || 'happy', s: 1.15 })}${reply ? C.guy(150, 140, { c: '#ffd84d', mood: 'think', s: 0.9 }) : ''}${C.say(8, 8, say, { n: reply ? 22 : 26 })}${reply ? C.say(150, 70, reply, { n: 16 }) : ''}</svg>`;
  }
  function lesson(k) {
    const d = BOOK[k], L = (window.LES || {})[k] || {}, c = chOfSec(k), s = secOf(c.sec), list = secsOf(c), i = allSecs.indexOf(k), pv = allSecs[i - 1], nx = allSecs[i + 1];
    const ink = c.sec === 'mech' ? '#fff' : '#1b1640', title = BOOKT[k] || '';
    const f = L.f || (d.eq || []).map(e => [e, '']);
    view.innerHTML = `
    <section class="chead lhead" style="background:${s.col};color:${ink}"><div class="wrap"><div>
      <div class="ltop"><div class="crumb"><a href="#home">All topics</a> · <a href="#ch-${c.id}">${esc(c.n)}. ${esc(c.title)}</a> · lesson ${list.indexOf(k) + 1} of ${list.length}</div><button class="rd-open-btn" id="rdbtn">📖 More on the book</button></div>
      <h1>${k} ${esc(title)}</h1>
      <p class="hook">${L.hook || esc(d.k[0])}</p>
      <div class="lprog">${list.map(x => `<a href="#${sid(x)}" class="${x === k ? 'on' : ''} ${store.get('done:' + x) ? 'done' : ''}" title="${x} ${esc(BOOKT[x] || '')}"></a>`).join('')}</div>
    </div><div class="comic"><figure>${toon(L.toon, s.col === '#ffd84d' ? '#ff5a4e' : s.col) || `<svg viewBox="0 0 320 180">${C.guy(160, 100, { c: s.col, s: 2 })}</svg>`}</figure></div></div></section>
    <article class="lesson"><div class="wrap">
      ${L.th ? `<section><h2>The theory</h2>${L.th.map(p => `<p>${p}</p>`).join('')}</section>` : ''}
      <section class="lbook"><h2>Key points from the book</h2><ul>${d.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="note">Coursebook section ${k}, PDF page ${d.p} — open it for the diagrams and the book's own questions.</p></section>
      ${f.length ? `<section><h2>Formulas</h2><div class="lf">${f.map(e => `<div><b>${esc(e[0])}</b>${e[1] ? `<span>${esc(e[1])}</span>` : ''}</div>`).join('')}</div></section>` : ''}
      ${L.ex ? `<section><h2>The maths: worked example</h2><div class="lex"><p class="q">${esc(L.ex.q)}</p><ol>${L.ex.s.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="ans"><strong>Answer:</strong> ${esc(L.ex.a)}</p></div></section>` : ''}
      ${L.mis ? `<section class="lmis"><h2>Common mistake</h2><p>${esc(L.mis)}</p></section>` : ''}
      ${L.chk ? `<section><h2>Quick check</h2><div class="lchk"><p>${esc(L.chk[0])}</p><button class="go" id="lchkb">Show answer</button><p id="lchka" hidden><strong>${esc(L.chk[1])}</strong></p></div></section>` : ''}
      <section><h2>Watch it explained</h2><div class="yt">${[YT(L.yt ? 'This lesson on YouTube' : k + ' ' + title, (L.yt || title + ' A level physics'), 'Search on YouTube'), YT('Cambridge A Level lesson', 'Physics Online ' + (L.yt || title), 'Physics Online')].map(y => `<a href="${y.url}" target="_blank" rel="noopener"><i></i><span>${esc(y.label)}<small>${esc(y.who)}</small></span></a>`).join('')}</div></section>
      <div class="ldone"><button class="go" id="ldone">${store.get('done:' + k) ? '✓ Learnt — undo' : 'Mark this lesson as learnt'}</button><a href="#ch-${c.id}">Back to ${esc(c.n)}. ${esc(c.title)} (cartoons, mystery lab, endless quiz)</a></div>
      <div class="pager">${pv ? `<a href="#${sid(pv)}"><small>← Previous lesson</small>${pv} ${esc(BOOKT[pv] || '')}</a>` : '<span></span>'}${nx ? `<a href="#${sid(nx)}" style="text-align:right"><small>Next lesson →</small>${nx} ${esc(BOOKT[nx] || '')}</a>` : ''}</div>
    </div></article>`;
    document.title = k + ' ' + title + ' · Physics Lab';
    document.getElementById('rdbtn').onclick = () => Reader.show(k);
    if (Reader.isOpen()) Reader.show(k);
    const cb = document.getElementById('lchkb'); if (cb) cb.onclick = () => { document.getElementById('lchka').hidden = false; cb.hidden = true; };
    document.getElementById('ldone').onclick = e => { const v = !store.get('done:' + k); store.set('done:' + k, v || null); e.target.textContent = v ? '✓ Learnt — undo' : 'Mark this lesson as learnt'; document.querySelector('.lprog .on')?.classList.toggle('done', v); };
    window.scrollTo(0, 0);
  }

  function chapter(c) {
    store.set('last', c.id);
    const s = secOf(c.sec); const i = chs.indexOf(c); const prev = chs[i - 1], next = chs[i + 1];
    const dark = c.sec === 'mech' ? '#fff' : '#1b1640';
    const parts = [['learn', 'Overview'], ['life', 'Real life'], ['comic', 'Cartoon'], ['lab', 'Mystery lab'], ['quiz', 'Endless quiz'], ['yt', 'YouTube'], ['exp', 'Experiments & story']];
    view.innerHTML = `
    <section class="chead" style="background:${s.col};color:${dark}"><div class="wrap"><div>
      <div class="crumb"><a href="#home">All topics</a> · ${esc(s.name)} · ${c.lvl === 'AS' ? 'AS Level' : 'A Level'}</div>
      <h1>${esc(c.n)}. ${esc(c.title)}</h1><p>${esc(c.tag)}</p>
      <div class="booklist">${secsOf(c).map(k => `<a href="#${sid(k)}">${store.get('done:' + k) ? '✓ ' : ''}${k} ${esc(BOOKT[k] || '')}</a>`).join('')}</div>
    </div><div class="comic"><figure style="border-color:${dark === '#fff' ? '#1b1640' : '#1b1640'}"><svg viewBox="0 0 320 200">${c.comic[0].s}</svg></figure></div></div></section>
    <div class="tabs"><div class="wrap">${parts.map(p => `<button data-jump="${p[0]}">${p[1]}</button>`).join('')}</div></div>

    <section class="part" id="p-learn"><div class="wrap"><h2>Chapter overview</h2><p class="lede">The big ideas of this chapter in plain words.</p>
      <div class="learn">${c.learn.map(l => `<div><h3>${esc(l[0])}</h3><p>${l[1]}</p></div>`).join('')}</div>
      ${c.eq.length ? `<div class="eqs">${c.eq.map(e => `<div class="eq"><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div>` : ''}
      ${c.tip ? `<div class="tip"><strong>Exam tip:</strong> ${c.tip}</div>` : ''}
    </div></section>

    <section class="part" id="p-life"><div class="wrap"><h2>Where you meet it in real life</h2>
      <div class="life">${c.life.map(l => `<div><h3>${esc(l[0])}</h3><p>${l[1]}</p></div>`).join('')}</div></div></section>

    <section class="part" id="p-comic"><div class="wrap"><h2>The cartoon version</h2><p class="lede">Quarky the blob explains it badly-but-correctly.</p>
      <div class="comic">${c.comic.map(p => `<figure><svg viewBox="0 0 320 200" role="img" aria-label="${esc(p.cap)}">${p.s}</svg><figcaption>${esc(p.cap)}</figcaption></figure>`).join('')}</div></div></section>

    ${LAB[c.id] ? `<section class="part" id="p-lab"><div class="wrap"><h2>Mystery lab</h2><p class="lede">A puzzle, your hypothesis, an experiment you control — then the physics behind it.</p><div class="lab" id="lab"></div></div></section>` : ''}

    <section class="part" id="p-quiz"><div class="wrap"><h2>Endless quiz</h2><p class="lede">New questions forever — numbers change every time. Press Stop whenever you've had enough.</p>
      <div class="quiz" id="quiz"></div></div></section>

    <section class="part" id="p-yt"><div class="wrap"><h2>YouTube tutorials</h2><p class="lede">Hand-picked searches for exactly this topic, including channels made for Cambridge A Level.</p>
      <div class="yt">${c.yt.map(y => `<a href="${y.url}" target="_blank" rel="noopener"><i></i><span>${esc(y.label)}<small>${esc(y.who)}</small></span></a>`).join('')}</div>
      <p class="note">Each link opens a YouTube search, so you always see the newest videos on the topic.</p></div></section>

    <section class="part" id="p-exp"><div class="wrap"><h2>Experiments to try</h2>
      <div class="exps">${c.exp.map(e => `<div><h3>${esc(e[0])}</h3><p>${e[1]}</p><p class="try"><strong>Watch it:</strong> <a href="${YT('', e[2]).url}" target="_blank" rel="noopener">${esc(e[2])} ↗</a></p></div>`).join('')}</div>
      <div class="story"><svg width="70" height="70" viewBox="-35 -35 70 70" aria-hidden="true">${C.guy(0, -4, { c: s.col, mood: 'think', s: 1.2 })}</svg><div><h3>${esc(c.story[0])}</h3><p>${c.story[1]}</p></div></div>
      <div class="pager">${prev ? `<a href="#ch-${prev.id}"><small>← Previous</small>${esc(prev.n)}. ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#ch-${next.id}" style="text-align:right"><small>Next →</small>${esc(next.n)}. ${esc(next.title)}</a>` : ''}</div>
    </div></section>`;
    document.title = c.title + ' · Physics Lab';
    quiz(c);
    if (LAB[c.id]) lab(c, LAB[c.id]);
    window.scrollTo(0, 0);
  }

  /* ---------- mystery lab ---------- */
  function lab(c, L) {
    const el = document.getElementById('lab'); const col = secOf(c.sec).col;
    const v = {}; L.ins.forEach(i => v[i[0]] = i[5]);
    let choice = -1; const runs = [];
    const fmt = (i, x) => (+x).toFixed(Math.max(0, (String(i[4]).split('.')[1] || '').length)) + (i[6] ? ' ' + i[6] : '');
    el.innerHTML = `
      <div class="lq"><svg viewBox="-40 -40 80 80" aria-hidden="true">${C.guy(0, 0, { c: col, mood: 'think', s: 1.4 })}</svg><div><small>The mystery</small><h3>${esc(L.q)}</h3></div></div>
      <div class="lstep"><b>1</b><div><h4>What's your hypothesis?</h4><div class="hyps">${L.hyp.map((h, i) => `<button data-h="${i}">${esc(h[0])}</button>`).join('')}</div></div></div>
      <div class="lstep"><b>2</b><div><h4>Run the experiment</h4><p class="hint">Move the sliders and watch what happens. Press <strong>Record</strong> to save results to your table.</p>
        <div class="lrig"><div class="lview"><svg viewBox="0 0 320 200" id="lsvg" role="img" aria-label="Simulation"></svg></div>
        <div class="lctl">${L.ins.map(i => `<label>${esc(i[1])}<span><input type="range" id="li-${i[0]}" min="${i[2]}" max="${i[3]}" step="${i[4]}" value="${i[5]}"><output id="lo-${i[0]}"></output></span></label>`).join('')}
        <div class="lread" id="lread"></div><button class="rec" id="lrec">Record this run</button></div></div>
        <div class="scroll"><table class="ltab" id="ltab" hidden><thead><tr>${L.ins.map(i => `<th>${esc(i[1])}</th>`).join('')}<th id="lres-h"></th></tr></thead><tbody></tbody></table></div>
      </div></div>
      <div class="lstep"><b>3</b><div><h4>Reveal the physics</h4><button class="go" id="lrev" disabled>Pick a hypothesis first</button><div id="lwhy" hidden></div></div></div>`;
    const draw = () => {
      L.ins.forEach(i => { el.querySelector('#lo-' + i[0]).textContent = fmt(i, v[i[0]]); });
      el.querySelector('#lsvg').innerHTML = L.draw(v);
      el.querySelector('#lread').innerHTML = L.calc(v).map((r, k) => `<div${k ? '' : ' class="main"'}><span>${esc(r[0])}</span><strong>${esc(r[1])}</strong></div>`).join('');
    };
    L.ins.forEach(i => el.querySelector('#li-' + i[0]).addEventListener('input', e => { v[i[0]] = +e.target.value; draw(); }));
    el.querySelector('#lrec').onclick = () => {
      const r = L.calc(v)[0]; runs.unshift(L.ins.map(i => fmt(i, v[i[0]])).concat(r[1])); if (runs.length > 8) runs.pop();
      const t = el.querySelector('#ltab'); t.hidden = false; el.querySelector('#lres-h').textContent = r[0];
      t.tBodies[0].innerHTML = runs.map(row => `<tr>${row.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('');
    };
    el.querySelectorAll('.hyps button').forEach(b => b.onclick = () => {
      choice = +b.dataset.h; el.querySelectorAll('.hyps button').forEach(x => x.classList.toggle('on', x === b));
      const r = el.querySelector('#lrev'); r.disabled = false; r.textContent = 'Reveal the physics';
    });
    el.querySelector('#lrev').onclick = () => {
      const ok = L.hyp[choice][1]; const w = el.querySelector('#lwhy'); w.hidden = false;
      w.innerHTML = `<p class="verdict ${ok ? 'yes' : 'no'}">${ok ? 'Your hypothesis was right!' : 'Not this time — the right idea: “' + esc(L.hyp.find(h => h[1])[0]) + '”'}</p><p>${L.why}</p>
        <h4>Same physics, different form</h4><div class="same">${L.same.map(s => `<div><strong>${esc(s[0])}</strong><p>${esc(s[1])}</p></div>`).join('')}</div>`;
      el.querySelectorAll('.hyps button').forEach((x, i) => { if (L.hyp[i][1]) x.classList.add('right'); });
    };
    draw();
  }

  /* ---------- endless quiz ---------- */
  function quiz(c) {
    const el = document.getElementById('quiz');
    let st = { n: 0, right: 0, streak: 0, bestStreak: 0, lastM: -1, missed: [] };
    function nextQ() {
      const useGen = c.gen.length && (!c.mcq.length || Math.random() < 0.55);
      let item;
      if (useGen) item = pick(c.gen)();
      else { let k; do { k = Math.floor(Math.random() * c.mcq.length); } while (c.mcq.length > 1 && k === st.lastM); st.lastM = k; item = c.mcq[k]; }
      return item;
    }
    function start() {
      el.innerHTML = `<p class="qtext">Ready? Questions keep coming until you press <strong>Stop</strong>. Calculator questions use g = 9.81 m s⁻² and data from the book's formula sheet.</p><div class="qbtns"><button class="go" id="qgo">Start quiz</button></div>`;
      el.querySelector('#qgo').onclick = ask;
    }
    function ask() {
      const it = nextQ(); const opts = shuffle([it.right].concat(it.wrong.slice(0, 3)));
      el.innerHTML = `<div class="qstats"><div><b>${st.n + 1}</b>question</div><div><b>${st.right}</b>right</div><div><b>${st.streak}</b>streak</div><div><b>${st.n ? Math.round(100 * st.right / st.n) : 0}%</b>accuracy</div></div>
        <div class="qtext">${it.q}</div><div class="opts">${opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div>
        <div class="why" id="why"></div><div class="qbtns"><button class="go" id="qnext" hidden>Next question →</button><button id="qstop">Stop</button></div>`;
      el.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
        const ok = opts[b.dataset.i] === it.right; st.n++;
        if (ok) { st.right++; st.streak++; st.bestStreak = Math.max(st.bestStreak, st.streak); } else { st.streak = 0; st.missed.push(it.q); }
        el.querySelectorAll('.opts button').forEach(x => { x.disabled = true; if (opts[x.dataset.i] === it.right) x.classList.add('ok'); });
        if (!ok) b.classList.add('no');
        const w = el.querySelector('#why'); w.style.display = 'block'; w.innerHTML = `<strong>${ok ? pick(['Nice!', 'Correct!', 'Yes!', 'Spot on!']) : 'Not quite.'}</strong> ${it.why}`;
        const nb = el.querySelector('#qnext'); nb.hidden = false; nb.focus();
      });
      el.querySelector('#qnext').onclick = ask;
      el.querySelector('#qstop').onclick = stop;
    }
    function stop() {
      if (st.n) store.set('best:' + c.id, { right: st.right, total: st.n });
      const pct = st.n ? Math.round(100 * st.right / st.n) : 0;
      const msg = !st.n ? 'You stopped before answering — come back any time.' : pct >= 85 ? 'Excellent — you really get this topic.' : pct >= 60 ? 'Good work. Re-read the explanation cards for the ones you missed.' : 'Keep going — read the Explanation section again, then try another round.';
      el.innerHTML = `<div class="sum"><div class="big">${st.right}/${st.n}</div><p>${pct}% correct · best streak ${st.bestStreak}</p><p>${msg}</p></div><div class="qbtns"><button class="go" id="qagain">New round</button><button data-jump="learn">Back to explanation</button></div>`;
      el.querySelector('#qagain').onclick = () => { st = { n: 0, right: 0, streak: 0, bestStreak: 0, lastM: -1, missed: [] }; ask(); };
    }
    start();
  }

  /* ---------- routing & global events ---------- */
  document.addEventListener('click', e => { const b = e.target.closest('[data-book]'); if (b) { e.preventDefault(); Reader.show(b.dataset.book); } });
  function route() {
    if (!/^#s-/.test(location.hash) && window.Reader) Reader.hide();
    if (!panel.hidden) closeSec();
    const h = location.hash.slice(1);
    if (h.startsWith('s-') && secByHash[h]) lesson(secByHash[h]);
    else if (h.startsWith('ch-') && byId[h.slice(3)]) chapter(byId[h.slice(3)]);
    else home();
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { const v = g.dataset.go; location.hash = v === 'home' ? 'home' : v === 'random' ? 'ch-' + pick(chs).id : 'ch-' + v; }
    const sc = e.target.closest('[data-sec]'); if (sc) { location.hash = sid(sc.dataset.sec); return; }
    const j = e.target.closest('[data-jump]'); if (j) document.getElementById('p-' + j.dataset.jump)?.scrollIntoView({ behavior: 'smooth' });
  });
  const sIn = document.getElementById('search'), sOut = document.getElementById('results');
  sIn.addEventListener('input', () => {
    const q = sIn.value.trim().toLowerCase(); if (!q) { sOut.style.display = 'none'; return; }
    const hits = chs.filter(c => (c.title + ' ' + c.tag + ' ' + secsOf(c).map(k => BOOKT[k]).join(' ')).toLowerCase().includes(q)).slice(0, 10);
    const lhits = allSecs.filter(k => (k + ' ' + (BOOKT[k] || '')).toLowerCase().includes(q)).slice(0, 12);
    sOut.innerHTML = (hits.length || lhits.length) ? hits.map(c => `<a href="#ch-${c.id}">${esc(c.n)}. ${esc(c.title)}</a>`).join('') + lhits.map(k => `<a href="#${sid(k)}"><small>Lesson</small> ${k} ${esc(BOOKT[k] || '')}</a>`).join('') : '<a>Nothing found</a>';
    sOut.style.display = 'block';
  });
  sOut.addEventListener('click', () => { sOut.style.display = 'none'; sIn.value = ''; });
  addEventListener('hashchange', route);
  route();
}
