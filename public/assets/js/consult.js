/* consult.js: five-step consultation form, saved draft, review and the WhatsApp message. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI, form = $('#consult'), K = CONFIG.storageKeys, C = CONFIG.consult, E = CONFIG.estimate, STEPS = $$('.step', form); let step = 0, reached = 0, plan = null;
  const opt = (name, value, title, text, id) => '<label class="opt"><input type="radio" name="' + name + '" value="' + esc(value) + '"' + (id ? ' id="' + id + '"' : '') + '><span><strong>' + esc(title) + '</strong>' + (text ? '<small>' + text + '</small>' : '') + '</span></label>';
  const lowest = Math.min(...PACKAGES.map((p) => CONFIG.packagePrices[p.id].perSqft)), service = (id) => SERVICES.find((s) => s.id === id), pack = (id) => PACKAGES.find((p) => p.id === id);
  $('#scopes').innerHTML = SERVICES.map((s, i) => opt('scope', s.id, s.name, 'from ' + (s.usesPackage ? money(lowest) + ' per sq ft' : money(s.priceFrom)), i ? '' : 'scope-1')).join('');
  $('#bands').innerHTML = CONFIG.budgetBands.map((b, i) => opt('budget', b, b, '', i ? '' : 'budget-1')).join('');
  $('#times').innerHTML = CONFIG.timelines.map((b, i) => opt('timeline', b, b, '', i ? '' : 'timeline-1')).join('');
  $('#modes').innerHTML = C.modes.map((b, i) => opt('mode', b, b, '', i ? '' : 'mode-1')).join('');
  $('#like').insertAdjacentHTML('beforeend', PROJECTS.map((p) => '<option value="' + p.id + '">' + esc(p.title) + ', ' + esc(p.room.toLowerCase()) + '</option>').join(''));
  $('#pays').innerHTML = (C.allowPayLater ? opt('pay', 'later', 'Pay after confirmation', 'We confirm the time first', 'pay-1') : '') + Object.keys(CONFIG.payments).map((p, i) => opt('pay', p, p, 'Pay now and add the ID', !C.allowPayLater && !i ? 'pay-1' : '')).join('');
  $$('[data-fee]').forEach((x) => { x.textContent = money(C.fee); }); $$('[data-duration]').forEach((x) => { x.textContent = C.duration; });
  $('#sqft').min = E.minArea; $('#sqft').max = E.maxArea; $('#date').min = UI.iso(Studio.now()); $('#date').max = Studio.lastDay(Studio.now()); $('#plan-hint').textContent = 'PDF, JPG or PNG, up to ' + CONFIG.floorPlan.maxMb + ' MB. The file stays on your device. You attach it yourself in the WhatsApp chat.';
  const V = () => UI.values(form), usesPackage = (v) => !!(service(v.scope) || {}).usesPackage, home = (v) => v.space !== 'Office' && v.space !== 'Retail';
  const areaOk = (v) => { const n = Number(v.sqft); return v.sqft !== '' && Number.isFinite(n) && n >= E.minArea && n <= E.maxArea; };

  /* ---------- parts that depend on earlier answers ---------- */
  function packages() {
    const v = V(), was = v.package; $('#package-wrap').hidden = !usesPackage(v);
    $('#packs').innerHTML = opt('package', '', 'Not sure yet', 'We will suggest one') + PACKAGES.map((p) => { const f = areaOk(v) ? Studio.fee(p.id, v.sqft) : null; return opt('package', p.id, p.name, f ? money(f.total) + ' design fee' + (f.minimum ? ' (minimum)' : '') : money(CONFIG.packagePrices[p.id].perSqft) + ' per sq ft'); }).join('');
    form.elements.package.value = pack(was) ? was : '';
  }
  function slots() {
    const date = $('#date').value, was = V().slot, box = $('#slots'), msg = $('#slot-msg'), l = Studio.slots(date);
    msg.innerHTML = ''; if (!date) { box.innerHTML = '<p class="muted">Choose a day to see the times.</p>'; return; }
    box.innerHTML = l.map((s, i) => '<label class="opt' + (s.ok ? '' : ' off') + '"><input type="radio" name="slot" value="' + s.time + '"' + (i ? '' : ' id="slot-1"') + (s.ok ? '' : ' disabled') + (s.ok && s.time === was ? ' checked' : '') + '><span><strong>' + s.time + '</strong>' + (s.ok ? '' : '<small>Too soon</small>') + '</span></label>').join('');
    if (l.some((s) => s.ok)) return; const n = Studio.nextOpen(date) || Studio.nextOpen('');
    msg.innerHTML = (l.length ? 'We need ' + C.noticeHours + ' hours notice.' : 'We have no times on this day.') + (n ? ' <button type="button" class="linkish" data-day="' + n + '">Use ' + UI.niceDate(n) + '</button>' : '');
  }
  function depends() {
    const v = V(); $('#package-wrap').hidden = !usesPackage(v); $('#rooms-label').textContent = home(v) ? 'Bedrooms' : 'Rooms or cabins'; $('#address-wrap').hidden = v.mode !== 'On site';
    const now = v.pay && v.pay !== 'later'; $('#trx-wrap').hidden = !now; if (now) $('#pay-how').textContent = 'Send ' + money(C.fee) + ' to ' + CONFIG.payments[v.pay] + ' (' + v.pay + '), then copy the transaction ID here.';
  }
  const parts = (v) => ({
    space: [v.space, areaOk(v) ? Studio.size(Number(v.sqft)) : '', v.rooms ? v.rooms + (home(v) ? ' bed' : v.rooms === '1' ? ' room' : ' rooms') : ''].filter(Boolean).join(' · '),
    scope: [(service(v.scope) || {}).name, usesPackage(v) && pack(v.package) ? pack(v.package).name + ' package' : ''].filter(Boolean).join(' · '),
    money: [v.budget, v.timeline].filter(Boolean).join(' · '), when: [v.date ? UI.niceDate(v.date) : '', v.slot, v.mode].filter(Boolean).join(' · ')
  });
  function brief() {
    const v = V(), p = parts(v), f = usesPackage(v) && areaOk(v) ? Studio.fee(v.package, v.sqft) : null, like = Studio.project(v.like);
    const rows = [['Space', p.space], ['Scope', p.scope], ['Budget and time', p.money], ['Meeting', p.when], ['Similar to', like ? like.title : '']].filter((r) => r[1]);
    $('#brief').innerHTML = rows.length ? rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + (f ? '<div class="sum"><dt>Design fee estimate</dt><dd>' + money(f.total) + '</dd></div>' : '') : '<div><dd class="muted">Your answers will appear here as you go.</dd></div>';
    $('#like-photo').innerHTML = like ? UI.img(like.cover, like.alt, 640, 400) : '';
  }
  function review() {
    const v = V(), p = parts(v), like = Studio.project(v.like);
    $('#review').innerHTML = [['Space', p.space, 0], ['Scope', p.scope, 1], ['Budget and time', p.money, 2], ['You', [v.name, UI.cleanPhone(v.phone), v.area].join(' · '), 3], ['Meeting', p.when + (v.mode === 'On site' ? ' · ' + v.address : ''), 3], ['Similar to', like ? like.title : '', 1], ['Floor plan', plan ? plan.name + ', attach it in WhatsApp' : '', 3], ['Note', v.note, 3]].filter((r) => r[1]).map((r) => '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd><dd><button type="button" class="linkish" data-go="' + r[2] + '" aria-label="Change ' + r[0].toLowerCase() + '">Change</button></dd></div>').join('');
  }

  /* ---------- checks for each step ---------- */
  function check(i, v) {
    const err = [];
    if (i === 0) { if (!v.space) err.push(['space-1', 'Choose the kind of space']); if (!areaOk(v)) err.push(['sqft', 'Enter an area between ' + E.minArea + ' and ' + E.maxArea.toLocaleString('en-IN') + ' sq ft']); if (!/^\d{1,2}$/.test(v.rooms) || +v.rooms < 1 || +v.rooms > 40) err.push(['rooms', 'Enter how many rooms, from 1 to 40']); }
    if (i === 1 && !service(v.scope)) err.push(['scope-1', 'Choose what you want designed']);
    if (i === 2) { if (!v.budget) err.push(['budget-1', 'Choose a budget band']); if (!v.timeline) err.push(['timeline-1', 'Choose when you want to start']); }
    if (i === 3) {
      if (v.name.length < 2) err.push(['name', 'Enter your name']); if (!UI.phoneOk(v.phone)) err.push(['phone', 'Enter an 11 digit mobile number that starts with 01']); if (v.area.length < 2) err.push(['area', 'Enter the area, for example Dhanmondi']);
      if (!v.mode) err.push(['mode-1', 'Choose how we should meet']); if (v.mode === 'On site' && v.address.length < 6) err.push(['address', 'Enter the address for the site visit']);
      const l = Studio.slots(v.date), s = l.find((x) => x.time === v.slot); if (!l.some((x) => x.ok)) err.push(['date', 'Choose a day with free times']); else if (!s || !s.ok) err.push(['slot-1', 'Choose a time']);
      const f = $('#plan').files[0]; if (f && !(/\.(pdf|jpe?g|png)$/i.test(f.name))) err.push(['plan', 'The floor plan must be a PDF, JPG or PNG']); else if (f && f.size > CONFIG.floorPlan.maxMb * 1048576) err.push(['plan', 'The floor plan is larger than ' + CONFIG.floorPlan.maxMb + ' MB']);
    }
    if (i === 4) { if (!v.pay) err.push(['pay-1', 'Choose how to pay the consultation fee']); else if (v.pay !== 'later' && !/^[A-Za-z0-9-]{6,30}$/.test(v.trx)) err.push(['trx', 'Enter the transaction ID, 6 to 30 letters and numbers. Never enter a PIN']); if (!v.agree) err.push(['agree', 'Accept the terms to continue']); }
    return err;
  }
  function go(i, focus) {
    step = i; reached = Math.max(reached, i); STEPS.forEach((s, k) => { s.hidden = k !== i; });
    $$('#progress li').forEach((li, k) => { const b = $('button', li); b.disabled = k > reached; li.className = k < i ? 'done' : ''; if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('#bar').style.transform = 'scaleX(' + (i + 1) / STEPS.length + ')'; $('#back').hidden = !i; $('#next').hidden = i === STEPS.length - 1; $('#send').hidden = i !== STEPS.length - 1; $('#errors').hidden = true;
    if (i === 1) packages(); if (i === 3) slots(); if (i === 4) review(); depends(); brief(); UI.icons();
    if (focus) { const h = $('h2', STEPS[i]); h.focus({ preventScroll: true }); $('#progress').scrollIntoView({ block: 'start', behavior: UI.reduced() ? 'auto' : 'smooth' }); }
  }
  /* Moving forward checks every step on the way, so an old answer cannot slip through. */
  function forward(to) { const v = V(); for (let i = 0; i < to; i++) { const err = check(i, v); if (err.length) { if (i !== step) go(i, false); UI.report($('#errors'), err); return false; } } return true; }

  /* ---------- draft and saved details ---------- */
  const saveDraft = () => { const v = V(); delete v.trx; delete v.agree; delete v.plan; UI.store.set(K.draft, { v: v, step: step }); };
  const profile = UI.store.get(K.profile, null), draft = UI.store.get(K.draft, null), okProfile = profile && typeof profile.name === 'string';
  if (okProfile) { UI.fill(form, { name: profile.name, phone: profile.phone, area: profile.area, keep: true }); $('#saved').hidden = false; }
  packages(); if (draft && draft.v && typeof draft.v === 'object') { UI.fill(form, draft.v); packages(); if (pack(draft.v.package)) form.elements.package.value = draft.v.package; if ($('#date').value && ($('#date').value < $('#date').min || $('#date').value > $('#date').max)) $('#date').value = ''; slots(); if (typeof draft.v.slot === 'string' && form.elements.slot) { const r = $$('input[name=slot]').find((x) => x.value === draft.v.slot && !x.disabled); if (r) r.checked = true; } $('#restored').hidden = false; }
  const q = UI.param, like = Studio.project(q('project'));
  if (service(q('scope'))) form.elements.scope.value = q('scope');
  if (like) { $('#like').value = like.id; if (!q('scope') && !V().scope) form.elements.scope.value = { Kitchen: 'kitchen', Bedroom: 'room', Office: 'office', Retail: 'office' }[like.room] || 'full'; if (!V().space && (like.room === 'Office' || like.room === 'Retail')) form.elements.space.value = like.room; }
  if (Number(q('area')) >= E.minArea && Number(q('area')) <= E.maxArea) $('#sqft').value = Math.round(Number(q('area')));
  packages(); if (pack(q('package'))) form.elements.package.value = q('package');
  { const v = V(); let r = 0; const top = draft ? UI.clamp(draft.step, 0, 3) : 0; while (r < top && !check(r, v).length) r++; reached = r; go(r, false); }

  /* ---------- events ---------- */
  const onEdit = (e) => { if (e.target.id === 'date') slots(); if (e.target.id === 'plan') plan = e.target.files[0] || null; depends(); brief(); saveDraft(); };
  form.addEventListener('input', onEdit); form.addEventListener('change', onEdit);
  $('#back').addEventListener('click', () => go(step - 1, true));
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'), d = e.target.closest('[data-day]');
    if (g && !g.disabled) { const to = +g.dataset.go; if (to <= step || forward(to)) go(to, true); }
    if (d) { $('#date').value = d.dataset.day; slots(); brief(); saveDraft(); $('#date').focus(); }
    if (e.target.closest('#restart')) { UI.store.del(K.draft); location.href = location.pathname; }
    if (e.target.closest('#forget')) { UI.store.del(K.profile); UI.fill(form, { name: '', phone: '', area: '', keep: false }); saveDraft(); brief(); $('#saved').hidden = true; $('#name').focus(); UI.toast('Saved details cleared'); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (step < STEPS.length - 1) { if (forward(step + 1)) { go(step + 1, true); saveDraft(); } return; }
    if (!forward(STEPS.length)) return;
    const v = V(), id = UI.ref(), F = UI.fields, s = service(v.scope), k = usesPackage(v) ? pack(v.package) : null, f = k ? Studio.fee(k.id, v.sqft) : null, similar = Studio.project(v.like), note = Array.from(v.note.replace(/\s+/g, ' ')), paid = v.pay !== 'later', t = Studio.now(), file = plan ? Array.from(plan.name).slice(-40).join('') : '';
    const cut = (x, n) => Array.from(x).slice(0, n).join('');
    const text = UI.fit((n) => UI.lines('🛋️ CONSULTATION BOOKING — Ref: ' + id, F(['👤 Name', v.name], ['📞', UI.cleanPhone(v.phone)], ['📍', v.area]), '🏠 Space: ' + parts(v).space, F(['🎯 Scope', s.name + ' [' + s.id + ']'], ['Package', k ? k.name + ' [' + k.id + ']' : usesPackage(v) ? 'Not sure yet' : ''], ['Design fee estimate', f ? money(f.total) : '']), F(['💰 Budget', v.budget], ['🗓️ Timeline', v.timeline]), F(['🕒 Preferred', UI.niceDate(v.date) + ', ' + v.slot], ['Mode', v.mode]), v.mode === 'On site' ? '🧭 Address: ' + cut(v.address, 20 + n * 4) : null, similar ? '🖼️ Similar to: ' + similar.title + ' [' + similar.id + ']' : null, F(['🧾 Consult fee', money(C.fee)], [paid ? '💳' : '⏳', paid ? v.pay : 'Pay after confirmation'], ['TrxID', paid ? v.trx : '']), file ? '📎 Floor plan: I will attach it in this chat (' + file + ')' : null, note.length && n ? '📝 Note: ' + note.slice(0, n * 10).join('') + (note.length > n * 10 ? '…' : '') : null, 'Time: ' + UI.niceDate(t) + ', ' + UI.pad(t.getHours()) + ':' + UI.pad(t.getMinutes())), 40);
    if (v.keep) UI.store.set(K.profile, { name: v.name, phone: UI.cleanPhone(v.phone), area: v.area }); else UI.store.del(K.profile);
    form.removeEventListener('input', onEdit); form.removeEventListener('change', onEdit); UI.store.del(K.draft);
    const link = UI.send(text, { ref: id, scope: v.scope, date: v.date, slot: v.slot });
    UI.success($('#consult-view'), { title: 'Your booking is ready to send', text: 'Press send in WhatsApp. The time is not reserved until we reply.', ref: id, link: link,
      extra: '<ol class="after">' + ['Send the message in WhatsApp.' + (plan ? ' Then attach ' + plan.name + ' in the same chat.' : ''), 'We reply during studio hours to confirm ' + UI.niceDate(v.date) + ' at ' + v.slot + ', or suggest another time.', paid ? 'We check your transaction ID and send a receipt.' : 'We send the payment details for the ' + money(C.fee) + ' fee.', 'Bring photos and any drawings to the meeting.'].map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>',
      actions: '<a class="btn btn-ghost" href="/#projects">Continue looking at projects</a>' });
  });
})();
