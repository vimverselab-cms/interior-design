/* studio.js: fee calculation, consultation times and the before/after slider. Shared by every page. */
'use strict';
window.Studio = (function () {
  const { $, $$, esc, iso, fromIso, addDays } = UI, C = CONFIG.consult;
  const project = (id) => PROJECTS.find((p) => p.id === id);
  const sqm = (sqft) => Math.round(sqft * .092903);
  const size = (sqft) => sqft.toLocaleString('en-IN') + ' sq ft';
  /* Design fee = price per sq ft × area, never less than the package's smallest area. */
  function fee(id, area) {
    const p = CONFIG.packagePrices[id], a = Number(area); if (!p || !Number.isFinite(a) || a <= 0) return null;
    const billed = Math.max(a, p.minArea); return { rate: p.perSqft, billed: billed, minimum: billed > a, total: Math.round(p.perSqft * billed) };
  }
  /* Current time in Dhaka, whatever the visitor's own clock zone is. */
  const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  const lastDay = (t) => iso(addDays(t, C.maxDaysAhead));
  function slots(date, at) {
    const t = at || now(), d = fromIso(date); if (!d || date < iso(t) || date > lastDay(t) || C.closedDates.includes(date)) return [];
    return (C.slots[d.getDay()] || []).map((s) => { const p = s.split(':'), start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +p[0], +p[1]); return { time: s, ok: start - t >= C.noticeHours * 36e5 }; });
  }
  function nextOpen(from, at) {
    const t = at || now(); let d = fromIso(from) || t; if (iso(d) < iso(t)) d = t;
    for (let i = 0; i <= C.maxDaysAhead; i++) { const k = iso(addDays(d, i)); if (slots(k, t).some((s) => s.ok)) return k; }
    return null;
  }
  /* ---------- before/after ---------- */
  const compare = (p, w, h) => '<figure class="compare" data-compare>' + UI.img(p.cover, 'After: ' + p.alt, w, h) + '<div class="cmp-before">' + UI.img(p.before, 'Before: sample photo of the space before work', w, h) + '</div><span class="cmp-l">Before</span><span class="cmp-r">After</span><input type="range" min="0" max="100" value="50" aria-label="Compare before and after, ' + esc(p.title) + '"><span class="cmp-bar" aria-hidden="true"><b>' + UI.icon('chevrons-left-right') + '</b></span></figure>';
  function wire(root) {
    $$('[data-compare]', root).forEach((el) => {
      if (el.dataset.ready) return; el.dataset.ready = '1'; const range = $('input', el); let drag = false;
      const set = (v) => { const x = UI.clamp(v, 0, 100); range.value = x; el.style.setProperty('--x', x + '%'); range.setAttribute('aria-valuetext', Math.round(x) + '% before, ' + Math.round(100 - x) + '% after'); };
      const at = (e) => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
      range.addEventListener('input', () => set(range.value));
      el.addEventListener('pointerdown', (e) => { if (e.button) return; drag = true; el.setPointerCapture(e.pointerId); at(e); });
      el.addEventListener('pointermove', (e) => { if (drag) at(e); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => el.addEventListener(n, () => { drag = false; }));
      el.addEventListener('dragstart', (e) => e.preventDefault());
      set(50);
    });
  }
  /* Slow vertical drift on large cover photos. */
  function parallax() {
    const img = $('[data-parallax]'); if (!img || UI.reduced()) return; let busy = false;
    const move = () => { busy = false; const y = Math.min(scrollY, innerHeight * 1.2); img.style.transform = 'translate3d(0,' + (y * .14).toFixed(1) + 'px,0)'; };
    addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(move); } }, { passive: true }); move();
  }
  return { project, sqm, size, fee, now, lastDay, slots, nextOpen, compare, wire, parallax };
})();
