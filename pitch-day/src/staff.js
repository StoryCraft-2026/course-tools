// StoryCraft Pitch Days staff review: every tab except Scholarships. Built into scholarships.js by build.js.
// SCDesk.html(view, S) draws a tab from S.desk (the staff function's answer for one Pitch Day) and S.data (the
// scholarships function's). Buttons carry data-sk="action"; SCDesk.click sends them to the staff function.
var SCDesk = (function () {
  'use strict';
  var PT = 'America/Los_Angeles', ET = 'America/New_York', X, F = { day: '', by: 'time', who: '', mail: '', q: '' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pl(n, w, ws) { return n + ' ' + (n === 1 ? w : (ws || w + 's')); }
  function money(c) { c = c || 0; return (c < 0 ? '−' : '') + '$' + (Math.abs(c) / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }); }
  function f(t, tz, o) { o.timeZone = tz; return new Date(t).toLocaleString('en-US', o); }
  function clock(t, tz) { return f(t, tz || PT, { hour: 'numeric', minute: '2-digit' }); }
  function dayOf(t) { return new Date(t).toLocaleDateString('en-CA', { timeZone: PT }); }
  function dayName(d, o) { return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC' }, o || { weekday: 'long', month: 'long', day: 'numeric' })); }
  function when(t) { return f(t, PT, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' PT'; }
  function short(t) { return f(t, PT, { month: 'short', day: 'numeric' }); }
  function daysTo(t) { return (new Date(t) - Date.now()) / 864e5; }
  function card(title, note, body, cls) { return '<div class="pda-card' + (cls ? ' ' + cls : '') + '"><h2 style="font-size:28px">' + title + '</h2>' + (note ? '<p class="pda-small pda-muted" style="margin:4px 0 0">' + note + '</p>' : '') + (body || '') + '</div>'; }
  function none(t) { return '<p class="pda-muted" style="margin:10px 0 0!important">' + t + '</p>'; }
  function mailto(e) { return '<a href="mailto:' + esc(e) + '">' + esc(e) + '</a>'; }
  function btn(a, text, attrs, cls) { return '<button type="button" class="' + (cls || 'pda-btn pda-line pda-sm') + '" data-sk="' + a + '"' + (attrs || '') + '>' + text + '</button>'; }
  function link(a, text, attrs, red) { return btn(a, text, attrs, 'pda-link' + (red ? ' pda-danger' : '')); }
  function id(v) { return ' data-id="' + esc(v) + '"'; }
  function pill(k, t) { return '<span class="pda-pill pda-p-' + k + '">' + t + '</span>'; }
  function tag(t, g) { return '<span class="pda-tag' + (g ? ' pda-g' : '') + '">' + t + '</span>'; }
  function table(head, rows) { return '<div class="pda-scroll"><table class="pda-tbl pda-left"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.join('') + '</table></div>'; }
  function tr(cells) { return '<tr>' + cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }
  function agent(i) { return D().agents.filter(function (a) { return a.id === i; })[0]; }
  function D() { return X.S.desk; }
  function ev() { return D().event; }
  function go(view, text) { return '<button type="button" class="pda-link" data-view="' + view + '">' + text + '</button>'; }
  function unpaid(a) { return a.pay.cents - a.pay.paid; }
  function papers(a) { var p = a.paper || {}; return ['contract_signed', 'w9', 'ach'].filter(function (k) { return !p[k]; }).length; }
  function badges(b) {
    return (b.preread ? tag('Live Pre-Read', 1) : '') + (b.beginner ? tag('True beginner', 1) : '') + (b.purpose === 'book2' ? tag('Second book') : b.purpose === 'talk' ? tag('More time') : '') + (b.scholarship ? tag('Scholarship') : '') + (b.test ? tag('Test', 1) : '');
  }

  // ---- overview -------------------------------------------------------------------------------
  function needs() {
    var d = D(), e = ev(), out = [], near = daysTo(e.packets_at), conf = d.agents.filter(function (a) { return a.status === 'confirmed'; });
    var add = function (n, view, text) { if (n) out.push('<li><span>' + text + '</span>' + (view === 'overview' ? '' : go(view, 'Open')) + '</li>'); };
    var n = d.agents.filter(function (a) { return a.status === 'pending'; }).length; add(n, 'agents', '<b>' + pl(n, 'agent') + '</b> to confirm');
    n = X.S.data.apps.filter(function (a) { return a.status === 'submitted'; }).length; add(n, 'scholarships', '<b>' + pl(n, 'scholarship application') + '</b> to review');
    n = d.refunds.length; add(n, 'orders', '<b>' + pl(n, 'refund') + '</b> asked for after an agent cancelled');
    n = d.review.length; add(n, 'orders', '<b>' + pl(n, 'purchase') + '</b> the backend couldn’t sort out');
    n = d.mail.filter(function (m) { return !m.sent && m.attempts > 2; }).length; add(n, 'emails', '<b>' + pl(n, 'email') + '</b> not getting through');
    n = d.feedback.filter(function (x) { return x.status === 'submitted'; }).length; add(n, 'feedback', '<b>' + pl(n, 'written feedback request') + '</b> waiting for an agent');
    n = d.feedback.filter(function (x) { return x.status === 'assigned' && daysTo(x.due_at) < 0; }).length; add(n, 'feedback', '<b>' + pl(n, 'set') + ' of written notes</b> overdue from agents');
    if (!e.over) {
      if (daysTo(e.locks_at) < 30) {
        add(!e.zoom_url, 'overview', 'No <b>Zoom link</b> saved yet (add it below)');
        n = conf.filter(function (a) { return a.panel; }).length; add(d.slam.length && n < 3, 'slam', 'The Slam panel has <b>' + n + ' of 3</b> agents');
        n = conf.filter(function (a) { return a.pay.pitches && !a.producer; }).length; add(n, 'agents', '<b>' + pl(n, 'agent') + '</b> without a producer');
      }
      if (near < 14) { n = d.writers.filter(missing).length; add(n, 'writers', '<b>' + pl(n, 'writer') + '</b> with details or files missing'); }
    }
    var last = {}, open = {};
    d.schedule.forEach(function (b) { var k = b.agent + dayOf(b.t); last[k] = Math.max(last[k] || 0, +new Date(b.t) + 9e5); if (!b.scored && b.checkin !== 'no_show') (open[k] = open[k] || []).push(b.agent_name); });
    var late = Object.keys(open).filter(function (k) { return last[k] + 864e5 < Date.now(); }).map(function (k) { return open[k][0]; }).filter(function (x, i, l) { return l.indexOf(x) === i; });
    add(late.length, 'schedule', 'Scorecards past the 24-hour deadline: <b>' + esc(late.join(', ')) + '</b>');
    if (e.over) {
      n = d.schedule.filter(function (b) { return !b.scored && b.checkin !== 'no_show'; }).length; add(n, 'schedule', '<b>' + pl(n, 'pitch', 'pitches') + '</b> without a scorecard');
      n = d.agents.filter(function (a) { return unpaid(a) > 0; }).length; add(n, 'pay', '<b>' + pl(n, 'agent') + '</b> to pay by ' + esc(dayName(e.pay_on, { month: 'long', day: 'numeric' })));
    }
    n = conf.filter(papers).length; add(n, 'pay', '<b>' + pl(n, 'confirmed agent') + '</b> with paperwork still to finish');
    add(e.tags < 5, 'overview', 'This Pitch Day’s 5 <b>Kajabi tags</b> aren’t set up');
    X.S.data.events.forEach(function (o) {
      if (o.id !== e.id && (o.agents_waiting || o.waiting)) out.push('<li><span>' + esc(X.evName(o)) + ': ' + [o.agents_waiting ? pl(o.agents_waiting, 'agent') + ' to confirm' : '', o.waiting ? pl(o.waiting, 'application') + ' to review' : ''].filter(Boolean).join(', ') + '</span><button type="button" class="pda-link" data-ev="' + esc(o.id) + '">Open</button></li>');
    });
    return out;
  }
  function statusPill(e) {
    return e.over ? pill('none', 'Finished') : e.status === 'open' ? (e.locked ? pill('locked', 'Schedules locked') : pill('confirmed', 'Booking open')) : e.status === 'locked' ? pill('locked', e.locked ? 'Schedules locked' : 'Booking paused') : e.test ? pill('pending', 'Test mode') : pill('none', 'Not open yet');
  }
  function overview() {
    var d = D(), e = ev(), n = needs(), conf = d.agents.filter(function (a) { return a.status === 'confirmed'; }), open = conf.reduce(function (s, a) { return s + a.open; }, 0);
    var tile = function (b, t) { return '<div class="pda-tile"><b>' + b + '</b>' + t + '</div>'; };
    var h = '<div class="pda-card"><div class="pda-ev-h"><h2 style="font-size:32px">' + esc(X.evName(e)) + '</h2>' + statusPill(e) + '</div><div class="pda-tiles">' +
      tile(d.schedule.length, d.schedule.length === 1 ? 'pitch booked' : 'pitches booked') + tile(d.writers.length, d.writers.length === 1 ? 'writer' : 'writers') + tile(conf.length, conf.length === 1 ? 'agent confirmed' : 'agents confirmed') + tile(open, 'more can be booked' + (d.held ? ', ' + d.held + ' in checkout now' : '')) +
      tile(d.slam.length + ' / ' + e.slam_limit, 'Slam pages') + tile(money(d.money.sales), 'sales for this Pitch Day') + tile(money(d.money.agents), 'agent pay so far') + '</div>' +
      '<p class="pda-small pda-muted" style="margin-top:8px">Sales count pitches, Live Pre-Reads and Slam pages booked here, after coupons. Test orders, add-ons, Kajabi fees and producers aren’t included.</p>';
    if (!e.over && !e.locked) h += '<div class="pda-actions" style="margin-top:14px">' + (e.status === 'draft' ? btn('open', 'Open booking', '', 'pda-btn pda-gold') + '<span class="pda-small pda-muted">Shows confirmed agents to everyone and starts taking bookings.</span>' : e.status === 'locked' ? btn('open', 'Open booking again', '', 'pda-btn pda-gold') : btn('pause', 'Pause booking') + '<span class="pda-small pda-muted">Agents stay on the page and bookings stand, but no one can book.</span>') + '</div>';
    h += '</div>' + card('Needs you', '', n.length ? '<ul class="pda-need">' + n.join('') + '</ul>' : none('Nothing right now.'));
    var now = Date.now(), next = true;
    h += card('What happens when', 'Times are Pacific. Emails marked “automatic” send themselves' + (e.status === 'draft' ? ' once booking is open' : '') + '.', '<ol class="pda-line-t">' + d.timeline.map(function (x) {
      var past = new Date(x.at) < now, first = !past && next; if (first) next = false;
      return '<li class="' + (past ? 'pda-past' : first ? 'pda-next' : '') + '"><span class="pda-lt">' + esc(clock(x.at) === '12:00 AM' ? f(x.at, PT, { weekday: 'short', month: 'short', day: 'numeric' }) : when(x.at)) + '</span><span><b>' + esc(x.what) + '</b>' + (x.mail ? ' ' + tag('Automatic email') : '') + '<br><span class="pda-small pda-muted">' + esc([x.who ? x.who + (x.n != null ? ' (' + x.n + ')' : '') : x.n != null ? x.n + ' booked' : '', x.sent ? x.sent + ' sent' : ''].filter(Boolean).join(' · ')) + '</span></span></li>';
    }).join('') + '</ol>');
    h += card('Zoom link', 'One link for the whole Pitch Day. Writers and agents get it by email 2 days before, and see it in their portals from then on. If you change it after that, everyone gets the new one.', '<div class="pda-row" style="margin-top:14px"><div class="pda-f"><label for="sk-zoom">Link</label><input class="pda-in" id="sk-zoom" type="url" placeholder="https://" value="' + esc(e.zoom_url) + '"></div><div class="pda-f"><label for="sk-info">Meeting ID and passcode <small>(optional)</small></label><input class="pda-in" id="sk-info" value="' + esc(e.zoom_info) + '"></div></div>' + btn('zoom', 'Save Zoom link', '', 'pda-btn pda-gold pda-sm'));
    if (d.log.length) h += '<div class="pda-card"><details><summary>Recent changes made on this page</summary>' + d.log.map(function (l) { return '<div class="pda-small">' + esc(when(l.at)) + ' · ' + esc(LOG[l.action] || l.action) + (l.event ? ' · ' + esc(l.event) : '') + ' <span class="pda-muted">' + esc(l.by) + '</span></div>'; }).join('') + '</details></div>';
    return h;
  }
  var LOG = { zoom: 'Zoom link saved', event_open: 'Booking opened', event_locked: 'Booking paused', agent_save: 'Agent’s producer or Slam panel changed', checkin: 'Writer checked in', release: 'Pitch taken off the schedule', move: 'Pitch moved', cancel_agent: 'Agent cancelled', refunded: 'Marked refunded', feedback_assign: 'Written feedback assigned', paperwork: 'Paperwork updated', payment: 'Payment recorded', payment_undo: 'Payment removed', review_done: 'Purchase marked sorted', mail_again: 'Email sent again' };

  // ---- schedule -------------------------------------------------------------------------------
  function schedRows() {
    return D().schedule.filter(function (b) {
      if (dayOf(b.t) !== F.day) return false;
      if (!F.who) return true;
      var a = agent(b.agent); return F.who.charAt(0) === 'p' ? a && a.producer === F.who.slice(2) : b.agent === F.who.slice(2);
    });
  }
  function booking(b, byAgent) {
    var e = ev(), a = agent(b.agent) || {}, live = e.test || e.over || dayOf(Date.now()) >= e.day1, fut = new Date(b.t) > Date.now(), sel = function (s) { return ' aria-pressed="' + (b.checkin === s) + '"'; };
    var h = '<div class="pda-srow pda-sr4" data-row="' + esc(b.id) + '"><div class="pda-tcol"><b>' + esc(clock(b.t)) + '</b><span class="pda-muted">' + esc(clock(b.t, ET)) + ' ET</span></div><div>' + (byAgent ? '' : '<b>' + esc(b.agent_name) + '</b>' + (a.producer ? '<br><span class="pda-small pda-muted">' + esc(a.producer) + '</span>' : '')) +
      (byAgent ? '<b>' + esc(b.name || 'No name yet') + '</b><br><span class="pda-small">' + mailto(b.email) + '</span>' : '') + '</div><div>' + (byAgent ? '' : '<b>' + esc(b.name || 'No name yet') + '</b> <span class="pda-small">' + mailto(b.email) + '</span><br>') +
      (b.book ? '<i>' + esc(b.book) + '</i>' + (b.genre ? ' <span class="pda-small pda-muted">' + esc(b.genre) + '</span>' : '') : '<span class="pda-miss pda-small">No book chosen</span>') + '<div style="margin-top:4px">' + badges(b) + '</div>' +
      (b.preread ? '<div class="pda-small">' + [['query', 'Query letter'], ['pages', 'First 5 pages']].map(function (k) { return b.files.indexOf(k[0]) < 0 ? '<span class="pda-miss">' + k[1] + ' missing</span>' : link('file', k[1], id(b.id) + ' data-kind="' + k[0] + '"'); }).join(' · ') + '</div>' : '') +
      (X.S.move === b.id ? mover(b) : '') + '</div><div class="pda-noprint pda-acts">' +
      (live ? '<span class="pda-seg">' + btn('checkin', 'Here', id(b.id) + ' data-v="here"' + sel('here'), 'pda-sb') + btn('checkin', 'Didn’t join', id(b.id) + ' data-v="no_show"' + sel('no_show'), 'pda-sb pda-sb-r') + '</span>' : '') +
      (b.scored ? '<span class="pda-small pda-ok">Scored</span>' : e.over && b.checkin !== 'no_show' ? '<span class="pda-small pda-miss">No scorecard</span>' : '') +
      (fut ? '<span>' + link('moving', X.S.move === b.id ? 'Close' : 'Move', id(b.id)) + ' &nbsp; ' + link('release', 'Take off', id(b.id), 1) + '</span>' : '') + '</div></div>';
    return h;
  }
  function mover(b) {
    var by = {};
    D().free.forEach(function (s) { (by[s.agent] = by[s.agent] || []).push(s); });
    var opts = Object.keys(by).sort(function (x, y) { return x === b.agent ? -1 : y === b.agent ? 1 : 0; }).map(function (k) { return '<optgroup label="' + esc((agent(k) || {}).name) + '">' + by[k].slice().sort(function (x, y) { return x.sch - y.sch; }).map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(when(s.t)) + (s.sch ? ' (held for scholarships)' : '') + '</option>'; }).join('') + '</optgroup>'; }).join('');
    return '<div class="pda-files pda-noprint">' + (opts ? '<label class="pda-lbl" for="sk-slot">New time</label><select class="pda-in" id="sk-slot"><option value="">Choose a time…</option>' + opts + '</select><div class="pda-actions" style="margin-top:10px">' + btn('move', 'Move this pitch', id(b.id), 'pda-btn pda-gold pda-sm') + '</div><p class="pda-small pda-muted" style="margin:8px 0 0">We email the writer their new schedule. If their packet is already with the old agent, the new agent sees it right away.</p>' : 'No open times left at this Pitch Day.') + '</div>';
  }
  function schedule() {
    var d = D(), e = ev(), days = [e.day1, e.day2];
    if (days.indexOf(F.day) < 0) F.day = dayOf(Date.now()) === e.day2 ? e.day2 : e.day1;
    var prod = {}, rows = schedRows(), booked = d.agents.filter(function (a) { return a.pay.pitches; });
    booked.forEach(function (a) { if (a.producer) prod[a.producer] = 1; });
    var h = '<div class="pda-card"><div class="pda-dtabs pda-noprint">' + days.map(function (x) { var n = d.schedule.filter(function (b) { return dayOf(b.t) === x; }).length; return '<button type="button" class="pda-dtab" data-sk="day" data-id="' + x + '" aria-selected="' + (x === F.day) + '">' + esc(dayName(x)) + '<small>' + pl(n, 'pitch', 'pitches') + '</small></button>'; }).join('') + '</div>' +
      '<h2 style="font-size:28px">' + esc(dayName(F.day)) + '</h2><div class="pda-sel pda-noprint"><label class="pda-inl">Group by <select class="pda-in" data-skf="by"><option value="time"' + (F.by === 'time' ? ' selected' : '') + '>Time</option><option value="agent"' + (F.by === 'agent' ? ' selected' : '') + '>Agent</option></select></label><label class="pda-inl">Show <select class="pda-in" data-skf="who"><option value="">Everyone</option>' +
      (Object.keys(prod).length ? '<optgroup label="Producer">' + Object.keys(prod).sort().map(function (p) { return '<option value="p:' + esc(p) + '"' + (F.who === 'p:' + p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</optgroup>' : '') + '<optgroup label="Agent">' + booked.map(function (a) { return '<option value="a:' + esc(a.id) + '"' + (F.who === 'a:' + a.id ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join('') + '</optgroup></select></label>' + btn('csv', 'Download spreadsheet') + btn('print', 'Print') + '</div>';
    var here = rows.filter(function (b) { return b.checkin === 'here'; }).length, no = rows.filter(function (b) { return b.checkin === 'no_show'; }).length;
    h += '<p class="pda-small pda-muted" style="margin:10px 0 0!important">' + pl(rows.length, 'pitch', 'pitches') + (here || no ? ' · ' + here + ' here · ' + no + ' didn’t join' : '') + '. Writers arrive at their start time for the green room, then get up to 10 minutes with the agent.' + (F.day === e.day2 ? ' No pitches from 8:45 to 10:15 AM Pacific, during the Slam.' : '') + '</p>';
    if (!rows.length) return h + none('No pitches booked for this day' + (F.who ? ' with this filter' : ' yet') + '.') + '</div>';
    var groups = [], at = {};
    rows.forEach(function (b) { var k = F.by === 'agent' ? b.agent_name : b.t; if (!at[k]) groups.push(at[k] = { k: k, r: [], a: b.agent }); at[k].r.push(b); });
    if (F.by === 'agent') groups.sort(function (x, y) { return x.k < y.k ? -1 : 1; });
    return h + groups.map(function (g) {
      var a = agent(g.a) || {};
      return '<div class="pda-grp">' + (F.by === 'agent' ? '<h3 style="font-size:23px;margin-top:20px">' + esc(g.k) + ' <span class="pda-small pda-muted" style="font-family:Lato,sans-serif">' + pl(g.r.length, 'pitch', 'pitches') + (a.producer ? ' · ' + esc(a.producer) : ' · no producer yet') + '</span></h3>' : '') + g.r.map(function (b) { return booking(b, F.by === 'agent'); }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function csv() {
    var q = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    var out = [['Date', 'Pacific', 'Eastern', 'Agent', 'Producer', 'Writer', 'Email', 'Book', 'Genre', 'Word count', 'Live Pre-Read', 'Files in', 'True beginner', 'Back-to-back', 'Scholarship', 'Joined', 'Scored']].concat(D().schedule.map(function (b) {
      return [dayOf(b.t), clock(b.t), clock(b.t, ET), b.agent_name, (agent(b.agent) || {}).producer, b.name, b.email, b.book, b.genre, b.words, b.preread ? 'Yes' : '', b.preread ? b.files.length + ' of 2' : '', b.beginner ? 'Yes' : '', b.purpose === 'book2' ? 'Second book' : b.purpose === 'talk' ? 'More time' : '', b.scholarship ? 'Yes' : '', b.checkin === 'here' ? 'Yes' : b.checkin === 'no_show' ? 'No' : '', b.scored ? 'Yes' : ''];
    }));
    var u = URL.createObjectURL(new Blob(['\ufeff' + out.map(function (r) { return r.map(q).join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
    a.href = u; a.download = 'pitch-day-' + ev().id + '-schedule.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }

  // ---- agents ---------------------------------------------------------------------------------
  function agents() {
    var d = D(), e = ev(), day = X.S.data.day, info = {}, word = { pending: 'Waiting', confirmed: 'Confirmed', cancelled: 'Cancelled' };
    day.agents.forEach(function (g) { info[g.id] = g; });
    var list = d.agents.slice().sort(function (a, b) { return (b.status === 'pending') - (a.status === 'pending') || (a.status === 'cancelled') - (b.status === 'cancelled'); });
    var h = card('Agents', 'Confirming emails the agent. Writers see an agent only after you confirm them' + (e.status === 'draft' ? ' <b>and booking opens</b>' : '') + '.' + (e.test && X.S.data.test_url ? ' Until then, confirmed agents show on the <a href="' + esc(X.S.data.test_url) + '" target="_blank" rel="noopener">test version of the Pitch Days page</a>.' : '') + ' An agent you’ve confirmed once is confirmed automatically for Pitch Days they add later.', list.length ? list.map(function (a) {
      var g = info[a.id] || {}, x = a.extras || {}, on = a.status !== 'cancelled';
      return '<div class="pda-ag"><div class="pda-apph"><div><b style="font-size:18px">' + esc(a.name) + '</b>' + (a.agency ? ' · ' + esc(a.agency) : '') + ' ' + pill(a.status, word[a.status] || esc(a.status)) + '<div class="pda-small">' + mailto(a.email) + '</div></div>' + (a.status === 'pending' ? '<button type="button" class="pda-btn pda-gold pda-sm" data-agent="' + esc(a.id) + '">Confirm</button>' : '') + '</div>' +
        '<div class="pda-small pda-muted" style="margin-top:6px">' + pl(a.pay.pitches, 'pitch', 'pitches') + ' booked · ' + a.open + ' more can be booked' + (day.packets_open && g.writers ? ' · ' + g.scored + ' of ' + pl(g.writers, 'writer') + ' scored' : '') + (a.beginners ? ' · takes true beginners' : '') + (a.preread ? ' · takes Live Pre-Reads' : '') + (a.donates ? ' · donates scholarship fees' : '') + '</div>' +
        '<div style="margin-top:6px">' + (x.slam ? tag('Offered: Slam panel') : '') + (x.written_query ? tag('Offered: query letter notes') : '') + (x.written_pages ? tag('Offered: first pages notes') : '') + '</div>' +
        (on ? '<div class="pda-sel"><label class="pda-inl">Producer <input class="pda-in pda-prod" data-skf="producer" data-id="' + esc(a.id) + '" value="' + esc(a.producer) + '" list="sk-prods" placeholder="Name"></label><label class="pda-inl"><input type="checkbox" data-skf="panel" data-id="' + esc(a.id) + '"' + (a.panel ? ' checked' : '') + '> On the Slam panel</label>' + link('cancel_agent', a.status === 'pending' ? 'Turn down' : 'Agent can’t make it', id(a.id), 1) + '</div>' : '') + '</div>';
    }).join('') + '<datalist id="sk-prods">' + d.agents.map(function (a) { return a.producer; }).filter(function (p, i, l) { return p && l.indexOf(p) === i; }).map(function (p) { return '<option value="' + esc(p) + '">'; }).join('') + '</datalist>' : none('No agents have signed up for this Pitch Day yet.'));
    if (e.test) h += card('Test tools', '', '<div class="pda-actions" style="margin-top:10px"><button type="button" class="pda-btn pda-line pda-sm" data-a="packets">' + (day.packets_early ? 'Close packets again' : 'Open writer packets now') + '</button><span class="pda-small pda-muted">' + (day.packets_early ? 'Agents see packets and can score pitches now, and writers can’t change the book on a pitch. A Pitch Report goes out a minute or two after every agent has scored that writer.' : 'Packets normally open 5 days before. This lets you check packets, scorecards and Pitch Reports.') + '</span></div>');
    if (d.interest.length) h += card('Waiting to hear', 'People who asked for an email. “Agents announced” goes out when you open booking. Waitlist emails go out when that agent has a time again.', table(['Email', 'Waiting for', 'Asked', 'Emailed'], d.interest.map(function (i) { return tr([mailto(i.email), i.agent ? 'A time with ' + esc(i.agent) : 'Agents announced', esc(short(i.at)), i.notified_at ? esc(short(i.notified_at)) : 'Not yet']); })));
    return h;
  }

  // ---- writers --------------------------------------------------------------------------------
  function missing(w) { return (w.pitches && !w.bio) || w.no_book || w.no_files || w.no_page; }
  function writers() {
    var d = D(), q = F.q.toLowerCase(), l = d.writers.filter(function (w) { return !q || ((w.name || '') + ' ' + w.email).toLowerCase().indexOf(q) >= 0; }), cred = {};
    d.credits.forEach(function (c) { if (!c.expired) cred[c.email] = (cred[c.email] || 0) + 1; });
    var KIND = { pitch: 'Pitch', preread: 'Live Pre-Read', slam_page: 'Slam page', written_query: 'Query letter feedback', written_pages: 'First pages feedback' };
    return card('Writers', 'Everyone booked at this Pitch Day. We remind writers about anything missing 3 days before schedules lock.', '<div class="pda-sel"><label class="pda-inl">Find <input class="pda-in" style="width:240px" data-skf="q" id="sk-q" value="' + esc(F.q) + '" placeholder="Name or email"></label></div>' + (l.length ? table(['Writer', 'Booked', 'Still missing', 'Unused credits', 'Pitch Report'], l.map(function (w) {
      var m = [w.pitches && !w.bio ? 'bio' : '', w.no_book ? 'book on ' + pl(w.no_book, 'pitch', 'pitches') : '', w.no_files ? 'Pre-Read files' : '', w.no_page ? 'Slam page' : ''].filter(Boolean);
      return tr(['<b>' + esc(w.name || 'No name yet') + '</b><br>' + mailto(w.email), [w.pitches ? pl(w.pitches, 'pitch', 'pitches') : '', w.slam ? 'Slam' : ''].filter(Boolean).join(', '), m.length ? '<span class="pda-miss">' + esc(m.join(', ')) + '</span>' : '<span class="pda-ok">All in</span>', cred[w.email] || '–', w.report ? 'Sent' : '–']);
    })) : none(q ? 'No one matches.' : 'No writers booked yet.'))) +
      card('Unused credits, all Pitch Days', 'Paid for, not placed yet. If you refund one in Kajabi, mark it here so it can’t be used.', d.credits.length ? table(['Writer', 'Credit', 'Good until', ''], d.credits.map(function (c) { return tr(['<b>' + esc(c.name || '') + '</b> ' + mailto(c.email), esc(KIND[c.kind] || c.kind) + (c.scholarship ? ' ' + tag('Scholarship') : ''), (c.expired ? '<span class="pda-miss">Expired ' : '<span>') + esc(f(c.expires_at, PT, { month: 'short', day: 'numeric', year: 'numeric' })) + '</span>', c.scholarship ? '' : link('credit_refunded', 'Mark refunded', id(c.id))]); })) : none('None.'));
  }

  // ---- slam and written feedback --------------------------------------------------------------
  function slam() {
    var d = D(), e = ev(), p = d.agents.filter(function (a) { return a.panel && a.status === 'confirmed'; }), off = d.agents.filter(function (a) { return a.status === 'confirmed' && !a.panel && (a.extras || {}).slam; });
    return card('First Pages Slam', esc(when(e.slam_start)) + ' / ' + esc(clock(e.slam_start, ET)) + ' ET', '<div class="pda-lab">Panel (' + p.length + ' of 3)</div><p>' + (p.length ? p.map(function (a) { return esc(a.name); }).join(', ') : 'No one yet.') + '</p>' + (off.length ? '<div class="pda-lab">Also offered</div><p>' + off.map(function (a) { return esc(a.name); }).join(', ') + '</p>' : '') + '<p class="pda-small pda-muted">Choose the panel on ' + go('agents', 'the Agents tab') + '.</p>') +
      card('Reading order <span class="pda-muted" style="font-size:20px">' + d.slam.length + ' of ' + e.slam_limit + '</span>', 'In the order they signed up. The moderator reads from these files.', d.slam.length ? table(['', 'Book', 'Writer', 'First page'], d.slam.map(function (s, i) { return tr([i + 1, (s.book ? '<i>' + esc(s.book) + '</i>' : '<span class="pda-miss">No book chosen</span>') + (s.genre ? '<br><span class="pda-small pda-muted">' + esc(s.genre) + '</span>' : ''), esc(s.name || '') + '<br>' + mailto(s.email) + (s.test ? ' ' + tag('Test', 1) : ''), s.file ? link('file', 'Open', id(s.id) + ' data-kind="slam"') : '<span class="pda-miss">Not uploaded yet</span>']); })) : none('No pages yet.'));
  }
  function feedback() {
    var d = D(), k = function (x) { return x.kind === 'written_query' ? 'Query letter' : 'First 5 pages'; }, by = function (s) { return d.feedback.filter(function (x) { return x.status === s; }); };
    var pick = function (x) {
      var want = x.kind === 'written_query' ? 'query' : 'pages', yes = d.readers.filter(function (r) { return r[want]; }), no = d.readers.filter(function (r) { return !r[want]; });
      var o = function (r) { return '<option value="' + esc(r.id) + '"' + (r.id === x.agent ? ' selected' : '') + '>' + esc(r.name) + (r.n ? ' (' + r.n + ' to do)' : '') + '</option>'; };
      return d.readers.length ? '<div class="pda-sel"><select class="pda-in" id="sk-ag-' + esc(x.id) + '" aria-label="Agent">' + (yes.length ? '<optgroup label="Offered to do these">' + yes.map(o).join('') + '</optgroup>' : '') + (no.length ? '<optgroup label="Didn’t offer">' + no.map(o).join('') + '</optgroup>' : '') + '</select>' + btn('assign', x.agent ? 'Change agent' : 'Send to this agent', id(x.id), 'pda-btn ' + (x.agent ? 'pda-line' : 'pda-gold') + ' pda-sm') + '</div>' : '<p class="pda-small pda-muted">Confirm an agent first.</p>';
    };
    var row = function (x) {
      return '<div class="pda-ag"><div class="pda-apph"><div><b style="font-size:17px">' + k(x) + '</b> · ' + (x.book ? '<i>' + esc(x.book) + '</i>' : 'no book chosen') + (x.genre ? ' <span class="pda-small pda-muted">' + esc(x.genre) + '</span>' : '') + '<div class="pda-small">' + esc(x.name || '') + ' ' + mailto(x.email) + '</div></div>' + link('file', 'Open file', id(x.id) + ' data-kind="feedback"') + '</div>' +
        (x.status === 'submitted' ? pick(x) : x.status === 'assigned' ? '<p class="pda-small" style="margin:8px 0 0!important">With <b>' + esc(x.agent_name) + '</b>, due ' + (daysTo(x.due_at) < 0 ? '<span class="pda-miss">' + esc(short(x.due_at)) + ' (overdue)</span>' : esc(short(x.due_at))) + '</p><details><summary>Give it to someone else</summary>' + pick(x) + '</details>' : '<p class="pda-small pda-muted" style="margin:8px 0 0!important">' + esc(x.agent_name || 'Agent') + ' sent notes ' + esc(short(x.done_at)) + '</p><details><summary>Read the notes</summary><p style="white-space:pre-wrap">' + esc(x.notes) + '</p></details>') + '</div>';
    };
    var sec = function (t, note, s) { var l = by(s); return card(t + ' <span class="pda-muted" style="font-size:20px">' + l.length + '</span>', note, l.length ? '<div style="margin-top:12px">' + l.map(row).join('') + '</div>' : none('None.')); };
    return (d.uncollected ? '<div class="pda-msg pda-show pda-warn">' + pl(d.uncollected, 'writer’s order hasn’t', 'orders haven’t') + ' been used yet. We ask for the file the morning after Pitch Day and remind them 10 days later. They can also upload sooner.</div>' : '') +
      sec('To assign', 'Pick an agent. They get an email, and 14 days to send their notes. Shown for every Pitch Day.', 'submitted') + sec('With an agent', 'We remind the agent 3 days before the notes are due.', 'assigned') + sec('Done', '', 'done');
  }

  // ---- orders ---------------------------------------------------------------------------------
  function orders() {
    var d = D(), e = ev(), h = '';
    if (d.refunds.length) h += card('Refunds to make', 'These writers’ agents cancelled and they asked for their money back. Refund the pitch in Kajabi first, then mark it here.', d.refunds.map(function (r) { return '<div class="pda-row2"><div><b>' + esc(r.name || r.email) + '</b> ' + mailto(r.email) + '<div class="pda-small pda-muted">Pitch with ' + esc(r.agent) + (r.preread ? ' and Live Pre-Read' : '') + ', was ' + esc(when(r.t)) + ' · asked ' + esc(short(r.at)) + '</div></div>' + btn('refunded', 'Mark refunded', id(r.id)) + '</div>'; }).join(''));
    if (d.review.length) h += card('Purchases to check', 'The backend couldn’t match these. Look the order up in Kajabi, fix what’s needed, then mark it sorted.', d.review.map(function (r) { return '<div class="pda-row2"><div>' + esc(r.note || 'No details') + '<div class="pda-small pda-muted">' + esc(when(r.at)) + (r.ref ? ' · ' + esc(r.ref) : '') + '</div></div>' + btn('review_done', 'Mark sorted', id(r.id)) + '</div>'; }).join(''));
    return h + card('Orders, all Pitch Days', 'Newest first, up to 300.', d.orders.length ? table(['When', 'Writer', 'Bought', 'Paid', 'Booked at'], d.orders.map(function (o) {
      return tr([esc(when(o.at)), '<b>' + esc(o.name || '') + '</b><br>' + mailto(o.email) + (o.test ? ' ' + tag('Test', 1) : ''), (o.items || []).map(function (i) { return (i.q > 1 ? i.q + ' × ' : '') + esc(i.title); }).join('<br>'), (o.paid == null ? '–' : money(o.paid)) + (o.coupon ? '<br><span class="pda-small pda-muted">' + esc(o.coupon) + '</span>' : ''),
        (o.events || []).map(function (x) { var v = X.S.data.events.filter(function (y) { return y.id === x; })[0]; return esc(v ? X.evName(v) : x); }).join('<br>') || '<span class="pda-muted">Not placed</span>']);
    })) : none('No orders yet.'));
  }

  // ---- emails ---------------------------------------------------------------------------------
  var MAIL = { order: 'Order confirmation', order_alert: 'New order (to us)', schedule: 'Schedule changed', application_alert: 'New scholarship application (to us)', agent_cancelled: 'Agent cancelled', prep: 'Details reminder', packets: 'Writer packets ready', score_nudge: 'Unfinished scorecards', agent_report: 'Agent’s Pitch Day Report', report: 'Pitch Report ready',
    zoom_writer: 'Zoom link, writers', zoom_agent: 'Zoom link, agents', zoom_missing: 'Zoom link missing (to us)', announced: 'Agents announced', time_open: 'Waitlist: a time opened', feedback_collect: 'Written feedback: send your file', feedback_remind: 'Written feedback: reminder', feedback_in: 'Written feedback to assign (to us)', feedback_assigned: 'Written feedback, to the agent', feedback_nudge: 'Written notes due soon', feedback_ready: 'Written notes ready', tags: 'Kajabi tags' };
  function emails() {
    var d = D(), l = d.mail.filter(function (m) { return (m.kind !== 'tags' || F.mail === 'tags') && (!F.mail || F.mail === m.kind); });
    var bad = function (m) { return !m.sent && m.attempts > 2; };
    var h = card('See any email', 'Sends an example with made-up names to pitch@storycraftacademy.org.', '<div class="pda-sel"><select class="pda-in" id="sk-sample" aria-label="Email">' + Object.keys(MAIL).filter(function (k) { return !/^(tags|order_alert|application_alert)$/.test(k); }).map(function (k) { return '<option value="' + k + '">' + esc(MAIL[k]) + '</option>'; }).join('') + '</select>' + btn('sample', 'Send me a sample') + '</div>');
    return h + card('Every automatic email', 'Newest first, all Pitch Days. Sign-in codes, scholarship decisions and agent sign-up emails aren’t listed here.', '<div class="pda-sel"><label class="pda-inl">Show <select class="pda-in" data-skf="mail"><option value="">All emails</option>' + Object.keys(MAIL).map(function (k) { return '<option value="' + k + '"' + (F.mail === k ? ' selected' : '') + '>' + esc(MAIL[k]) + '</option>'; }).join('') + '</select></label></div>' + (l.length ? table(['Email', 'To', 'When', 'Status', ''], l.map(function (m) {
      var skip = m.sent && m.result === 'nothing to send';
      return tr([esc(MAIL[m.kind] || m.kind), esc(m.to || '–'), esc(when(m.at)), skip ? '<span class="pda-muted">Not needed</span>' : m.sent ? '<span class="pda-ok">' + (m.kind === 'tags' ? 'Done' : 'Sent') + '</span>' : bad(m) ? '<span class="pda-miss">Not getting through</span><br><span class="pda-small pda-muted">' + esc(m.result) + '</span>' : 'Waiting', m.kind === 'tags' && m.sent || skip ? '' : link('mail_again', m.sent ? 'Send again' : 'Try now', id(m.id))]);
    })) : none('Nothing yet.')));
  }

  // ---- agent pay ------------------------------------------------------------------------------
  function pay() {
    var d = D(), e = ev(), l = d.agents.filter(function (a) { return a.status !== 'cancelled' || a.pay.cents || a.pay.paid; });
    var P = [['contract_sent', 'Contract sent'], ['contract_signed', 'Contract signed'], ['w9', 'W-9 in'], ['ach', 'Direct deposit set up']];
    return card('Agent pay', 'Due ' + esc(dayName(e.pay_on, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })) + '. Owed ' + money(d.money.agents) + ', paid ' + money(d.money.paid) + '. A writer who didn’t join still counts, because the agent held the time.' + (e.over ? '' : ' The totals grow as writers book.'), l.length ? l.map(function (a) {
      var p = a.pay, parts = [pl(p.pitches - p.donated, 'pitch', 'pitches'), p.member ? p.member + ' at $18 (members and scholarships)' : '', p.donated ? p.donated + ' donated' : '', p.prereads ? pl(p.prereads, 'Live Pre-Read') : '', p.slam ? 'Slam panel' : '', p.written ? pl(p.written, 'set of written notes', 'sets of written notes') : ''].filter(Boolean), left = unpaid(a);
      return '<div class="pda-ag"><div class="pda-apph"><div><b style="font-size:18px">' + esc(a.name) + '</b><div class="pda-small pda-muted">' + esc(parts.join(' · ')) + '</div></div><div style="text-align:right"><b style="font-size:19px">' + money(p.cents) + '</b><div class="pda-small">' + (p.cents && left <= 0 ? '<span class="pda-ok">Paid</span>' : p.paid ? money(left) + ' left' : p.cents ? 'Not paid yet' : '') + '</div></div></div>' +
        '<div class="pda-sel">' + P.map(function (k) { var at = (a.paper || {})[k[0]]; return '<label class="pda-inl"><input type="checkbox" data-skf="paper" data-id="' + esc(a.id) + '" data-item="' + k[0] + '"' + (at ? ' checked' : '') + '> ' + k[1] + (at ? ' <span class="pda-muted">' + esc(short(at)) + '</span>' : '') + '</label>'; }).join('') + '</div>' +
        a.payments.map(function (y) { return '<div class="pda-small" style="margin-top:6px">Paid ' + money(y.cents) + ' on ' + esc(short(y.at)) + (y.note ? ' · ' + esc(y.note) : '') + ' ' + link('payment_undo', 'Remove', id(y.id), 1) + '</div>'; }).join('') +
        (left > 0 ? '<details><summary>Record a payment</summary><div class="pda-sel"><label class="pda-inl">$ <input class="pda-in" style="width:110px" inputmode="decimal" id="sk-amt-' + esc(a.id) + '" value="' + (left / 100) + '"></label><label class="pda-inl">Note <input class="pda-in" style="width:220px" id="sk-note-' + esc(a.id) + '" placeholder="Bank reference"></label>' + btn('payment', 'Save', id(a.id)) + '</div></details>' : '') + '</div>';
    }).join('') + '<p class="pda-small pda-muted">This page only records what you’ve done. It doesn’t send contracts or move money. Keep W-9s and bank details in your payment service, never here.</p>' : none('No agents yet.'));
  }

  // ---- clicks ---------------------------------------------------------------------------------
  function send(el, action, body, done) {
    var S = X.S; if (S.busy) return; S.busy = true; if (el) el.disabled = true;
    body = body || {}; body.event = S.event;
    X.api(action, body, 'staff').then(function (d) {
      S.busy = false;
      if (!d.ok) { X.toast(X.errText(d)); if (el) el.disabled = false; else if (d.error !== 'signed_out') X.render(); return; }
      S.desk = d.desk; if (action === 'move') S.move = null; X.render(); X.toast(typeof done === 'function' ? done(d.result) : done);
    });
  }
  function click(t, ctx) {
    X = ctx; var a = t.getAttribute('data-sk'), i = t.getAttribute('data-id'), d = D(), e = ev(), g = agent(i), b = d.schedule.filter(function (x) { return x.id === i; })[0], val = function (x) { return (document.getElementById(x) || {}).value || ''; };
    if (a === 'day') { F.day = i; X.render(); }
    else if (a === 'csv') csv();
    else if (a === 'print') window.print();
    else if (a === 'moving') { X.S.move = X.S.move === i ? null : i; X.render(); }
    else if (a === 'open') {
      var n = d.interest.filter(function (x) { return !x.agent && !x.notified_at; }).length, tests = d.schedule.filter(function (x) { return x.test; }).length, warn = [];
      if (tests) warn.push('There ' + (tests === 1 ? 'is a test booking' : 'are ' + tests + ' test bookings') + ' still on the schedule. Clear test data first.');
      if (!e.zoom_url) warn.push('No Zoom link is saved yet. You can add it later.');
      if (window.confirm('Open booking for ' + X.evName(e) + '?\n\n' + pl(d.agents.filter(function (x) { return x.status === 'confirmed'; }).length, 'confirmed agent') + ' will show to everyone, and writers can pay for times.' + (n ? '\n\n' + pl(n, 'person', 'people') + ' who asked will be emailed that the agents are announced.' : '') + (warn.length ? '\n\nBefore you do:\n• ' + warn.join('\n• ') : ''))) send(t, 'status', { status: 'open' }, 'Booking is open.');
    }
    else if (a === 'pause') { if (window.confirm('Pause booking for ' + X.evName(e) + '? Bookings already made aren’t affected.')) send(t, 'status', { status: 'locked' }, 'Booking is paused.'); }
    else if (a === 'zoom') send(t, 'zoom', { url: val('sk-zoom').trim(), info: val('sk-info').trim() }, 'Zoom link saved.');
    else if (a === 'checkin') send(t, 'checkin', { booking: i, state: t.getAttribute('aria-pressed') === 'true' ? '' : t.getAttribute('data-v') }, 'Saved.');
    else if (a === 'release') { if (window.confirm('Take ' + (b.name || b.email) + '’s ' + clock(b.t) + ' pitch with ' + b.agent_name + ' off the schedule?\n\n' + (b.scholarship ? 'It’s a scholarship pitch, so it goes back to the scholarship pool.' : 'It goes back to the writer as a credit.') + ' We’ll email them their updated schedule.')) send(t, 'release', { booking: i }, 'Taken off the schedule.'); }
    else if (a === 'move') { if (!val('sk-slot')) return X.toast('Choose a time first.'); send(t, 'move', { booking: i, slot: val('sk-slot') }, function (r) { return 'Moved.' + (r.preread_returned ? ' The new agent doesn’t take Live Pre-Reads, so that came back as a credit.' : ''); }); }
    else if (a === 'cancel_agent') { if (window.confirm((g.status === 'pending' ? 'Turn down ' + g.name + ' for ' : 'Take ' + g.name + ' off ') + X.evName(e) + '?\n\n' + (g.ahead ? pl(g.ahead, 'upcoming pitch is', 'upcoming pitches are') + ' cancelled. Those writers are emailed now, and can ask for a full refund, keep the credit or pick another time. ' : '') + (g.pay.pitches > g.ahead ? pl(g.pay.pitches - g.ahead, 'pitch', 'pitches') + ' already taken ' + (g.pay.pitches - g.ahead === 1 ? 'stays' : 'stay') + ' as is, and the agent is still paid. ' : '') + 'The agent isn’t emailed. You can’t undo this here.')) send(t, 'cancel_agent', { agent: i }, function (r) { return g.name + ' is off this Pitch Day.' + (r.writers.length ? ' We’re emailing ' + pl(r.writers.length, 'writer') + '.' : ''); }); }
    else if (a === 'refunded') { if (window.confirm('Have you refunded this in Kajabi? Marking it here doesn’t send any money.')) send(t, 'refunded', { booking: i }, 'Marked refunded.'); }
    else if (a === 'credit_refunded') { if (window.confirm('Have you refunded this in Kajabi? Marking it here takes the credit away from the writer and doesn’t send any money.')) send(t, 'refunded', { credit: i }, 'Marked refunded.'); }
    else if (a === 'review_done') send(t, 'review_done', { id: +i }, 'Marked sorted.');
    else if (a === 'assign') { var s = document.getElementById('sk-ag-' + i), nm = s.options[s.selectedIndex].text.replace(/ \(\d+ to do\)$/, ''); if (window.confirm('Send this to ' + nm + '? We’ll email them now.')) send(t, 'assign', { feedback: i, agent: s.value }, 'Sent to ' + nm + '.'); }
    else if (a === 'payment') { var c = Math.round(parseFloat(val('sk-amt-' + i).replace(/[$,\s]/g, '')) * 100); if (!(c > 0)) return X.toast('Enter the amount you paid.'); send(t, 'payment', { agent: i, cents: c, note: val('sk-note-' + i) }, 'Payment recorded.'); }
    else if (a === 'payment_undo') { if (window.confirm('Remove this payment record?')) send(t, 'payment_undo', { id: i }, 'Removed.'); }
    else if (a === 'mail_again') { if (t.textContent !== 'Send again' || window.confirm('Send this email again?')) send(t, 'mail_again', { id: i }, 'It goes out within a minute.'); }
    else if (a === 'sample') send(t, 'sample', { kind: val('sk-sample') }, 'Sample sent to pitch@.');
    else if (a === 'file') { var w = window.open('', '_blank'); X.api('file', { kind: t.getAttribute('data-kind'), id: i }, 'staff').then(function (r) { if (!r.ok) { if (w) w.close(); return X.toast(X.errText(r)); } if (w) w.location = r.url; else location.href = r.url; }); }
  }
  function change(t, ctx) {
    X = ctx; var k = t.getAttribute('data-skf'), i = t.getAttribute('data-id');
    if (k === 'by' || k === 'who' || k === 'mail') { F[k] = t.value; X.render(); }
    else if (k === 'producer') send(null, 'agent', { agent: i, producer: t.value.trim() }, 'Producer saved.');
    else if (k === 'panel') send(null, 'agent', { agent: i, panel: t.checked }, t.checked ? 'Added to the Slam panel.' : 'Off the Slam panel.');
    else if (k === 'paper') send(null, 'paperwork', { agent: i, item: t.getAttribute('data-item'), on: t.checked }, 'Saved.');
  }
  function input(t, ctx) { if (t.getAttribute('data-skf') !== 'q') return; X = ctx; F.q = t.value; var p = t.selectionStart; X.render(); var n = document.getElementById('sk-q'); if (n) { n.focus(); n.setSelectionRange(p, p); } }
  var VIEWS = { overview: overview, schedule: schedule, agents: agents, writers: writers, slam: slam, feedback: feedback, orders: orders, emails: emails, pay: pay };
  return { click: click, change: change, input: input, html: function (v, ctx) { X = ctx; return VIEWS[v](); },
    tabs: [['overview', 'Overview'], ['schedule', 'Schedule'], ['agents', 'Agents'], ['writers', 'Writers'], ['scholarships', 'Scholarships'], ['slam', 'Slam'], ['feedback', 'Written feedback'], ['orders', 'Orders'], ['emails', 'Emails'], ['pay', 'Agent pay']] };
})();
