// StoryCraft Pitch Days staff review page (/pitch-staff-review): for StoryCraft only. This file has sign-in, the
// tab bar and the Scholarships tab; every other tab is in staff.js. ?view=schedule&event=2027-05 opens one directly.
// Sign in with a code sent to an address in app_settings.admin_emails. Applications are listed in the
// order they arrived. Approve, Approve as true beginner, or Decline; the writer is emailed at once.
(function () {
  'use strict';
  var root = document.getElementById('pda-root');
  if (!root) return;
  // Printing: leave out everything around this page (Kajabi keeps a hidden pop-up in every page).
  window.addEventListener('beforeprint', function () { for (var n = root; n && n !== document.body; n = n.parentNode) [].forEach.call(n.parentNode.children, function (c) { if (c !== n && !/^(STYLE|LINK|SCRIPT)$/.test(c.tagName)) c.classList.add('pda-np'); }); });
  var API = 'https://npvnnwusawhymxxznvrw.supabase.co/functions/v1/scholarships', KEY = 'pda-session-v1';
  var S = { session: null, data: null, desk: null, move: null, email: '', step: 'email', event: null, view: 'overview', busy: false };
  try { var q = new URLSearchParams(location.search); S.event = q.get('event') || null; S.view = SCDesk.tabs.some(function (t) { return t[0] === q.get('view'); }) ? q.get('view') : 'overview'; } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plural(n, w, ws) { return n + ' ' + (n === 1 ? w : (ws || w + 's')); }
  function money(c) { c = c || 0; return (c < 0 ? '−' : '') + '$' + (Math.abs(c) / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0 }); }
  function day(iso, o) { return new Date(iso).toLocaleDateString('en-US', o || { month: 'short', day: 'numeric' }); }
  function stamp(iso) { return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET'; }
  function evName(e) { var a = new Date(e.day1 + 'T12:00:00Z'); return a.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' }) + ' ' + a.getUTCDate() + '–' + (+e.day2.slice(8)) + ', ' + a.getUTCFullYear(); }
  function ls(v) { try { if (!arguments.length) return JSON.parse(localStorage.getItem(KEY) || 'null'); v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} return null; }

  var ERR = {
    network: "We couldn't reach the backend. Check your connection and try again.", server: 'Something went wrong. Try again in a minute.',
    bad_email: 'Enter a valid email address.', too_many_codes: 'Too many codes in the last hour. Wait a little, then try again.',
    email_failed: "The email couldn't be sent. Try again in a minute.", code_expired: 'That code has expired. Send a new one.',
    too_many_tries: 'Too many tries with that code. Send a new one.', wrong_code: "That code doesn't match.",
    not_open_yet: 'The extra fund can be used once booking is open.', already_decided: 'This application was already decided. The list is refreshed.', locked: 'Schedules are locked for this Pitch Day, so nothing can be awarded.',
    fund_short: 'The extra fund doesn’t cover this.', already_booked: 'This writer has already booked a time, so the award can’t be undone here.',
    too_early: 'The books close the day after the Pitch Day ends.', already_closed: 'The books for this Pitch Day are already closed.',
    no_name: 'Enter the producer’s name.', same_name: 'There’s already a producer with that name at this Pitch Day.',
    asked_for_pages: 'This agent asked for this writer’s pages, so they can’t give the written feedback. Pick another agent.',
    not_found: 'We couldn’t find that. It may have just changed, so reload the page.', bad_link: 'Paste the full Zoom link, starting with https://', no_agents: 'Confirm at least one agent before you open booking.', too_late: 'Schedules have already locked for this Pitch Day, so booking can’t open.',
    started: 'That pitch has already started.', not_started: 'That pitch hasn’t started yet. Use “Agent can’t make it” instead.', scored: 'The agent has already scored this pitch, so it took place.', say_why: 'To give them a different agent, choose “It didn’t happen” first, then find them a new time.', writer_no_show: 'This one is marked “Didn’t join”. Untick that first if it’s wrong.', refund_waiting: 'This writer asked for a refund, so they can’t be given a new time.', credit_used: 'This writer has already used that credit.', middle_of_block: 'This time is in the middle of back-to-back times with this agent. Take off the first or last one instead.', not_bookable: 'That time isn’t open anymore. Pick another.', taken: 'Someone just took that time. Pick another.', beginner_not_offered: 'That agent isn’t taking true beginners.',
    overlap: 'This writer already has a pitch at that time.', not_back_to_back: 'This writer’s other times with the same agent have to stay back-to-back. Pick a time next to them, or another agent.', bad_amount: 'Enter the amount you paid.', bad_request: 'That didn’t work. Reload the page and try again.'
  };
  function errText(d) { return ERR[d && d.error] || ERR.server; }
  function api(action, body, fn) {
    body = body || {}; body.action = action;
    if (S.session && !body.email_only) body.token = S.session.token;
    delete body.email_only;
    return fetch(fn ? API.replace(/[^\/]+$/, fn) : API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'server' }; }); })
      .catch(function () { return { ok: false, error: 'network' }; })
      .then(function (d) { if (d.error === 'signed_out') { S.session = null; S.data = null; ls(null); S.step = 'email'; signIn('Your sign-in ran out. Sign in again.'); } return d; });
  }
  var tt;
  function toast(t) { var el = $('pda-toast'); el.textContent = t; el.classList.add('pda-show'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('pda-show'); }, 4200); }

  // ---- sign in --------------------------------------------------------------------------------
  function signIn(note, bad) {
    $('pda-who').hidden = true; $('pda-test').hidden = true;
    var first = S.step === 'email';
    $('pda-main').innerHTML = '<div class="pda-card pda-narrow"><div class="pda-eyebrow">StoryCraft team</div><h2 style="font-size:34px;margin-bottom:8px">' + (first ? 'Sign in' : 'Enter your code') + '</h2>' +
      (note ? '<div class="pda-msg pda-show pda-' + (bad ? 'err' : 'warn') + '" role="alert">' + esc(note) + '</div>' : '') +
      '<form id="pda-f" novalidate>' + (first
        ? '<div class="pda-f"><label for="pda-email">StoryCraft email</label><input class="pda-in" id="pda-email" type="email" autocomplete="email" value="' + esc(S.email) + '"></div><button class="pda-btn pda-gold">Email me a code</button>'
        : '<p class="pda-muted">If <b>' + esc(S.email) + '</b> is on the review list, a 6-digit code is on its way. It works for 10 minutes.</p><div class="pda-f"><label for="pda-code">6-digit code</label><input class="pda-in pda-code" id="pda-code" inputmode="numeric" autocomplete="one-time-code" maxlength="7"></div><div class="pda-actions"><button class="pda-btn pda-gold">Sign in</button><button type="button" class="pda-link" data-a="restart">Start over</button></div>') +
      '</form></div>';
    var f = $(first ? 'pda-email' : 'pda-code'); f && f.focus();
  }
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    if (S.busy) return;
    var btn = e.target.querySelector('.pda-gold');
    if (S.step === 'email') {
      S.email = $('pda-email').value.trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(S.email)) return signIn(ERR.bad_email, true);
      S.busy = btn.disabled = true;
      api('admin_request_code', { email: S.email }).then(function (d) { S.busy = false; if (d.ok) S.step = 'code'; signIn(d.ok ? '' : errText(d), true); });
    } else {
      S.busy = btn.disabled = true;
      api('admin_verify_code', { email: S.email, code: $('pda-code').value }).then(function (d) {
        S.busy = false;
        if (!d.ok) return signIn(errText(d), true);
        S.session = { token: d.token, exp: d.expires_at }; ls(S.session); S.step = 'email'; load();
      });
    }
  });

  // ---- data -----------------------------------------------------------------------------------
  function load(ev, keep) {
    if (!keep) $('pda-main').innerHTML = '<p class="pda-muted"><span class="pda-spin"></span>Loading…</p>';
    return api('admin_data', { event: ev || S.event }).then(function (d) {
      return d.ok ? api('data', { event: d.event }, 'staff').then(function (k) { if (k.ok) S.desk = k.desk; return k.ok ? d : k; }) : d;
    }).then(function (d) {
      if (d.ok) return show(d);
      if (S.session) $('pda-main').innerHTML = '<div class="pda-card"><div class="pda-msg pda-show pda-err">' + esc(errText(d)) + '</div><button type="button" class="pda-btn pda-line" data-a="reload">Try again</button></div>';
    });
  }
  function show(d) { S.data = d; S.event = d.event; render(); }
  // After a decision or a confirmation, the other tabs' numbers are refreshed too.
  function freshDesk() { return api('data', { event: S.event }, 'staff').then(function (k) { if (k.ok && k.desk.event.id === S.event) { S.desk = k.desk; if (!S.busy) render(); } }); }
  var ctx = { S: S, api: api, toast: toast, errText: errText, evName: evName, render: function () { var y = window.scrollY; render(); window.scrollTo(0, y); } };
  function cur() { return S.data.events.filter(function (e) { return e.id === S.data.event; })[0]; }

  function render() {
    var d = S.data, e = cur(), a = d.accounts, p = d.pool, live = e.booking_open && !e.test;
    $('pda-who').innerHTML = '<span>' + esc(d.who) + '</span><button type="button" class="pda-btn pda-ghost" data-a="signout">Sign out</button>'; $('pda-who').hidden = false;
    $('pda-test').hidden = !e.test;
    var by = function (s) { return d.apps.filter(function (x) { return x.status === s; }); };
    var wait = by('submitted'), appr = by('approved'), wl = d.apps.filter(function (x) { return x.approved > x.issued; }), dec = by('declined');
    var K = S.desk, n = { agents: e.agents_waiting, scholarships: e.waiting, feedback: K.feedback.filter(function (x) { return x.status === 'submitted'; }).length, orders: K.refunds.length + K.review.length };
    var h = '<div class="pda-views pda-noprint" role="tablist">' + SCDesk.tabs.map(function (t) { return '<button type="button" role="tab" data-view="' + t[0] + '" aria-selected="' + (S.view === t[0]) + '">' + t[1] + (n[t[0]] ? ' <span class="pda-pill pda-p-pending">' + n[t[0]] + '</span>' : '') + '</button>'; }).join('') + '</div><div class="pda-evs pda-noprint" role="tablist">' + d.events.map(function (x) {
      var todo = (x.agents_waiting || 0) + (x.waiting || 0);
      return '<button type="button" class="pda-dtab" role="tab" aria-selected="' + (x.id === d.event) + '" data-ev="' + esc(x.id) + '">' + esc(evName(x)) + '<small>' + (todo ? todo + ' waiting for you' : x.over ? 'Finished' : x.booking_open && !x.test ? 'Booking open' : 'Nothing waiting') + (x.test ? ' · Test' : '') + '</small></button>';
    }).join('') + '</div>';
    if (S.view !== 'scholarships') { $('pda-main').innerHTML = h + SCDesk.html(S.view, ctx); return; }

    h += '<div class="pda-card"><div class="pda-eyebrow">' + esc(evName(e)) + '</div><h2 style="font-size:30px">' + (wait.length ? plural(wait.length, 'application') + ' to review' : 'All caught up') + '</h2>' +
      '<p class="pda-muted pda-small" style="margin:6px 0 0">' + (e.apps_open ? 'Applications close at the start of ' + esc(day(e.apps_close, { weekday: 'long', month: 'long', day: 'numeric' })) + '. ' : e.booking_open ? 'Applications have closed. ' : '') +
      (e.can_award ? (live ? '' : 'You can approve writers now. Their credit goes out when you open booking. ') + 'Award everything before schedules lock on ' + esc(day(e.locks_at, { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/New_York' })) + '.' : '') + '</p>' +
      '<div class="pda-tiles"><div class="pda-tile"><b>' + Math.max(0, p.cap - p.booked - p.live - p.promised) + '</b>left to award, of ' + p.cap + ' this weekend</div><div class="pda-tile"><b>' + (p.live + p.promised) + '</b>awarded, not booked yet</div><div class="pda-tile"><b>' + p.booked + '</b>booked</div><div class="pda-tile"><b>' + by('waitlisted').length + '</b>on the waitlist</div></div>' +
      (p.done || e.over || p.free >= p.cap - p.booked ? '' : '<p class="pda-small pda-muted">Agents have ' + plural(p.free, 'time') + ' held for scholarships so far, up to 2 each. Credits go out only when there’s a time held for them, so all 10 need at least 5 agents.</p>') +
      '<p class="pda-small pda-muted" style="margin:10px 0 0!important">A credit works with any agent’s open time, Friday or Saturday. Once all 10 are booked, or applications have closed and everyone approved has booked, held times left over go on regular sale.</p></div>';

    if (wait.length) h += '<div class="pda-card"><h2 style="font-size:28px">How to decide</h2><p class="pda-small" style="margin:6px 0 0">Weigh every application the same way: the perspective and experience behind the book (40%), the writing and logline (25%), whether cost would keep them from pitching (20%), and how ready they are to pitch (15%).</p><p class="pda-small pda-muted" style="margin:8px 0 0!important">Writers may mention their identity in an answer. Weigh what their experience brings to the book, not the identity itself. Optional identity answers aren’t shown here. You’ll see totals once applications close and all are decided.</p></div>';
    if (wait.length) h += wait.map(function (x, i) { return appHtml(x, i === 0, p.cap - p.booked - p.live - p.promised); }).join('');
    h += listHtml('Waitlist', 'In the order they applied. These are writers you’ve approved. When a spot comes back, the next one gets it and an email.', by('waitlisted'));
    h += listHtml('Approved', '', appr);
    h += listHtml('Declined', '', dec);
    h += moneyHtml(e, a, d) + totalsHtml(d);
    $('pda-main').innerHTML = h;
  }

  function details(x) {
    return '<div class="pda-lab">Logline</div><p>' + esc(x.blurb) + '</p><div class="pda-lab">Agents, first choice first</div><p>' + (x.agents.length ? x.agents.map(function (g, i) { return (i + 1) + '. ' + esc(g.name) + (g.beginner ? ' (takes true beginners)' : ''); }).join('\n') : 'None chosen') + '</p>';
  }

  function appHtml(x, first, left) {
    var d = S.data, open = cur().can_award, bookable = cur().booking_open, live = bookable && !cur().test, begAgents = x.agents.some(function (g) { return g.beginner; });
    var fundN = Math.floor(d.fund_left / (100 * d.rate));
    return '<div class="pda-app' + (first ? ' pda-first' : '') + '" data-app="' + esc(x.id) + '"><div class="pda-apph"><h3>' + esc(x.book.title) + '</h3><span class="pda-small pda-muted">' + (first ? '<b>First to arrive</b> · ' : '') + 'Sent ' + esc(stamp(x.at)) + '</span></div>' +
      '<div class="pda-small pda-muted">' + esc([x.book.genre, x.book.words ? x.book.words + ' words' : ''].filter(Boolean).join(' · ')) + '</div>' +
      '<div style="margin:8px 0 0"><span class="pda-tag' + (x.manuscript === 'beginner' ? ' pda-g' : '') + '">' + (x.manuscript === 'beginner' ? 'Says: true beginner' : 'Says: manuscript complete') + '</span></div>' +
      '<div class="pda-small" style="margin-top:6px">' + esc(x.name) + ' · <a href="mailto:' + esc(x.email) + '">' + esc(x.email) + '</a></div>' +
      '<div class="pda-lab">The perspective their book brings</div><div class="pda-persp"><p>' + esc(x.perspective) + '</p></div>' + '<div class="pda-lab">The experience they bring to it</div><p>' + esc(x.experience || 'Not asked') + '</p><div class="pda-lab">Would the cost keep them from pitching?</div><p>' + ({ yes: 'Yes, they couldn’t pitch without a scholarship', stretch: 'It would be a stretch', no: 'No, they could pay' }[x.cost] || 'Not asked') + '</p>' + details(x) +
      '<div class="pda-do"><div class="pda-actions" style="margin-bottom:12px">' +
      (bookable && (fundN > 0 || cur().test) ? '<label class="pda-inl"><input type="checkbox" data-fund> Pay from the extra fund, on a regular time (' + money(d.fund_left) + ' available)</label>' : '') +
      '</div><div class="pda-actions"><button type="button" class="pda-btn ' + (x.manuscript === 'beginner' ? 'pda-line' : 'pda-gold') + '" data-do="approve"' + (open ? '' : ' disabled') + '>Approve</button><button type="button" class="pda-btn ' + (x.manuscript === 'beginner' ? 'pda-gold' : 'pda-line') + '" data-do="approve_beginner"' + (open ? '' : ' disabled') + '>Approve as true beginner</button><button type="button" class="pda-link pda-danger" data-do="decline">Decline</button><button type="button" class="pda-link" data-do="decline_quiet">Decline, no email (spam or duplicate)</button></div>' +
      '<p class="pda-small pda-muted" style="margin:10px 0 0!important">' + (left > 0 ? (live || x.test ? 'Approving emails the writer right away. They have up to 7 days to book.' : 'Approving emails the writer that a free pitch credit is theirs. When you open booking, they’re emailed again and have 7 days to book.') : 'All 10 spots this weekend are taken, so approving puts this writer on the waitlist and emails them that.') + (x.manuscript === 'beginner' && !begAgents && x.agents.length ? ' None of the agents they chose takes true beginners, so they’d choose from the ones who do.' : '') + '</p></div></div>';
  }

  function state(x) {
    var out = [];
    x.booked.forEach(function (b) { out.push('Booked with ' + b.agent + ', ' + new Date(b.t).toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET'); });
    if (x.live) out.push(plural(x.live, 'pitch', 'pitches') + ' to book by ' + stamp(x.use_by));
    if (x.lapsed && x.status === 'approved') out.push(plural(x.lapsed, 'pitch', 'pitches') + ' not used, returned to the pool');
    if (x.approved > x.issued) out.push(x.status === 'approved' ? 'Credit goes out when booking is open and an agent has a time held' : 'Waiting for a spot');
    if (x.email_due) out.push('Email not sent yet; we retry every hour');
    return out;
  }
  function listHtml(title, note, list) {
    if (!list.length) return '';
    return '<div class="pda-card"><h2 style="font-size:28px">' + title + ' <span class="pda-muted" style="font-size:20px">' + list.length + '</span></h2>' + (note ? '<p class="pda-small pda-muted" style="margin:4px 0 0">' + note + '</p>' : '') + list.map(function (x) {
      return '<div class="pda-row2" data-app="' + esc(x.id) + '"><div class="pda-app" style="border:0;padding:0;margin:0"><b>' + esc(x.name) + '</b> · ' + esc(x.book.title) + '' + (x.as_beginner ? ' <span class="pda-tag pda-g">True beginner</span>' : '') + (x.fund ? ' <span class="pda-tag">Extra fund</span>' : '') +
        '<div class="pda-small pda-muted">' + state(x).map(esc).join('<br>') + '</div><details><summary>Application</summary><div class="pda-small">' + esc(x.email) + '</div><div class="pda-lab">Perspective</div><p>' + esc(x.perspective) + '</p>' + '<div class="pda-lab">The experience they bring to it</div><p>' + esc(x.experience || 'Not asked') + '</p><div class="pda-lab">Would the cost keep them from pitching?</div><p>' + ({ yes: 'Yes, they couldn’t pitch without a scholarship', stretch: 'It would be a stretch', no: 'No, they could pay' }[x.cost] || 'Not asked') + '</p>' + details(x) + '</details></div>' +
        (x.booked.length ? '' : '<button type="button" class="pda-link" data-do="undo">Undo</button>') + '</div>';
    }).join('') + '</div>';
  }

  function moneyHtml(e, a, d) {
    var row = function (l, v) { return '<tr><td>' + l + '</td><td>' + v + '</td></tr>'; };
    return '<div class="pda-card"><h2 style="font-size:28px">Scholarship money</h2><table class="pda-tbl">' +
      row('Pay-it-forward gifts for this Pitch Day', money(a.gifts)) + row('Agent fees for booked scholarship pitches ($' + d.rate + ' each)', money(-a.fees)) + row('Fees agents donated back', money(a.donated)) +
      row('<b>' + (a.net < 0 ? 'StoryCraft covers' : 'Left over') + '</b>', '<b>' + money(Math.abs(a.net)) + '</b>') + (a.extra_from_fund ? row('Extra pitches paid from the extra fund', money(a.extra_from_fund)) : '') + row('Extra fund, all Pitch Days', money(d.fund_left)) + '</table>' +
      (a.closed_at ? '<p class="pda-small pda-muted" style="margin-top:10px">Books closed ' + esc(day(a.closed_at)) + '.</p>'
        : e.over ? '<div class="pda-actions" style="margin-top:14px"><button type="button" class="pda-btn pda-line pda-sm" data-a="close">Close the books</button><span class="pda-small pda-muted">Records the costs above and moves anything left over to the extra fund.</span></div>'
        : '<p class="pda-small pda-muted" style="margin-top:10px">After the Pitch Day, close the books here to move anything left over to the extra fund.</p>') + '</div>';
  }

  function totalsHtml(d) {
    var t = d.totals, g = '', n = d.apps.length;
    if (!n) return '';
    if (!d.totals_ready) return '<div class="pda-card"><h2 style="font-size:28px">Who the scholarships reach</h2><p class="pda-small pda-muted" style="margin:6px 0 0">Totals appear here once applications close and every one is decided, so they can’t affect a decision.</p></div>';
    if (!t.length) return '';
    return '<div class="pda-card"><h2 style="font-size:28px">Who the scholarships reach</h2><details><summary>Show totals</summary><p class="pda-small pda-muted" style="margin:6px 0 0">The identity questions are optional: ' + d.identity_answered + ' of ' + n + ' applicants answered. Writers can choose more than one, so columns add up to more than the number of applications.</p><table class="pda-tbl"><tr><th></th><th>Applied</th><th>Awarded</th><th>Booked</th></tr>' + t.map(function (r) {
      var h = r.grp !== g ? '<tr class="pda-g"><td colspan="4">' + esc((g = r.grp) === 'BIPOC' ? 'Race and ethnicity' : g === 'Race' ? 'Race and ethnicity: White' : g) + '</td></tr>' : '';
      return h + '<tr><td>' + esc(r.label) + '</td><td>' + r.applied + '</td><td>' + r.awarded + '</td><td>' + r.booked + '</td></tr>';
    }).join('') + '</table></details></div>';
  }

  // ---- clicks ---------------------------------------------------------------------------------
  function decide(btn, what) {
    var box = btn.closest('[data-app]'), id = box.getAttribute('data-app'), x = S.data.apps.filter(function (y) { return y.id === id; })[0];
    var fund = box.querySelector('[data-fund]');
    var ask = what === 'decline' ? 'Decline ' + x.name + ' and email them?' : what === 'undo' ? 'Undo this decision for ' + x.name + '? Any pitch they haven’t booked is taken back, and the application returns to your list. An email already sent can’t be recalled.' : '';
    if (S.busy || (ask && !window.confirm(ask))) return;
    S.busy = true;
    [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; });
    var old = btn.textContent; btn.textContent = 'Saving…';
    api('admin_decide', { event: S.event, app: id, do: what === 'decline_quiet' ? 'decline' : what, email: what !== 'decline_quiet', fund: !!(fund && fund.checked) }).then(function (d) {
      S.busy = false;
      if (!d.ok) {
        toast(errText(d));
        if (/already_decided|not_found|locked/.test(d.error)) return load(null, true);
        [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = false; }); btn.textContent = old; return;
      }
      var r = d.result, first = x.name.split(' ')[0], y = window.scrollY;
      show(d); window.scrollTo(0, y); freshDesk();
      toast((r.status === 'approved' && !r.issued ? first + ' has a free pitch credit, sent when booking opens.' : r.status === 'approved' ? first + ' has ' + plural(r.issued, 'pitch', 'pitches') + ' to book.' : r.status === 'waitlisted' ? first + ' is on the waitlist.' : r.status === 'declined' ? 'Declined.' : 'Undone.') +
        (d.mail && d.mail.failed ? ' The email didn’t go out; we retry every hour.' : d.mail && d.mail.sent ? ' Email sent.' : ''));
    });
  }
  function act(btn, action, body, done) {
    if (S.busy) return;
    S.busy = btn.disabled = true; body.event = S.event;
    api(action, body).then(function (d) {
      S.busy = false;
      if (!d.ok) { btn.disabled = false; return toast(errText(d)); }
      var y = window.scrollY; show(d); window.scrollTo(0, y); freshDesk(); toast(typeof done === 'function' ? done(d) : done);
    });
  }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-view],[data-a],[data-ev],[data-do],[data-agent],[data-sk]'), v;
    if (!t) return;
    if (t.hasAttribute('data-sk')) return SCDesk.click(t, ctx);
    if ((v = t.getAttribute('data-view'))) { S.view = v; S.move = null; render(); if (window.scrollY > 300) window.scrollTo(0, 0); return; }
    if ((v = t.getAttribute('data-ev'))) { if (!S.busy) { S.move = null; load(v); } return; }
    if ((v = t.getAttribute('data-do'))) return decide(t, v);
    if ((v = t.getAttribute('data-agent'))) return act(t, 'admin_confirm_agent', { agent: v }, function (d) { return 'Confirmed.' + (d.mail && d.mail.sent ? ' We emailed the agent.' : ' The email to the agent didn’t go out, so let them know yourself.') + (cur().booking_open && !cur().test ? ' Writers can see them now.' : ' Writers see them once this Pitch Day opens.'); });
    v = t.getAttribute('data-a');
    if (v === 'packets') { var on = !S.data.day.packets_early; return act(t, 'admin_test_packets', { on: on }, on ? 'Packets are open for this test Pitch Day.' : 'Packets are back to 5 days before.'); }
    if (v === 'restart') { S.step = 'email'; signIn(); }
    if (v === 'reload') load();
    if (v === 'signout') { api('admin_sign_out'); S.session = null; S.data = null; ls(null); S.step = 'email'; signIn('You’re signed out.'); }
    if (v === 'close' && window.confirm('Close the books for ' + evName(cur()) + '? This can’t be undone here.')) {
      t.disabled = true;
      api('admin_close', { event: S.event }).then(function (d) { if (!d.ok) { t.disabled = false; return toast(errText(d)); } show(d); toast(d.result.moved_to_fund ? money(d.result.moved_to_fund) + ' moved to the extra fund.' : 'Books closed.'); });
    }
  });

  root.addEventListener('change', function (e) { if (e.target.hasAttribute('data-skf')) SCDesk.change(e.target, ctx); });
  root.addEventListener('input', function (e) { if (e.target.hasAttribute('data-skf')) SCDesk.input(e.target, ctx); });
  // On Pitch Day the overview and schedule keep themselves current, unless someone is typing or choosing.
  setInterval(function () {
    var a = document.activeElement;
    if (S.session && S.data && S.desk && !S.busy && !S.move && !document.hidden && /^(overview|schedule)$/.test(S.view) && !(a && root.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))) api('data', { event: S.event }, 'staff').then(function (k) {
      var b = document.activeElement; if (k.ok && !S.busy && !S.move && k.desk.event.id === S.event && !(b && root.contains(b) && /^(INPUT|SELECT|TEXTAREA)$/.test(b.tagName))) { S.desk = k.desk; ctx.render(); }
    });
  }, 60000);

  var s = ls();
  if (s && s.token && new Date(s.exp) > new Date()) { S.session = s; load(); } else signIn();
})();
