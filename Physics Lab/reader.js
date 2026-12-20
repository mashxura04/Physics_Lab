/* reader.js — opens the coursebook (book.pdf, kept next to index.html) beside the lesson, at the section's pages. */
window.Reader = (() => {
  const el = document.getElementById('reader');
  const local = location.protocol === 'file:';
  let cur = { key: null, from: 1, to: 1, page: 1 };

  function shell() {
    el.innerHTML = `<div class="rd-head"><div><small id="rd-sub">Coursebook</small><b id="rd-title">Book</b></div>
      <div class="rd-tools"><button id="rd-x" aria-label="Close the book">×</button></div></div>
      <div class="rd-body" id="rd-body"></div>
      <div class="rd-foot"><button id="rd-prev">← Page</button><span id="rd-pg"></span><button id="rd-next">Page →</button></div>`;
    el.querySelector('#rd-x').onclick = hide;
    el.querySelector('#rd-prev').onclick = () => go(-1);
    el.querySelector('#rd-next').onclick = () => go(1);
  }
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
    hasBook().then(ok => {
      if (!ok) {
        body.innerHTML = `<div class="rd-add"><h3>book.pdf is missing</h3><p>Put <b>book.pdf</b> in the same folder as <b>index.html</b>, and the book opens right here, on page ${cur.page}.</p></div>`;
        return;
      }
      // a fresh frame each time, so the browser's PDF viewer jumps to the page
      body.innerHTML = `<iframe class="rd-pdf" title="Coursebook page ${cur.page}" src="book.pdf#page=${cur.page}&navpanes=0&view=FitH"></iframe>`;
    });
  }
  let bookCheck = null;
  function hasBook() {
    if (local) return Promise.resolve(true);
    if (!bookCheck) bookCheck = fetch('book.pdf', { method: 'HEAD' }).then(r => r.ok && !/text\/html/.test(r.headers.get('content-type') || '')).catch(() => false);
    return bookCheck;
  }
  addEventListener('keydown', e => { if (el.hidden || /input|textarea/i.test(document.activeElement?.tagName || '')) return; if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  return { show, hide, isOpen: () => !el.hidden };
})();
