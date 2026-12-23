/* app.js: landing page. Project filters and masonry, before/after picker, services, package table, reviews. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI, FIRST = 6;
  Studio.parallax();
  /* ---------- projects ---------- */
  let room = '', all = false; const wall = $('#wall'), chips = $('#rooms');
  const list = () => PROJECTS.filter((p) => !room || p.room === room);
  chips.innerHTML = [''].concat(ROOMS).map((r) => '<button type="button" class="room" data-room="' + r + '" aria-pressed="' + (r === room) + '">' + (r || 'All') + ' <sup>' + PROJECTS.filter((p) => !r || p.room === r).length + '</sup></button>').join('');
  const card = (p) => '<article class="work"><div class="work-pic" style="aspect-ratio:1/' + p.ratio + '">' + UI.img(p.cover, p.alt, 640, Math.round(640 * p.ratio)) + '<p>' + esc(p.line) + '</p></div><h3><a href="/project?id=' + p.id + '">' + esc(p.title) + '</a></h3><p class="meta"><span>' + esc(p.room) + '</span><span>' + esc(p.location) + '</span><span>' + Studio.size(p.area) + ' (' + Studio.sqm(p.area) + ' m²)</span></p></article>';
  const cols = () => innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1; let shown = 0;
  /* Each card goes to the shortest column. Heights come from "ratio", so nothing jumps when photos load. */
  function draw() {
    const n = shown = cols(), found = list(), use = all ? found : found.slice(0, FIRST), h = Array(n).fill(0), out = Array.from({ length: n }, () => []);
    if (n === 3) h[1] = .22;
    use.forEach((p) => { const i = h.indexOf(Math.min(...h)); out[i].push(card(p)); h[i] += p.ratio + .3; });
    wall.innerHTML = found.length ? out.map((c) => '<div>' + c.join('') + '</div>').join('') : '<div class="empty" style="grid-column:1/-1">' + icon('image-off') + '<h3>No projects here yet</h3><p>We have not published a project of this kind. Ask us on WhatsApp, or look at all rooms.</p><button type="button" class="btn btn-primary" data-room="">See all projects</button></div>';
    $('#work-count').textContent = use.length === found.length ? found.length + (found.length === 1 ? ' project' : ' projects') : use.length + ' of ' + found.length + ' projects';
    $('#more').hidden = use.length === found.length; UI.icons();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-room]'); if (!b) return; room = b.dataset.room; all = false;
    $$('.room', chips).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.room === room))); draw(); if (!chips.contains(b)) $('.room', chips).focus();
  });
  $('#more').addEventListener('click', () => { const seen = new Set($$('.work a', wall).map((a) => a.href)); all = true; draw(); const next = $$('.work a', wall).find((a) => !seen.has(a.href)); if (next) next.focus({ preventScroll: true }); });
  addEventListener('resize', () => { if (cols() !== shown) draw(); }); draw();

  /* ---------- before/after ---------- */
  const pairs = PROJECTS.filter((p) => p.featured), stage = $('#ba-stage'), pick = $('#ba-pick');
  function show(id) {
    const p = Studio.project(id); stage.innerHTML = Studio.compare(p, 1200, 760); Studio.wire(stage);
    $('#ba-text').innerHTML = '<h3>' + esc(p.title) + '</h3><p>' + esc(p.brief) + '</p><a class="more-link" href="/project?id=' + p.id + '">Read how we did it</a>';
    $$('button', pick).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pair === id))); UI.icons();
  }
  pick.innerHTML = pairs.map((p) => '<button type="button" class="ba-tab" data-pair="' + p.id + '">' + esc(p.room) + '<span>' + esc(p.location.split(',')[0]) + '</span></button>').join('');
  pick.addEventListener('click', (e) => { const b = e.target.closest('[data-pair]'); if (b) show(b.dataset.pair); }); if (pairs.length) show(pairs[0].id);

  /* ---------- services ---------- */
  const lowest = Math.min(...PACKAGES.map((p) => CONFIG.packagePrices[p.id].perSqft));
  $('#service-list').innerHTML = SERVICES.map((s) => '<li>' + icon(s.icon) + '<div><h3>' + esc(s.name) + '</h3><p>' + esc(s.promise) + '</p><ul>' + s.includes.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div><p class="from">from <strong>' + (s.usesPackage ? money(lowest) + '</strong> per sq ft' : money(s.priceFrom) + '</strong>') + '</p><a class="btn btn-ghost btn-sm" href="/consult?scope=' + s.id + '" aria-label="Book a consultation about ' + esc(s.name) + '">Book</a></li>').join('');

  /* ---------- packages ---------- */
  const E = CONFIG.estimate, box = $('#pk-area'), range = $('#pk-range'), table = $('#pk-table'); box.value = E.defaultArea; range.value = E.defaultArea;
  const cell = (v) => v === true ? '<span class="yes">' + icon('check') + '<span class="sr">Included</span></span>' : v === false ? '<span class="no-mark" aria-hidden="true">–</span><span class="sr">Not included</span>' : esc(v);
  table.innerHTML = '<caption class="sr">Design packages compared</caption><thead><tr><td></td>' + PACKAGES.map((p, i) => '<th scope="col" class="c' + i + (p.popular ? ' mid' : '') + '">' + '<span class="pop">' + (p.popular ? 'Most chosen' : '') + '</span>' + '<span class="pk-name">' + esc(p.name) + '</span><span class="pk-note">' + esc(p.note) + '</span><span class="pk-total" data-total="' + p.id + '"></span><span class="pk-how" data-how="' + p.id + '"></span></th>').join('') + '</tr></thead><tbody>' +
    PACKAGE_ROWS.map((r) => '<tr><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1).map((v, i) => '<td class="c' + i + (PACKAGES[i].popular ? ' mid' : '') + '">' + cell(v) + '</td>').join('') + '</tr>').join('') + '</tbody><tfoot><tr><td></td>' + PACKAGES.map((p, i) => '<td class="c' + i + (p.popular ? ' mid' : '') + '"><a class="btn ' + (p.popular ? 'btn-clay' : 'btn-ghost') + ' btn-block btn-sm" data-choose="' + p.id + '" href="/consult">Choose ' + esc(p.name) + '</a></td>').join('') + '</tr></tfoot>';
  function price() {
    const raw = box.value.trim(), n = Number(raw), bad = raw === '' || !Number.isFinite(n) || n < E.minArea || n > E.maxArea; $('#pk-error').hidden = !bad; if (bad) box.setAttribute('aria-invalid', 'true'); else box.removeAttribute('aria-invalid');
    PACKAGES.forEach((p) => {
      const f = bad ? null : Studio.fee(p.id, n), c = CONFIG.packagePrices[p.id];
      $('[data-total="' + p.id + '"]').textContent = f ? money(f.total) : money(c.perSqft) + ' per sq ft';
      $('[data-how="' + p.id + '"]').textContent = f ? money(f.rate) + ' × ' + Studio.size(f.billed) + (f.minimum ? ', our smallest billed area' : '') : 'Smallest billed area ' + Studio.size(c.minArea);
      $('[data-choose="' + p.id + '"]').href = '/consult?scope=full&package=' + p.id + (bad ? '' : '&area=' + Math.round(n));
    });
  }
  $('#pk-error').textContent = 'Enter an area between ' + E.minArea + ' and ' + E.maxArea.toLocaleString('en-IN') + ' sq ft.';
  box.addEventListener('input', () => { range.value = box.value; price(); }); range.addEventListener('input', () => { box.value = range.value; price(); }); price();
  const tabs = $('#pk-tabs'), only = (i) => { table.dataset.show = i; $$('button', tabs).forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); };
  tabs.innerHTML = PACKAGES.map((p, i) => '<button type="button" class="chip" data-col="' + i + '">' + esc(p.name) + '</button>').join('');
  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-col]'); if (b) only(+b.dataset.col); }); only(Math.max(0, PACKAGES.findIndex((p) => p.popular)));

  /* ---------- reviews ---------- */
  const track = $('#voices'), step = (d) => track.scrollBy({ left: d * $('blockquote', track).offsetWidth, behavior: UI.reduced() ? 'auto' : 'smooth' });
  const ends = () => { $('#v-prev').disabled = track.scrollLeft < 8; $('#v-next').disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
  $('#v-prev').addEventListener('click', () => step(-1)); $('#v-next').addEventListener('click', () => step(1)); track.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
  UI.icons();
})();
