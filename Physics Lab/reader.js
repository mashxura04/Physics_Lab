/* reader.js — opens the coursebook (book.pdf, kept next to index.html) beside the lesson, at the section's pages. */
window.Reader = (() => {
  const el = document.getElementById('reader');
  const local = location.protocol === 'file:';
  // phones and tablets often can't show a PDF inside a page, so there we draw the page ourselves with pdf.js
  const PDFJS = window.PDFJS_BASE || 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  // on any website, draw just the page needed: much faster than handing a whole PDF to the browser's viewer
  const useCanvas = !local;
  let libP = null; const docs = {}; let zoom = 1, task = null;
  const script = src => new Promise((res, rej) => { const t = document.createElement('script'); t.src = src; t.onload = res; t.onerror = rej; document.head.appendChild(t); });
  const lib = () => libP || (libP = script(PDFJS + 'pdf.min.js').then(() => script(PDFJS + 'pdf.worker.min.js')).then(() => { pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; return pdfjsLib; }));
  const getDoc = url => docs[url] || (docs[url] = lib().then(L => L.getDocument({ url, disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144 }).promise).catch(e => { delete docs[url]; throw e; }));
  let cur = { key: null, from: 1, to: 1, page: 1 };
  // the book is split into one small PDF per chapter (book/ch-<id>.pdf) so each opens fast
  const CH = {"1":[13,37],"2":[38,81],"3":[82,110],"4":[111,136],"5":[137,163],"6":[164,191],"7":[192,218],"8":[219,245],"9":[246,267],"10":[268,287],"11":[288,306],"12":[307,337],"13":[338,365],"14":[366,385],"15":[386,415],"P1":[416,450],"16":[451,473],"17":[474,498],"18":[499,539],"19":[540,567],"20":[568,591],"21":[592,610],"22":[611,634],"23":[635,661],"24":[662,689],"25":[690,711],"26":[712,737],"27":[738,759],"28":[760,797],"29":[798,825],"30":[826,858],"31":[859,877],"P2":[878,907]};
  const partFor = pg => { for (const c in CH) if (pg >= CH[c][0] && pg <= CH[c][1]) return { c, s: CH[c][0] }; return null; };

  function shell() {
    el.innerHTML = `<div class="rd-head"><div><small id="rd-sub">Coursebook</small><b id="rd-title">Book</b></div>
      <div class="rd-tools">${useCanvas ? '<button id="rd-zo" aria-label="Zoom out">−</button><button id="rd-zi" aria-label="Zoom in">+</button>' : ''}<button id="rd-wide" aria-label="Make the book wider" title="Wider book">⇤</button><button id="rd-half" aria-label="Split the screen in half" title="Half and half">◫</button><button id="rd-x" aria-label="Close the book">×</button></div></div>
      <div class="rd-grip" id="rd-grip" role="separator" aria-orientation="vertical" aria-label="Drag to resize the book" tabindex="0"></div>
      <div class="rd-body" id="rd-body"></div>
      <div class="rd-foot"><button id="rd-prev">← Page</button><span id="rd-pg"></span><button id="rd-next">Page →</button></div>`;
    el.querySelector('#rd-x').onclick = hide;
    if (useCanvas) { el.querySelector('#rd-zi').onclick = () => { zoom = Math.min(3, zoom + 0.25); render(); }; el.querySelector('#rd-zo').onclick = () => { zoom = Math.max(0.75, zoom - 0.25); render(); }; }
    el.querySelector('#rd-wide').onclick = () => setW(innerWidth * 0.75);
    el.querySelector('#rd-half').onclick = () => setW(innerWidth * 0.5);
    const grip = el.querySelector('#rd-grip');
    grip.addEventListener('pointerdown', e => {
      e.preventDefault(); grip.setPointerCapture(e.pointerId); document.body.classList.add('rd-drag');
      const move = ev => setW(innerWidth - ev.clientX, true);
      const up = () => { grip.removeEventListener('pointermove', move); document.body.classList.remove('rd-drag'); save(); };
      grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', up, { once: true }); grip.addEventListener('pointercancel', up, { once: true });
    });
    grip.addEventListener('dblclick', () => setW(innerWidth * 0.5));
    grip.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') setW(curW() + 40); if (e.key === 'ArrowRight') setW(curW() - 40); });
    el.querySelector('#rd-prev').onclick = () => go(-1);
    el.querySelector('#rd-next').onclick = () => go(1);
  }
  // resizable split: the book's width is kept as a share of the window, remembered in this browser
  let share = 0.46; try { const v = parseFloat(localStorage.getItem('pl:rdw')); if (v > 0.15 && v < 0.9) share = v; } catch (e) { }
  const curW = () => share * innerWidth;
  function setW(px, dragging) {
    share = Math.min(innerWidth - 320, Math.max(320, px)) / innerWidth;
    document.documentElement.style.setProperty('--rdw', (share * 100).toFixed(2) + 'vw');
    if (!dragging) save();
  }
  function save() { try { localStorage.setItem('pl:rdw', share); } catch (e) { } }
  document.documentElement.style.setProperty('--rdw', (share * 100).toFixed(2) + 'vw');
  function rangeFor(k) {
    const keys = window.ALLSECS || Object.keys(BOOK); const i = keys.indexOf(k);
    const from = BOOK[k].p;
    const to = keys[i + 1] ? Math.max(from, BOOK[keys[i + 1]].p) : from + 6;
    return { from, to };
  }
  function show(k) {
    if (!el.firstChild) shell();
    const r = rangeFor(k); cur = { key: k, from: r.from, to: r.to, page: r.from };
    el.querySelector('#rd-title').textContent = k + ' ' + (BOOKT[k] || '');
    el.querySelector('#rd-sub').textContent = `Coursebook · pages ${r.from}–${r.to}`;
    el.hidden = false; document.body.classList.add('rd-open');
    render();
  }
  function hide() { el.hidden = true; document.body.classList.remove('rd-open'); }
  function go(step) { cur.page = Math.min(907, Math.max(1, cur.page + step)); render(); }
  function render() {
    const body = el.querySelector('#rd-body');
    const inSec = cur.page >= cur.from && cur.page <= cur.to;
    el.querySelector('#rd-pg').textContent = `Page ${cur.page}` + (inSec ? ` · ${cur.page - cur.from + 1} of ${cur.to - cur.from + 1} in this section` : '');
    const part = partFor(cur.page);
    hasFile(part ? `book/ch-${part.c.toLowerCase()}.pdf` : '').then(okPart => {
      if (okPart) return frame(`book/ch-${part.c.toLowerCase()}.pdf#page=${cur.page - part.s + 1}`);
      return hasFile('book.pdf').then(okBook => okBook ? frame(`book.pdf#page=${cur.page}`) : missing());
    });
    function frame(src) {
      if (useCanvas) return draw(src.split('#')[0], +src.match(/page=(\d+)/)[1]);
      // a fresh frame each time, so the browser's PDF viewer jumps to the page (the small chapter file comes from cache)
      body.innerHTML = `<iframe class="rd-pdf" title="Coursebook page ${cur.page}" src="${src}&navpanes=0&view=FitH"></iframe>`;
    }
    async function draw(url, n) {
      if (!body.querySelector('.rd-canvas')) body.innerHTML = '<p class="rd-msg">Opening the book…</p>';
      try {
        const doc = await getDoc(url), page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 }), w = Math.max(240, body.clientWidth - 20) * zoom, dpr = Math.min(2.5, devicePixelRatio || 1);
        const vp = page.getViewport({ scale: (w / base.width) * dpr });
        const cv = document.createElement('canvas'); cv.className = 'rd-canvas'; cv.width = vp.width; cv.height = vp.height; cv.style.width = vp.width / dpr + 'px';
        cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Coursebook page ' + cur.page);
        if (task) try { task.cancel(); } catch (e) { }
        task = page.render({ canvasContext: cv.getContext('2d'), viewport: vp }); await task.promise;
        body.replaceChildren(cv); body.scrollTop = 0;
      } catch (e) { if (e && e.name === 'RenderingCancelledException') return; body.innerHTML = '<p class="rd-msg">The book page could not be shown. Check your internet connection and try again.</p>'; }
    }
    function missing() {
      body.innerHTML = `<div class="rd-add"><h3>The book files are missing</h3><p>Put the <b>book</b> folder in the same folder as <b>index.html</b>, and the book opens right here, on page ${cur.page}.</p></div>`;
    }
  }
  const checks = {};
  function hasFile(path) {
    if (!path) return Promise.resolve(false);
    if (local) return Promise.resolve(path.startsWith('book/'));
    if (!checks[path]) checks[path] = fetch(path, { method: 'HEAD' }).then(r => r.ok && !/text\/html/.test(r.headers.get('content-type') || '')).catch(() => false);
    return checks[path];
  }
  let rsz; addEventListener('resize', () => { clearTimeout(rsz); rsz = setTimeout(() => { if (useCanvas && !el.hidden) render(); }, 250); });
  addEventListener('keydown', e => { if (el.hidden || /input|textarea/i.test(document.activeElement?.tagName || '')) return; if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  function warm(k) {
    if (!useCanvas || !BOOK[k]) return;
    const part = partFor(BOOK[k].p); if (!part) return;
    const url = `book/ch-${part.c.toLowerCase()}.pdf`;
    hasFile(url).then(ok => getDoc(ok ? url : 'book.pdf')).catch(() => { });
  }
  const prep = () => { if (useCanvas) (window.requestIdleCallback || setTimeout)(() => lib().catch(() => { libP = null; }), { timeout: 2000 }); };
  return { show, hide, warm, prep, isOpen: () => !el.hidden };
})();
