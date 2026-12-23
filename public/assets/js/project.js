/* project.js: one case study, read from ?id=, with a photo viewer. */
'use strict';
(function () {
  const { $, $$, esc, icon } = UI, view = $('#project'), p = Studio.project(UI.param('id'));
  if (!p) {
    document.title = 'Project not found';
    view.innerHTML = '<div class="container" style="padding-block:72px 120px"><div class="empty">' + icon('door-closed') + '<h1 style="font-size:2.6rem;margin-bottom:10px">This room does not exist</h1><p>The link may be old, or we took the project off the site.</p><a class="btn btn-primary" href="/#projects">See all projects</a></div></div>'; UI.icons(); return;
  }
  document.title = p.title + ', ' + p.location + ' (sample project)';
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length], ask = '/consult?project=' + p.id, shots = [[p.cover, p.alt]].concat(p.gallery);
  const fact = (k, v) => '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>';
  view.innerHTML = '<section class="case-top"><div class="cover">' + UI.img(p.cover, p.alt, 1800, 1000).replace('loading="lazy"', 'loading="eager" data-parallax') + '</div><div class="container"><div class="notch"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/#projects">Projects</a></nav><h1>' + esc(p.title) + '</h1><p>' + esc(p.location) + ', ' + p.year + '. ' + Studio.size(p.area) + '</p></div></div></section>' +
    '<div class="container case"><aside><dl>' + fact('Room', p.room) + fact('Area', Studio.size(p.area) + ' (' + Studio.sqm(p.area) + ' m²)') + fact('What we did', p.scope) + fact('Time on site and off', p.duration) + fact('Budget', CONFIG.budgetBands[p.budget] || 'On request') + '</dl><a class="btn btn-primary btn-block" href="' + ask + '">Discuss a similar space</a><p class="hint">Sample project. Photos are illustrative.</p></aside><div class="case-body">' +
    '<section><p class="brief">' + esc(p.brief) + '</p></section><section><h2>What we changed</h2><ol class="approach">' + p.approach.map((x) => '<li><p>' + esc(x) + '</p></li>').join('') + '</ol></section>' +
    '<section><h2>Materials</h2><ul class="swatches">' + p.materials.map((m) => '<li><span class="sw sw-' + m + '" aria-hidden="true"></span>' + esc(MATERIALS[m] || m) + '</li>').join('') + '</ul></section></div></div>' +
    '<section class="case-ba"><div class="container"><h2>Before and after</h2>' + Studio.compare(p, 1400, 800) + '<p class="hint">Drag the line, or focus it and use the arrow keys. These are stock photos, so the two sides are not the same room.</p></div></section>' +
    '<section><div class="container"><h2>Photos</h2><div class="shots n' + shots.length + '">' + shots.map((s, i) => '<figure><button type="button" data-shot="' + i + '" aria-label="Open photo: ' + esc(s[1]) + '">' + UI.img(s[0], s[1], 1000, i ? 760 : 1100) + '</button><figcaption>' + esc(i ? s[1] : 'The finished room') + '</figcaption></figure>').join('') + '</div></div></section>' +
    '<section class="next"><a class="container" href="/project?id=' + next.id + '"><span><span class="muted">Next project</span><strong>' + esc(next.title) + '</strong><span class="muted">' + esc(next.location) + '</span></span>' + UI.img(next.cover, '', 900, 560) + '</a></section>' +
    '<div class="action-bar"><span class="hint">' + esc(p.title) + '</span><a class="btn btn-primary btn-sm" href="' + ask + '">Discuss a similar space</a></div>';
  Studio.wire(view); Studio.parallax();
  /* ---------- viewer ---------- */
  let at = 0; const box = $('#viewer'), pic = $('#viewer img');
  function show(i) { at = (i + shots.length) % shots.length; const s = shots[at]; delete pic.dataset.failed; pic.src = UI.pic(s[0], 1600, 1067); pic.alt = s[1]; $('#viewer-cap').textContent = (at + 1) + ' of ' + shots.length + '. ' + s[1]; }
  document.addEventListener('click', (e) => { const s = e.target.closest('[data-shot]'), v = e.target.closest('[data-view]'); if (s) { show(+s.dataset.shot); UI.open('viewer'); } if (v) show(at + +v.dataset.view); });
  document.addEventListener('keydown', (e) => { if (!box.classList.contains('open')) return; if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  let x0 = null; box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true }); box.addEventListener('touchend', (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) show(at + (d < 0 ? 1 : -1)); });
  $$('[data-view]', box).forEach((b) => { b.hidden = shots.length < 2; });
  UI.icons();
})();
