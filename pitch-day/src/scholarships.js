// StoryCraft Pitch Days staff review page (/pitch-staff-review): for StoryCraft only. Two tabs: Agents (confirm
// sign-ups) and Scholarships. ?view=agents&event=2027-05 opens one directly (the new-agent email links there).
// Sign in with a code sent to an address in app_settings.admin_emails. Applications are listed in the
// order they arrived. Approve, Approve as true beginner, or Decline; the writer is emailed at once.
(function () {
  'use strict';
  var root = document.getElementById('pda-root');
  if (!root) return;
  var API = 'https://npvnnwusawhymxxznvrw.supabase.co/functions/v1/scholarships', KEY = 'pda-session-v1';
  var S = { session: null, data: null, email: '', step: 'email', event: null, view: '', busy: false };
  try { var q = new URLSearchParams(location.search); S.event = q.get('event') || null; S.view = /^(agents|scholarships)$/.test(q.get('view')) ? q.get('view') : ''; } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plural(n, w, ws) { return n + ' ' + (n === 1 ? w : (ws || w + 's')); }
  function money(c) { c = c || 0; return (c < 0 ? '−' : '') + '$' + (Math.abs(c) / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0 }); }
  function day(iso, o) { return new Date(iso).toLocaleDateString('en-US', o || { month: 'short', day: 'numeric' }); }
  function stamp(iso) { return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function evName(e) { var a = new Date(e.day1 + 'T12:00:00Z'); return a.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' }) + ' ' + a.getUTCDate() + '–' + (+e.day2.slice(8)) + ', ' + a.getUTCFullYear(); }
  function ls(v) { try { if (!arguments.length) return JSON.parse(localStorage.getItem(KEY) || 'null'); v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} return null; }

  var ERR = {
    network: "We couldn't reach the backend. Check your connection and try again.", server: 'Something went wrong. Try again in a minute.',
    bad_email: 'Enter a valid email address.', too_many_codes: 'Too many codes in the last hour. Wait a little, then try again.',
    email_failed: "The email couldn't be sent. Try again in a minute.", code_expired: 'That code has expired. Send a new one.',
    too_many_tries: 'Too many tries with that code. Send a new one.', wrong_code: "That code doesn't match.",
    already_decided: 'This application was already decided. The list is refreshed.', locked: 'Schedules are locked for this Pitch Day, or it isn’t open, so nothing can be awarded.',
    fund_short: 'The extra fund doesn’t cover this.', already_booked: 'This writer has already booked a time, so the award can’t be undone here.',
    too_early: 'The books close the day after the Pitch Day ends.', already_closed: 'The books for this Pitch Day are already closed.',
    not_found: 'That application is gone. The list is refreshed.', bad_request: 'That didn’t work. Reload the page and try again.'
  };
  function errText(d) { return ERR[d && d.error] || ERR.server; }
  function api(action, body) {
    body = body || {}; body.action = action;
    if (S.session && !body.email_only) body.token = S.session.token;
    delete body.email_only;
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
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
      if (d.ok) return show(d);
      if (S.session) $('pda-main').innerHTML = '<div class="pda-card"><div class="pda-msg pda-show pda-err">' + esc(errText(d)) + '</div><button type="button" class="pda-btn pda-line" data-a="reload">Try again</button></div>';
    });
  }
  function show(d) { S.data = d; S.event = d.event; render(); }
  function cur() { return S.data.events.filter(function (e) { return e.id === S.data.event; })[0]; }

  // Opens on Agents when only agents are waiting; after that it stays where you left it.
  function defaultView() {
    var ag = 0, ap = 0;
    S.data.events.forEach(function (x) { ag += x.agents_waiting || 0; ap += x.waiting; });
    return ag && !ap ? 'agents' : 'scholarships';
  }

  function render() {
    var d = S.data, e = cur(), p = d.pool, a = d.accounts, left = Math.max(0, p.free - p.live);
    $('pda-who').innerHTML = '<span>' + esc(d.who) + '</span><button type="button" class="pda-btn pda-ghost" data-a="signout">Sign out</button>'; $('pda-who').hidden = false;
    $('pda-test').hidden = !e.test;
    var by = function (s) { return d.apps.filter(function (x) { return x.status === s; }); };
    var wait = by('submitted'), appr = by('approved'), wl = d.apps.filter(function (x) { return x.approved > x.issued; }), dec = by('declined');
    if (!S.view) S.view = defaultView();
    var agv = S.view === 'agents', sum = function (k) { return d.events.reduce(function (n, x) { return n + (x[k] || 0); }, 0); };
    var tab = function (v, name, n) { return '<button type="button" role="tab" data-view="' + v + '" aria-selected="' + (S.view === v) + '">' + name + (n ? ' <span class="pda-pill pda-p-pending">' + n + '</span>' : '') + '</button>'; };
    var h = '<div class="pda-views" role="tablist">' + tab('agents', 'Agents', sum('agents_waiting')) + tab('scholarships', 'Scholarships', sum('waiting')) + '</div><div class="pda-evs" role="tablist">' + d.events.map(function (x) {
      return '<button type="button" class="pda-dtab" role="tab" aria-selected="' + (x.id === d.event) + '" data-ev="' + esc(x.id) + '">' + esc(evName(x)) + '<small>' + (agv ? (x.agents_waiting ? x.agents_waiting + ' to confirm' : 'No one waiting') : x.waiting ? x.waiting + ' to review' : x.apps_open ? 'Applications open' : x.over ? 'Finished' : 'Nothing to review') + (x.test ? ' · Test' : '') + '</small></button>';
    }).join('') + '</div>';
    if (agv) { $('pda-main').innerHTML = h + agentsHtml(e, d.day) + interestHtml(d.day.interest); return; }

    h += '<div class="pda-card"><div class="pda-eyebrow">' + esc(evName(e)) + '</div><h2 style="font-size:30px">' + (wait.length ? plural(wait.length, 'application') + ' to review' : 'All caught up') + '</h2>' +
      '<p class="pda-muted pda-small" style="margin:6px 0 0">' + (e.apps_open ? 'Applications close at the start of ' + esc(day(e.apps_close, { weekday: 'long', month: 'long', day: 'numeric' })) + '. ' : e.booking_open ? 'Applications have closed. ' : '') +
      (e.booking_open ? 'Award everything before schedules lock on ' + esc(day(e.locks_at, { weekday: 'long', month: 'long', day: 'numeric' })) + '.' : e.over ? '' : 'Nothing can be awarded unless this Pitch Day is open for booking.') + '</p>' +
      '<div class="pda-tiles"><div class="pda-tile"><b>' + left + '</b>scholarship ' + (left === 1 ? 'time' : 'times') + ' left to award, of ' + p.total + '</div><div class="pda-tile"><b>' + p.live + '</b>awarded, not booked yet</div><div class="pda-tile"><b>' + p.booked + '</b>booked</div><div class="pda-tile"><b>' + wl.length + '</b>on the waitlist</div></div></div>';

    if (wait.length) h += wait.map(function (x, i) { return appHtml(x, i === 0, left); }).join('');
    h += listHtml('Waitlist', 'In the order they applied. When a time comes back, the next writer gets it and an email, with no click from you.', by('waitlisted'));
    h += listHtml('Approved', '', appr);
    h += listHtml('Declined', '', dec);
    h += moneyHtml(e, a, d) + totalsHtml(d.totals);
    $('pda-main').innerHTML = h;
  }

  function agentsHtml(e, day) {
    var pend = day.agents.filter(function (g) { return g.status === 'pending'; }).length, word = { pending: 'Waiting', confirmed: 'Confirmed', cancelled: 'Cancelled' };
    return '<div class="pda-card"><div class="pda-eyebrow">' + esc(evName(e)) + '</div><h2 style="font-size:30px">Agents' + (pend ? ' <span class="pda-pill pda-p-pending">' + pend + ' to confirm</span>' : '') + '</h2>' +
      (day.agents.length ? '<p class="pda-small pda-muted" style="margin:4px 0 0">Confirming emails the agent. Writers see an agent only after you confirm them' + (e.test ? ' <b>and this Pitch Day opens</b>. Until then, confirmed agents show only on the ' + (S.data.test_url ? '<a href="' + esc(S.data.test_url) + '" target="_blank" rel="noopener">test version of the Pitch Days page</a>' : 'test version of the Pitch Days page') : '') + '. An agent you’ve confirmed once is confirmed automatically for Pitch Days they add later.</p>' + day.agents.map(function (g) {
        return '<div class="pda-row2"><div><b>' + esc(g.name) + '</b>' + (g.agency ? ' · ' + esc(g.agency) : '') + ' <span class="pda-pill pda-p-' + esc(g.status) + '">' + (word[g.status] || esc(g.status)) + '</span><div class="pda-small pda-muted">' + esc(g.email) + '<br>' + plural(g.times, 'time') + ' · ' + g.booked + ' booked' + (day.packets_open && g.writers ? ' · ' + g.scored + ' of ' + plural(g.writers, 'writer') + ' scored' : '') + (g.beginners ? ' · takes true beginners' : '') + (g.preread ? ' · takes Live Pre-Reads' : '') + '</div></div>' +
          (g.status === 'pending' ? '<button type="button" class="pda-btn pda-gold pda-sm" data-agent="' + esc(g.id) + '">Confirm</button>' : '') + '</div>';
      }).join('') : '<p class="pda-muted" style="margin:6px 0 0">No agents have signed up for this Pitch Day yet.</p>') +
      (e.test ? '<div class="pda-do"><div class="pda-actions"><button type="button" class="pda-btn pda-line pda-sm" data-a="packets">' + (day.packets_early ? 'Close packets again' : 'Open writer packets now') + '</button><span class="pda-small pda-muted">' + (day.packets_early ? 'Test only. Agents see packets and can score pitches now, and writers can’t change the book on a pitch. A Pitch Report goes out a minute or two after every agent has scored that writer.' : 'Test only. Packets normally open 5 days before. This lets you check packets, scorecards and Pitch Reports.') + '</span></div></div>' : '') + '</div>';
  }

  function interestHtml(list) {
    if (!list.length) return '';
    return '<div class="pda-card"><h2 style="font-size:28px">Waiting to hear from you <span class="pda-muted" style="font-size:20px">' + list.length + '</span></h2><p class="pda-small pda-muted" style="margin:4px 0 0">People who asked for an email when agents are announced or a time opens. These emails aren’t automatic yet, so copy the addresses into your own message.</p><details><summary>Show emails</summary>' + list.map(function (i) { return '<div class="pda-small">' + esc(i.email) + ' <span class="pda-muted">· ' + (i.agent ? 'waitlist for ' + esc(i.agent) : 'agents announced') + ' · ' + esc(day(i.at)) + '</span></div>'; }).join('') + '</details></div>';
  }

  function details(x) {
    var ident = x.identity || {}, ks = Object.keys(ident);
    return '<div class="pda-lab">Blurb</div><p>' + esc(x.blurb) + '</p><div class="pda-lab">Agents, first choice first</div><p>' + (x.agents.length ? x.agents.map(function (g, i) { return (i + 1) + '. ' + esc(g.name) + (g.beginner ? ' (takes true beginners)' : ''); }).join('\n') : 'None chosen') + '</p>' +
      '<details><summary>How they identify</summary><div class="pda-small pda-muted" style="margin:4px 0">For StoryCraft only. Don’t share this with agents.</div>' + ks.map(function (k) { return '<div><b>' + esc(k === 'BIPOC' ? 'Race and ethnicity' : k) + ':</b> ' + esc(ident[k].join(', ')) + '</div>'; }).join('') + '</details>';
  }

  function appHtml(x, first, left) {
    var d = S.data, open = cur().booking_open, begAgents = x.agents.some(function (g) { return g.beginner; });
    var fundN = Math.floor(d.fund_left / (100 * d.rate));
    return '<div class="pda-app' + (first ? ' pda-first' : '') + '" data-app="' + esc(x.id) + '"><div class="pda-apph"><h3>' + esc(x.book.title) + '</h3><span class="pda-small pda-muted">' + (first ? '<b>Next in line</b> · ' : '') + 'Sent ' + esc(stamp(x.at)) + '</span></div>' +
      '<div class="pda-small pda-muted">' + esc([x.book.genre, x.book.words ? x.book.words + ' words' : ''].filter(Boolean).join(' · ')) + '</div>' +
      '<div style="margin:8px 0 0"><span class="pda-tag' + (x.manuscript === 'beginner' ? ' pda-g' : '') + '">' + (x.manuscript === 'beginner' ? 'Says: true beginner' : 'Says: manuscript complete') + '</span><span class="pda-tag">Asked for ' + plural(x.wanted, 'pitch', 'pitches') + '</span></div>' +
      '<div class="pda-small" style="margin-top:6px">' + esc(x.name) + ' · <a href="mailto:' + esc(x.email) + '">' + esc(x.email) + '</a></div>' +
      '<div class="pda-lab">The perspective their book brings</div><div class="pda-persp"><p>' + esc(x.perspective) + '</p></div>' + details(x) +
      '<div class="pda-do"><div class="pda-actions" style="margin-bottom:12px"><label class="pda-inl">Pitches to give <select class="pda-in" data-n><option value="1"' + (x.wanted === 1 ? ' selected' : '') + '>1</option><option value="2"' + (x.wanted === 2 ? ' selected' : '') + '>2</option></select></label>' +
      (fundN > 0 || cur().test ? '<label class="pda-inl"><input type="checkbox" data-fund> Pay from the extra fund, on a regular time (' + money(d.fund_left) + ' available)</label>' : '') +
      '</div><div class="pda-actions"><button type="button" class="pda-btn ' + (x.manuscript === 'beginner' ? 'pda-line' : 'pda-gold') + '" data-do="approve"' + (open ? '' : ' disabled') + '>Approve</button><button type="button" class="pda-btn ' + (x.manuscript === 'beginner' ? 'pda-gold' : 'pda-line') + '" data-do="approve_beginner"' + (open ? '' : ' disabled') + '>Approve as true beginner</button><button type="button" class="pda-link pda-danger" data-do="decline">Decline</button><button type="button" class="pda-link" data-do="decline_quiet">Decline, no email (spam or duplicate)</button></div>' +
      '<p class="pda-small pda-muted" style="margin:10px 0 0!important">' + (left > 0 ? 'Approving emails the writer right away. They have up to 7 days to book.' : 'Every scholarship time is taken, so approving puts this writer on the waitlist and emails them that.') + (x.manuscript === 'beginner' && !begAgents && x.agents.length ? ' None of the agents they chose takes true beginners, so they’d choose from the ones who do.' : '') + '</p></div></div>';
  }

  function state(x) {
    var out = [];
    x.booked.forEach(function (b) { out.push('Booked with ' + b.agent + ', ' + new Date(b.t).toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' }) + ' PT'); });
    if (x.live) out.push(plural(x.live, 'pitch', 'pitches') + ' to book by ' + stamp(x.use_by));
    if (x.lapsed && x.status === 'approved') out.push(plural(x.lapsed, 'pitch', 'pitches') + ' not used, returned to the pool');
    if (x.approved > x.issued) out.push(x.issued ? 'On the waitlist for a second pitch' : 'Waiting for ' + plural(x.approved, 'pitch', 'pitches'));
    if (x.email_due) out.push('Email not sent yet; we retry every hour');
    return out;
  }
  function listHtml(title, note, list) {
    if (!list.length) return '';
    return '<div class="pda-card"><h2 style="font-size:28px">' + title + ' <span class="pda-muted" style="font-size:20px">' + list.length + '</span></h2>' + (note ? '<p class="pda-small pda-muted" style="margin:4px 0 0">' + note + '</p>' : '') + list.map(function (x) {
      return '<div class="pda-row2" data-app="' + esc(x.id) + '"><div class="pda-app" style="border:0;padding:0;margin:0"><b>' + esc(x.name) + '</b> · ' + esc(x.book.title) + (x.as_beginner ? ' <span class="pda-tag pda-g">True beginner</span>' : '') + (x.fund ? ' <span class="pda-tag">Extra fund</span>' : '') +
        '<div class="pda-small pda-muted">' + state(x).map(esc).join('<br>') + '</div><details><summary>Application</summary><div class="pda-small">' + esc(x.email) + '</div><div class="pda-lab">Perspective</div><p>' + esc(x.perspective) + '</p>' + details(x) + '</details></div>' +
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

  function totalsHtml(t) {
    if (!t.length) return '';
    var g = '';
    return '<div class="pda-card"><h2 style="font-size:28px">Who the scholarships reach</h2><details><summary>Show totals</summary><p class="pda-small pda-muted" style="margin:6px 0 0">Writers can choose more than one, so columns add up to more than the number of applications.</p><table class="pda-tbl"><tr><th></th><th>Applied</th><th>Awarded</th><th>Booked</th></tr>' + t.map(function (r) {
      var h = r.grp !== g ? '<tr class="pda-g"><td colspan="4">' + esc((g = r.grp) === 'BIPOC' ? 'Race and ethnicity' : g === 'Race' ? 'Also chose' : g) + '</td></tr>' : '';
      return h + '<tr><td>' + esc(r.label) + '</td><td>' + r.applied + '</td><td>' + r.awarded + '</td><td>' + r.booked + '</td></tr>';
    }).join('') + '</table></details></div>';
  }

  // ---- clicks ---------------------------------------------------------------------------------
  function decide(btn, what) {
    var box = btn.closest('[data-app]'), id = box.getAttribute('data-app'), x = S.data.apps.filter(function (y) { return y.id === id; })[0];
    var fund = box.querySelector('[data-fund]'), n = box.querySelector('[data-n]');
    var ask = what === 'decline' ? 'Decline ' + x.name + ' and email them?' : what === 'undo' ? 'Undo this decision for ' + x.name + '? Any pitch they haven’t booked is taken back, and the application returns to your list. An email already sent can’t be recalled.' : '';
    if (S.busy || (ask && !window.confirm(ask))) return;
    S.busy = true;
    [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; });
    var old = btn.textContent; btn.textContent = 'Saving…';
    api('admin_decide', { event: S.event, app: id, do: what === 'decline_quiet' ? 'decline' : what, email: what !== 'decline_quiet', n: n ? +n.value : undefined, fund: !!(fund && fund.checked) }).then(function (d) {
      S.busy = false;
      if (!d.ok) {
        toast(errText(d));
        if (/already_decided|not_found|locked/.test(d.error)) return load(null, true);
        [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = false; }); btn.textContent = old; return;
      }
      var r = d.result, first = x.name.split(' ')[0], y = window.scrollY;
      show(d); window.scrollTo(0, y);
      toast((r.status === 'approved' ? first + ' has ' + plural(r.issued, 'pitch', 'pitches') + ' to book.' + (r.approved > r.issued ? ' Waitlisted for the second.' : '') : r.status === 'waitlisted' ? first + ' is on the waitlist.' : r.status === 'declined' ? 'Declined.' : 'Undone.') +
        (d.mail && d.mail.failed ? ' The email didn’t go out; we retry every hour.' : d.mail && d.mail.sent ? ' Email sent.' : ''));
    });
  }
  function act(btn, action, body, done) {
    if (S.busy) return;
    S.busy = btn.disabled = true; body.event = S.event;
    api(action, body).then(function (d) {
      S.busy = false;
      if (!d.ok) { btn.disabled = false; return toast(errText(d)); }
      var y = window.scrollY; show(d); window.scrollTo(0, y); toast(typeof done === 'function' ? done(d) : done);
    });
  }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-view],[data-a],[data-ev],[data-do],[data-agent]'), v;
    if (!t) return;
    if ((v = t.getAttribute('data-view'))) { S.view = v; render(); return; }
    if ((v = t.getAttribute('data-ev'))) { if (!S.busy) load(v); return; }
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

  var s = ls();
  if (s && s.token && new Date(s.exp) > new Date()) { S.session = s; load(); } else signIn();
})();
