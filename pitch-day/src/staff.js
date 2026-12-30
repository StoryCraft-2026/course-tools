// StoryCraft Pitch Days staff review: every tab except Scholarships. Built into scholarships.js by build.js.
// SCDesk.html(view, S) draws a tab from S.desk (the staff function's answer for one Pitch Day) and S.data (the
// scholarships function's). Buttons carry data-sk="action"; SCDesk.click sends them to the staff function.
var SCDesk = (function () {
  'use strict';
  var PT = 'America/Los_Angeles', ET = 'America/New_York', X, F = { day: '', by: 'time', who: '', mail: '', q: '', open: {}, all: false, ed: '' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pl(n, w, ws) { return n + ' ' + (n === 1 ? w : (ws || w + 's')); }
  function money(c) { c = c || 0; return (c < 0 ? '−' : '') + '$' + (Math.abs(c) / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }); }
  function f(t, tz, o) { o.timeZone = tz; return new Date(t).toLocaleString('en-US', o); }
  function clock(t, tz) { return f(t, tz || ET, { hour: 'numeric', minute: '2-digit' }); }
  function dayOf(t) { return new Date(t).toLocaleDateString('en-CA', { timeZone: ET }); }
  function dayName(d, o) { return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC' }, o || { weekday: 'long', month: 'long', day: 'numeric' })); }
  function when(t) { return f(t, ET, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET'; }
  function short(t) { return f(t, ET, { month: 'short', day: 'numeric' }); }
  function daysTo(t) { return (new Date(t) - Date.now()) / 864e5; }
  function card(title, note, body, cls) { return '<div class="pda-card' + (cls ? ' ' + cls : '') + '"><h2 style="font-size:28px">' + title + '</h2>' + (note ? '<p class="pda-small pda-muted" style="margin:4px 0 0">' + note + '</p>' : '') + (body || '') + '</div>'; }
  function none(t) { return '<p class="pda-muted" style="margin:10px 0 0!important">' + t + '</p>'; }
  function mailto(e) { return '<a href="mailto:' + esc(e) + '">' + esc(e) + '</a>'; }
  function tel(p) { return '<a href="tel:' + esc(String(p).replace(/[^\d+]/g, '')) + '">' + esc(p) + '</a>'; }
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
  function prod(i) { return D().producers.filter(function (p) { return p.id === i; })[0]; }
  function pname(i) { return (prod(i) || {}).name || ''; }
  function uniq(l) { return l.filter(function (x, i) { return x && l.indexOf(x) === i; }); }
  // One writer's packet. w is exactly what the agent will see.
  function words(w) { return [w.genre, w.words ? Number(w.words).toLocaleString('en-US') + ' words' : '', w.status === 'in_progress' ? 'manuscript in progress' : w.status ? 'manuscript complete' : ''].filter(Boolean).join(' · '); }
  function field(l, v) { return '<div class="pda-lab">' + l + '</div><p style="white-space:pre-wrap;overflow-wrap:anywhere;margin:2px 0 8px">' + (v ? esc(v) : '<span class="pda-miss">Not added yet</span>') + '</p>'; }
  function bookPkt(w) { return (w.title ? '<h4 style="margin:0"><i>' + esc(w.title) + '</i></h4>' : '') + (words(w) ? '<div class="pda-small pda-muted">' + esc(words(w)) + '</div>' : '') + field('Logline', w.logline) + field('Comps', w.comps); }
  function files(b) { return b.pre_missed ? '<span class="pda-miss">No files by the deadline. Regular pitch, no refund. The agent is still paid.</span>' : [['query', 'Query letter'], ['pages', 'First 5 pages']].map(function (k) { return b.files.indexOf(k[0]) < 0 ? '<span class="pda-miss">' + k[1] + ' missing</span>' : link('file', k[1], id(b.id) + ' data-kind="' + k[0] + '"'); }).join(' · '); }
  function packetNote() { var e = ev(); return new Date(e.packets_at) <= Date.now() ? 'Agents can see these now.' : 'Only StoryCraft can see these until ' + esc(dayName(dayOf(e.packets_at))) + ', when they open to agents.'; }
  function badges(b) {
    return (b.preread ? tag(b.pre_missed ? 'Pre-Read dropped' : 'Live Pre-Read', 1) : '') + (b.beginner ? tag('True beginner', 1) : '') + (b.purpose === 'book2' ? tag('Second book') : b.purpose === 'talk' ? tag('More time') : '') + (b.scholarship ? tag('Scholarship') : '') + (b.test ? tag('Test', 1) : '');
  }

  // ---- overview -------------------------------------------------------------------------------
  function needs() {
    var d = D(), e = ev(), out = [], near = daysTo(e.packets_at), conf = d.agents.filter(function (a) { return a.status === 'confirmed'; });
    var add = function (n, view, text) { if (n) out.push('<li><span>' + text + '</span>' + (view === 'overview' ? '' : go(view, 'Open')) + '</li>'); };
    var n = d.agents.filter(function (a) { return a.status === 'pending'; }).length; add(n, 'agents', '<b>' + pl(n, 'agent') + '</b> to confirm');
    n = X.S.data.apps.filter(function (a) { return a.status === 'submitted'; }).length; add(n, 'scholarships', '<b>' + pl(n, 'scholarship application') + '</b> to review');
    n = e.over ? 0 : d.stranded.length; add(n, 'schedule', '<b>' + pl(n, 'cancelled pitch', 'cancelled pitches') + '</b> to find a new time for');
    n = d.refunds.length; add(n, 'orders', '<b>' + pl(n, 'refund') + '</b> asked for after an agent cancelled');
    n = d.review.length; add(n, 'orders', '<b>' + pl(n, 'purchase') + '</b> the backend couldn’t sort out');
    n = d.mail.filter(function (m) { return !m.sent && m.attempts > 2; }).length; add(n, 'emails', '<b>' + pl(n, 'email') + '</b> not getting through');
    n = d.feedback.filter(function (x) { return x.status === 'submitted'; }).length; add(n, 'feedback', '<b>' + pl(n, 'written feedback request') + '</b> waiting for an agent');
    n = d.feedback.filter(function (x) { return x.status === 'assigned' && daysTo(x.due_at) < 0; }).length; add(n, 'feedback', '<b>' + pl(n, 'set') + ' of written notes</b> overdue from agents');
    n = d.feedback.filter(function (x) { return x.status === 'assigned' && asked(x, x.agent); }).length; add(n, 'feedback', '<b>' + pl(n, 'written feedback request') + '</b> with an agent who asked for that writer’s pages');
    if (!e.over) {
      if (daysTo(e.locks_at) < 30) {
        d.gaps.forEach(function (g) { add(1, /Slam$/.test(g) ? 'overview' : 'producers', esc(g) + (/Slam$/.test(g) ? ' (add it below)' : '')); });
        n = clashes().length; add(n, 'producers', '<b>' + pl(n, 'thing') + '</b> to check in the producer schedule');
        n = conf.filter(function (a) { return a.panel; }).length; add(d.slam.length && n < 3, 'slam', 'The Slam panel has <b>' + n + ' of 3</b> agents');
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
      '<p class="pda-small pda-muted" style="margin-top:8px">Sales count pitches, Live Pre-Reads, and Slam pages booked here, after coupons. Test orders, add-ons, Kajabi fees, and producers aren’t included.</p>';
    if (!e.over && !e.locked) h += '<div class="pda-actions" style="margin-top:14px">' + (e.status === 'draft' ? btn('open', 'Open booking', '', 'pda-btn pda-gold') + '<span class="pda-small pda-muted">Shows confirmed agents to everyone and starts taking bookings.</span>' : e.status === 'locked' ? btn('open', 'Open booking again', '', 'pda-btn pda-gold') : btn('pause', 'Pause booking') + '<span class="pda-small pda-muted">Agents stay on the page and bookings stand, but no one can book.</span>') + '</div>';
    h += '</div>' + card('Needs you', '', n.length ? '<ul class="pda-need">' + n.join('') + '</ul>' : none('Nothing right now.'));
    var now = Date.now(), next = true;
    h += card('What happens when', 'Times are Eastern. Emails marked “automatic” send themselves' + (e.status === 'draft' ? ' once booking is open' : '') + '.', '<ol class="pda-line-t">' + d.timeline.map(function (x) {
      var past = new Date(x.at) < now, first = !past && next; if (first) next = false;
      return '<li class="' + (past ? 'pda-past' : first ? 'pda-next' : '') + '"><span class="pda-lt">' + esc(clock(x.at) === '12:00 AM' ? f(x.at, ET, { weekday: 'short', month: 'short', day: 'numeric' }) : when(x.at)) + '</span><span><b>' + esc(x.what) + '</b>' + (x.mail ? ' ' + tag('Automatic email') : '') + '<br><span class="pda-small pda-muted">' + esc([x.who ? x.who + (x.n != null ? ' (' + x.n + ')' : '') : x.n != null ? x.n + ' booked' : '', x.sent ? x.sent + ' sent' : ''].filter(Boolean).join(' · ')) + '</span></span></li>';
    }).join('') + '</ol>');
    h += card('First Pages Slam Zoom link', 'The Slam is one room for everyone, so it has its own link. Pitches use the StoryCraft Zoom links set on ' + go('producers', 'the Producers tab') + '. The panel and the writers whose pages are read get this one by email 2 days before.', '<div class="pda-row" style="margin-top:14px"><div class="pda-f"><label for="sk-zoom">Link</label><input class="pda-in" id="sk-zoom" type="url" placeholder="https://" value="' + esc(e.zoom_url) + '"></div><div class="pda-f"><label for="sk-info">Meeting ID and passcode <small>(optional)</small></label><input class="pda-in" id="sk-info" value="' + esc(e.zoom_info) + '"></div></div>' + btn('zoom', 'Save Slam link', '', 'pda-btn pda-gold pda-sm'));
    if (d.log.length) h += '<div class="pda-card"><details><summary>Recent changes made on this page</summary>' + d.log.map(function (l) { return '<div class="pda-small">' + esc(when(l.at)) + ' · ' + esc(LOG[l.action] || l.action) + (l.event ? ' · ' + esc(l.event) : '') + ' <span class="pda-muted">' + esc(l.by) + '</span></div>'; }).join('') + '</details></div>';
    return h;
  }
  var LOG = { zoom: 'Slam Zoom link saved', producer_save: 'Producer saved', producer_delete: 'Producer removed', shift: 'Producer schedule changed', event_open: 'Booking opened', event_locked: 'Booking paused', agent_save: 'Slam panel changed', checkin: 'Writer checked in', release: 'Pitch taken off the schedule', move: 'Pitch moved', not_happened: 'Pitch marked as not taking place', agent_paid: 'Agent’s pay for a pitch changed', place: 'Writer given a new time', cancel_agent: 'Agent cancelled', cancel_times: 'Some of an agent’s times cancelled', reopen_times: 'Agent’s times reopened', refunded: 'Marked refunded', feedback_assign: 'Written feedback assigned', paperwork: 'Paperwork updated', payment: 'Payment recorded', payment_undo: 'Payment removed', review_done: 'Purchase marked sorted', mail_again: 'Email sent again' };

  // ---- schedule -------------------------------------------------------------------------------
  function schedRows() {
    return D().schedule.filter(function (b) {
      if (dayOf(b.t) !== F.day) return false;
      if (!F.who) return true;
      return (F.who.charAt(0) === 'p' ? b.producer : b.agent) === F.who.slice(2);
    });
  }
  function booking(b, byAgent) {
    var e = ev(), who = pname(b.producer), shown = F.all || F.open[b.id], live = e.test || e.over || dayOf(Date.now()) >= e.day1, fut = new Date(b.t) > Date.now(), sel = function (s) { return ' aria-pressed="' + (b.checkin === s) + '"'; };
    var h = '<div class="pda-srow pda-sr4" data-row="' + esc(b.id) + '"><div class="pda-tcol"><b>' + esc(clock(b.t)) + '</b><span class="pda-muted">' + esc(clock(b.t, PT)) + ' PT</span></div><div>' + (byAgent ? '' : '<b>' + esc(b.agent_name) + '</b>' + (live && (agent(b.agent) || {}).phone ? '<br><span class="pda-small">' + tel(agent(b.agent).phone) + '</span>' : '') + '<br><span class="pda-small ' + (who ? 'pda-muted">' + esc(who) : 'pda-miss">No producer yet') + '</span>') +
      (byAgent ? '<b>' + esc(b.name || 'No name yet') + '</b><br><span class="pda-small">' + mailto(b.email) + '</span><br><span class="pda-small ' + (who ? 'pda-muted">' + esc(who) : 'pda-miss">No producer yet') + '</span>' : '') + '</div><div>' + (byAgent ? '' : '<b>' + esc(b.name || 'No name yet') + '</b> <span class="pda-small">' + mailto(b.email) + '</span><br>') +
      (b.book ? '<i>' + esc(b.book) + '</i>' + (b.genre ? ' <span class="pda-small pda-muted">' + esc(b.genre) + '</span>' : '') : '<span class="pda-miss pda-small">No book chosen</span>') + '<div style="margin-top:4px">' + badges(b) + '</div>' +
      (b.preread ? '<div class="pda-small">' + files(b) + '</div>' : '') +
      (F.all ? '' : '<div class="pda-small pda-noprint" style="margin-top:4px">' + link('packet', shown ? 'Hide packet' : 'Read packet', id(b.id) + ' aria-expanded="' + !!shown + '"') + '</div>') + (shown ? '<div class="pda-files pda-pk">' + bookPkt(b.w || {}) + field('Bio', (b.w || {}).bio) + '</div>' : '') +
      (X.S.move === b.id ? mover(b) : '') + (F.why === b.id ? whyNot(b) : '') + '</div><div class="pda-noprint pda-acts">' +
      (live ? '<span class="pda-seg">' + btn('checkin', 'Here', id(b.id) + ' data-v="here"' + sel('here'), 'pda-sb') + btn('checkin', 'Didn’t join', id(b.id) + ' data-v="no_show"' + sel('no_show'), 'pda-sb pda-sb-r') + '</span>' : '') +
      (b.scored ? '<span class="pda-small pda-ok">Scored</span>' : e.over && b.checkin !== 'no_show' ? '<span class="pda-small pda-miss">No scorecard</span>' : '') +
      (fut ? '<span>' + link('moving', X.S.move === b.id ? 'Close' : 'Move', id(b.id)) + ' &nbsp; ' + link('release', 'Take off', id(b.id), 1) + '<br>' + link('cut_one', 'Agent can’t make it', id(b.id), 1) + '</span>' : live && !e.over && !b.scored ? '<span>' + link('moving', X.S.move === b.id ? 'Close' : 'Move', id(b.id)) + (b.checkin === 'no_show' ? '' : ' &nbsp; ' + link('missed', F.why === b.id ? 'Close' : 'It didn’t happen', id(b.id), 1)) + '</span>' : '') + '</div></div>';
    return h;
  }
  // Agents are paid unless they're the one who didn't show up (Anna, Dec 22 2026).
  function whyNot(b) {
    return '<div class="pda-files pda-noprint"><b>Why didn’t it happen?</b><p class="pda-small" style="margin:4px 0 10px">Either way, the writer goes on your list for a new time, and we email them. They can also choose a refund.</p><div class="pda-actions">' +
      btn('why', esc(b.agent_name) + ' didn’t show up (not paid)', id(b.id) + ' data-v=""') + btn('why', 'It was on us or the writer (agent is paid)', id(b.id) + ' data-v="1"') + '</div>' +
      '<p class="pda-small pda-muted" style="margin:10px 0 0">If the writer never joined, use “Didn’t join” instead: the agent is paid, and the writer doesn’t get a refund. If ' + esc(b.agent_name) + ' can still fit them in, use Move.</p></div>';
  }
  function mover(b, place) { // place: a cancelled pitch that needs a new time
    var by = {}, same = !place && Date.parse(b.t) <= Date.now() && b.checkin !== 'no_show'; // a pitch that failed: this agent only
    D().free.forEach(function (s) { if (same && s.agent !== b.agent || SCTimes.isSwitch(Date.parse(s.t))) return; (by[s.agent] = by[s.agent] || []).push(s); });
    var opts = Object.keys(by).sort(function (x, y) { return x === b.agent ? -1 : y === b.agent ? 1 : 0; }).map(function (k) { return '<optgroup label="' + esc((agent(k) || {}).name) + '">' + by[k].slice().sort(function (x, y) { return x.sch - y.sch || x.brk - y.brk; }).map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(when(s.t)) + (s.brk ? ' (everyone’s break, ask their producer first)' : s.sch ? ' (held for scholarships)' : '') + '</option>'; }).join('') + '</optgroup>'; }).join('');
    return '<div class="pda-files pda-noprint">' + (opts ? '<label class="pda-lbl" for="sk-slot">New time</label><select class="pda-in" id="sk-slot"><option value="">Choose a time…</option>' + opts + '</select><div class="pda-actions" style="margin-top:10px">' + btn(place ? 'place' : 'move', place ? 'Book this time' : 'Move this pitch', id(b.id), 'pda-btn pda-gold pda-sm') + '</div><p class="pda-small pda-muted" style="margin:8px 0 0">We email the writer their new schedule. If their packet is already with the old agent, the new agent sees it right away.</p>' : same ? esc(b.agent_name) + ' has no open times left.' : 'No open times left at this Pitch Day.') + (same ? '<p class="pda-small pda-muted" style="margin:8px 0 0">For a different agent, choose “It didn’t happen” first.</p>' : '') + '</div>';
  }
  function stranded() {
    var l = ev().over ? [] : D().stranded; if (!l.length) return '';
    return card('Find these writers a new time', 'Their pitch was cancelled, and they’re in My Pitch Days waiting to hear. Choose a time and we email it to them. Their Zoom link shows in My Pitch Days. A writer who asks for a refund or keeps the credit drops off this list.', l.map(function (b) {
      return '<div class="pda-row2" style="display:block"><div class="pda-apph"><div><b>' + esc(b.name || b.email) + '</b> <span class="pda-small">' + mailto(b.email) + '</span><div class="pda-small pda-muted">Was with ' + esc(b.agent_name) + ', ' + esc(when(b.t)) + (b.book ? ' · <i>' + esc(b.book) + '</i>' : '') + '</div><div>' + badges(b) + '</div></div>' + btn('moving', X.S.move === b.id ? 'Close' : 'Choose a time', id(b.id)) + '</div>' + (X.S.move === b.id ? mover(b, 1) : '') + '</div>';
    }).join(''), 'pda-noprint');
  }
  function schedule() {
    var d = D(), e = ev(), days = [e.day1, e.day2];
    if (days.indexOf(F.day) < 0) F.day = dayOf(Date.now()) === e.day2 ? e.day2 : e.day1;
    var rows = schedRows(), booked = d.agents.filter(function (a) { return a.pay.pitches; });
    var h = stranded() + '<div class="pda-card"><div class="pda-dtabs pda-noprint">' + days.map(function (x) { var n = d.schedule.filter(function (b) { return dayOf(b.t) === x; }).length; return '<button type="button" class="pda-dtab" data-sk="day" data-id="' + x + '" aria-selected="' + (x === F.day) + '">' + esc(dayName(x)) + '<small>' + pl(n, 'pitch', 'pitches') + '</small></button>'; }).join('') + '</div>' +
      '<h2 style="font-size:28px">' + esc(dayName(F.day)) + '</h2><div class="pda-sel pda-noprint"><label class="pda-inl">Group by <select class="pda-in" data-skf="by"><option value="time"' + (F.by === 'time' ? ' selected' : '') + '>Time</option><option value="agent"' + (F.by === 'agent' ? ' selected' : '') + '>Agent</option></select></label><label class="pda-inl">Show <select class="pda-in" data-skf="who"><option value="">Everyone</option>' +
      (d.producers.length ? '<optgroup label="Producer">' + d.producers.map(function (p) { return '<option value="p:' + esc(p.id) + '"' + (F.who === 'p:' + p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</optgroup>' : '') + '<optgroup label="Agent">' + booked.map(function (a) { return '<option value="a:' + esc(a.id) + '"' + (F.who === 'a:' + a.id ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join('') + '</optgroup></select></label>' + '<label class="pda-inl"><input type="checkbox" data-skf="all"' + (F.all ? ' checked' : '') + '> Show writer packets</label>' + btn('csv', 'Download spreadsheet') + btn('print', 'Print') + '</div>';
    var here = rows.filter(function (b) { return b.checkin === 'here'; }).length, no = rows.filter(function (b) { return b.checkin === 'no_show'; }).length;
    h += '<p class="pda-small pda-muted" style="margin:10px 0 0!important">' + pl(rows.length, 'pitch', 'pitches') + (here || no ? ' · ' + here + ' here · ' + no + ' didn’t join' : '') + '. Writers arrive at their start time for the green room, then get up to 10 minutes with the agent.' + (F.day === e.day2 ? ' No pitches from 11:45 AM to 1:15 PM Eastern, during the Slam.' : '') + (F.all ? ' ' + packetNote() : '') + '</p>';
    if (!rows.length) return h + none('No pitches booked for this day' + (F.who ? ' with this filter' : ' yet') + '.') + '</div>';
    var groups = [], at = {};
    rows.forEach(function (b) { var k = F.by === 'agent' ? b.agent_name : b.t; if (!at[k]) groups.push(at[k] = { k: k, r: [], a: b.agent }); at[k].r.push(b); });
    var pauses = F.by === 'agent' ? [] : breaksOn(F.day), upto = function (t) { // breaks that start before the next pitch
      var o = ''; while (pauses.length && pauses[0].a < t) { var p = pauses.shift(); if (seen) o += '<div class="pda-pause"><b>' + esc(clock(p.a)) + '</b><span>' + p.text + '</span></div>'; } return o;
    }, seen = 0;
    if (F.by === 'agent') groups.sort(function (x, y) { return x.k < y.k ? -1 : 1; });
    return h + groups.map(function (g) {
      var gap = F.by === 'agent' ? '' : upto(Date.parse(g.k)); seen = 1;
      var ps = uniq(g.r.map(function (b) { return pname(b.producer); })).join(', ');
      return gap + '<div class="pda-grp">' + (F.by === 'agent' ? '<h3 style="font-size:23px;margin-top:20px">' + esc(g.k) + ' <span class="pda-small pda-muted" style="font-family:Lato,sans-serif">' + pl(g.r.length, 'pitch', 'pitches') + ' · ' + (esc(ps) || 'no producer yet') + ((agent(g.a) || {}).phone ? ' · ' + tel(agent(g.a).phone) : '') + '</span></h3>' : '') + g.r.map(function (b) { return booking(b, F.by === 'agent'); }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function ptAt(day, h) { // h:00 Pacific that day, in ms (h is never near a clock change)
    var g = Date.parse(day + 'T12:00:00Z'), off = +new Date(g).toLocaleString('en-US', { timeZone: PT, hour: 'numeric', hourCycle: 'h23' }) - 12;
    return g + (h - 12 - off) * 36e5;
  }
  function breaksOn(day) {
    var e = ev(), s = day === e.day2 && e.slam_start ? Date.parse(e.slam_start) : 0, end = function (t) { return 'Pitches start again at ' + esc(clock(t)) + '.'; };
    var l = SCTimes.ofDay(function (h) { return ptAt(day, h); }).filter(function (b) { return !(s && b[0] >= s - 9e5 && b[0] < s + 45e5); }).map(function (b) { return { a: b[0], text: (SCTimes.isSwitch(b[0]) ? '<b>Producers switch.</b> ' : 'Break for everyone. ') + end(b[1]) }; });
    if (s) l.push({ a: s - 9e5, text: 'First Pages Slam, no pitches. ' + end(s + 45e5) });
    return l.sort(function (x, y) { return x.a - y.a; });
  }
  function csv() {
    var q = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    var out = [['Date', 'Eastern', 'Pacific', 'Agent', 'Agent phone', 'Producer', 'Zoom link', 'Writer', 'Email', 'Book', 'Genre', 'Word count', 'Logline', 'Comps', 'Bio', 'Live Pre-Read', 'Files in', 'True beginner', 'Back-to-back', 'Scholarship', 'Joined', 'Scored']].concat(D().schedule.map(function (b) {
      return [dayOf(b.t), clock(b.t), clock(b.t, PT), b.agent_name, (agent(b.agent) || {}).phone, pname(b.producer), (prod(b.producer) || {}).zoom_url, b.name, b.email, b.book, b.genre, b.words, (b.w || {}).logline, (b.w || {}).comps, (b.w || {}).bio, b.preread ? 'Yes' : '', b.pre_missed ? 'Dropped, none sent' : b.preread ? b.files.length + ' of 2' : '', b.beginner ? 'Yes' : '', b.purpose === 'book2' ? 'Second book' : b.purpose === 'talk' ? 'More time' : '', b.scholarship ? 'Yes' : '', b.checkin === 'here' ? 'Yes' : b.checkin === 'no_show' ? 'No' : '', b.scored ? 'Yes' : ''];
    }));
    var u = URL.createObjectURL(new Blob(['\ufeff' + out.map(function (r) { return r.map(q).join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
    a.href = u; a.download = 'pitch-day-' + ev().id + '-schedule.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }

  // ---- producers ------------------------------------------------------------------------------
  var HUE = ['#18656E', '#B58653', '#6B3F4F', '#2F4F6B', '#417D6B', '#9B4A3C', '#5B5B9B', '#7A7A2E'];
  function hue(i) { var l = D().producers, n = l.indexOf(prod(i)); return n < 0 ? 'transparent' : HUE[n % HUE.length]; }
  function hourName(t) { return f(t, ET, { hour: 'numeric' }); }
  // StoryCraft's Zooms, named A, B, C in the order they were first used. Two producers with the same link take turns in it.
  function zooms() { var l = []; D().producers.forEach(function (p) { if (p.zoom_url && !l.some(function (z) { return z.url === p.zoom_url; })) l.push({ url: p.zoom_url, info: p.zoom_info, name: 'Zoom ' + String.fromCharCode(65 + l.length) }); }); return l; }
  function zoomOf(i) { var u = (prod(i) || {}).zoom_url; return zooms().filter(function (z) { return z.url === u; })[0]; }
  function room(i) { return (prod(i) || {}).zoom_url || i; } // same room = same link, whoever is running it
  function clashes(day) { // things that would go wrong on the day
    var d = D(), out = [], load = {}, inZoom = {};
    d.hours.forEach(function (h) { var z = h.producer && zoomOf(h.producer); if (z && (!day || dayOf(h.hour) === day)) { var k = z.name + '|' + h.hour, o = inZoom[k] = inZoom[k] || { z: z, hour: h.hour, p: [] }; if (o.p.indexOf(h.producer) < 0) o.p.push(h.producer); } });
    var both = {}; Object.keys(inZoom).forEach(function (k) { var o = inZoom[k]; if (o.p.length > 1) { var n = o.z.name + '|' + o.p.slice().sort().join(); if (!both[n] || new Date(o.hour) < new Date(both[n].hour)) both[n] = o; } });
    Object.keys(both).forEach(function (k) { var o = both[k]; out.push('<b>' + o.p.map(function (i) { return esc(pname(i)); }).join('</b> and <b>') + '</b> are both running ' + o.z.name + ' at ' + esc(when(o.hour)) + '. Give one of them a different Zoom link.'); });
    d.agents.forEach(function (a) { // an agent whose link changes partway through a day
      var l = d.hours.filter(function (h) { return h.agent === a.id && h.producer && zoomOf(h.producer) && (!day || dayOf(h.hour) === day); }).sort(function (x, y) { return new Date(x.hour) - new Date(y.hour); });
      l.forEach(function (h, i) { var q = l[i - 1]; if (q && dayOf(q.hour) === dayOf(h.hour) && room(q.producer) !== room(h.producer)) { var b = SCTimes.breakAt(Date.parse(h.hour)); out.push('<b>' + esc(a.name) + '</b> moves from ' + zoomOf(q.producer).name + ' to ' + zoomOf(h.producer).name + ' at ' + esc(when(b ? b[1] : h.hour)) + ', when ' + esc(pname(h.producer)) + ' takes over. To keep them in one Zoom, choose a producer who has the ' + zoomOf(q.producer).name + ' link.'); } });
    });
    d.hours.forEach(function (h) { if (h.producer) { var k = h.producer + '|' + h.hour; (load[k] = load[k] || []).push(h); } });
    Object.keys(load).forEach(function (k) { var l = load[k]; if (l.length > 4 && (!day || dayOf(l[0].hour) === day)) out.push('<b>' + esc(pname(l[0].producer)) + '</b> has ' + l.length + ' agents at ' + esc(when(l[0].hour)) + '. We planned for up to 4.'); });
    d.schedule.forEach(function (b) { // same writer and agent, back-to-back, across a change of producer
      if (day && dayOf(b.t) !== day) return;
      var n = d.schedule.filter(function (x) { return x.writer === b.writer && x.agent === b.agent && new Date(x.t) - new Date(b.t) === 9e5; })[0];
      if (n && b.producer && n.producer && room(n.producer) !== room(b.producer)) out.push('<b>' + esc(b.name || b.email) + '</b> has back-to-back times with ' + esc(b.agent_name) + ', and the Zoom link changes in the middle, at ' + esc(when(n.t)) + '.');
      d.schedule.forEach(function (x) { // two agents in a row, in two producers' rooms, with no time in between
        if (x.writer === b.writer && x.agent !== b.agent && new Date(x.t) - new Date(b.t) === 9e5 && b.producer && x.producer && room(x.producer) !== room(b.producer)) out.push('<b>' + esc(b.name || b.email) + '</b> finishes with ' + esc(b.agent_name) + ' right when they start with ' + esc(x.agent_name) + ', at ' + esc(when(x.t)) + ', in a different Zoom. Tell ' + esc(pname(x.producer)) + ' they may be a minute late.');
      });
    });
    d.producers.forEach(function (p) { // more than half a day, which means working through the switch
      var hs = uniq(d.hours.filter(function (x) { return x.producer === p.id && (!day || dayOf(x.hour) === day); }).map(function (x) { return x.hour; })).map(function (x) { return +new Date(x); }).sort(function (a, b) { return a - b; }), from = null, n = 0;
      hs.concat([Infinity]).forEach(function (t, i) { if (i && t - hs[i - 1] === 36e5) n++; else { if (n > 6) out.push('<b>' + esc(p.name) + '</b> has ' + n + ' hours in a row from ' + esc(when(from)) + ', straight through the 4:00 switch. Give the morning or the afternoon to someone else.'); from = t; n = 1; } });
    });
    return out;
  }
  function spans(l) { // hours in a row, as text
    var out = [], s, p; l.map(function (h) { return +new Date(h); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, b) { return a - b; }).forEach(function (t) { if (p && t - p === 36e5) p = t; else { if (s) out.push([s, p]); s = p = t; } }); if (s) out.push([s, p]);
    return out.map(function (x) { var b = SCTimes.breakAt(x[0]); return (b ? clock(b[1]) : hourName(x[0])) + ' to ' + hourName(x[1] + 36e5); }).join(', ');
  }
  function prodForm(p) {
    var fld = function (k, l, v, x) { return '<div class="pda-f"><label for="sk-p-' + k + '">' + l + '</label><input class="pda-in" id="sk-p-' + k + '" value="' + esc(v) + '"' + (x || '') + '></div>'; };
    var zs = zooms(), pick = zs.length ? '<div class="pda-f"><label for="sk-p-zoom">StoryCraft Zoom</label><select class="pda-in" id="sk-p-zoom" data-skf="p-zoom"><option value="">' + (p.zoom_url ? 'Another link' : 'A new link') + '</option>' + zs.map(function (z, i) { return '<option value="' + i + '"' + (z.url === p.zoom_url ? ' selected' : '') + '>' + z.name + (function (n) { return n ? ', with ' + esc(n) : ' (now)'; })(D().producers.filter(function (x) { return x.zoom_url === z.url && x.id !== p.id; }).map(function (x) { return x.name; }).join(' and ')) + '</option>'; }).join('') + '</select></div>' : '';
    return '<div class="pda-files" style="padding:16px"><div class="pda-row">' + fld('name', 'Name', p.name, ' maxlength="80"') + fld('email', 'Email <small>(optional, for your records)</small>', p.email, ' type="email"') + '</div>' + pick + '<div class="pda-row">' + fld('url', 'StoryCraft Zoom link <small>(you can add it later)</small>', p.zoom_url, ' type="url" placeholder="https://"') + fld('info', 'Meeting ID and passcode <small>(optional)</small>', p.zoom_info) + '</div><div class="pda-actions">' + btn('prod_save', p.id ? 'Save' : 'Add producer', id(p.id || ''), 'pda-btn pda-gold pda-sm') + link('prod_edit', 'Cancel', id('')) + (p.id ? link('prod_delete', 'Remove producer', id(p.id), 1) : '') + '</div></div>';
  }
  function producers() {
    var d = D(), e = ev(), days = [e.day1, e.day2]; if (days.indexOf(F.day) < 0) F.day = e.day1;
    var h = card('Producers', 'Producers run StoryCraft’s Zooms. Give the morning and afternoon producers of a room the same link, and agents and writers stay in one Zoom all day. Everyone gets their link by email 2 days before, and in their portals from then on. If it changes after that, only the people affected get a new email.',
      (d.producers.length ? d.producers.map(function (p) {
        if (F.ed === p.id) return prodForm(p);
        return '<div class="pda-row2"><div><span class="pda-dot" style="background:' + hue(p.id) + '"></span><b>' + esc(p.name) + '</b>' + (p.email ? ' <span class="pda-small">' + mailto(p.email) + '</span>' : '') + '<div class="pda-small">' + (p.zoom_url ? '<b>' + zoomOf(p.id).name + '</b> <a href="' + esc(p.zoom_url) + '" target="_blank" rel="noopener">' + esc(p.zoom_url) + '</a>' + (p.zoom_info ? '<br><span class="pda-muted">' + esc(p.zoom_info) + '</span>' : '') : '<span class="pda-miss">No Zoom link yet</span>') + '</div></div>' + link('prod_edit', 'Edit', id(p.id)) + '</div>';
      }).join('') : none('No producers yet. Add the first one, then assign agents below.')) + (F.ed === 'new' ? prodForm({}) : '<div class="pda-actions" style="margin-top:14px">' + btn('prod_edit', 'Add a producer', id('new'), 'pda-btn pda-gold pda-sm') + '</div>'));

    var hrs = d.hours.filter(function (x) { return dayOf(x.hour) === F.day; }), cols = uniq(hrs.map(function (x) { return x.hour; })).sort(function (a, b) { return new Date(a) - new Date(b); });
    var ags = d.agents.filter(function (a) { return hrs.some(function (x) { return x.agent === a.id; }); });
    var opts = function (cur, blank) { return '<option value="">' + blank + '</option>' + d.producers.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === cur ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join(''); };
    var firstPm = cols.filter(function (c) { return SCTimes.afternoon(Date.parse(c)); })[0], sw = function (c) { return c === firstPm ? ' class="pda-switch"' : ''; };
    var brkOf = function (c) { var b = SCTimes.breakAt(Date.parse(c)), s = F.day === e.day2 && Date.parse(e.slam_start); return b && !(s && b[0] >= s && b[0] < s + 45e5) ? '<span class="pda-brkt">' + (SCTimes.isSwitch(b[0]) ? 'switch' : 'break') + ' to ' + esc(clock(b[1]).replace(/ [AP]M$/, '')) + '</span>' : ''; };
    h += '<div class="pda-card"><h2 style="font-size:28px">Who runs whose room</h2><p class="pda-small pda-muted" style="margin:4px 0 12px">Choose a morning and an afternoon producer for each agent. They switch during the 4:00 to 4:30 PM break, when nobody is pitching. If someone steps in for part of a shift, change just those hours. Times are Eastern, and each change saves right away.</p><div class="pda-dtabs">' + days.map(function (x) { return '<button type="button" class="pda-dtab" data-sk="day" data-id="' + x + '" aria-selected="' + (x === F.day) + '">' + esc(dayName(x)) + '</button>'; }).join('') + '</div>';
    if (!d.producers.length) h += none('Add a producer first.');
    else if (!ags.length) h += none('No confirmed agents are taking pitches this day yet.');
    else {
      h += '<div class="pda-scroll"><table class="pda-tbl pda-left pda-board"><tr><th>Agent</th><th>Morning<br><span class="pda-muted" style="font-weight:400">until 4:00</span></th><th>Afternoon<br><span class="pda-muted" style="font-weight:400">from 4:30</span></th>' + cols.map(function (c) { return '<th' + sw(c) + '>' + esc(hourName(c)) + '<br><span class="pda-muted" style="font-weight:400">' + esc(f(c, PT, { hour: 'numeric' })) + ' PT</span>' + brkOf(c) + '</th>'; }).join('') + '</tr>' + ags.map(function (a) {
        var mine = hrs.filter(function (x) { return x.agent === a.id; });
        return '<tr><td><b>' + esc(a.name) + '</b><br><span class="pda-small pda-muted">' + mine.reduce(function (s, x) { return s + x.booked; }, 0) + ' booked</span></td>' + ['am', 'pm'].map(function (k) {
          var ps = mine.filter(function (x) { return SCTimes.afternoon(Date.parse(x.hour)) === (k === 'pm'); }).map(function (x) { return x.producer || ''; }), same = ps.every(function (p) { return p === ps[0]; });
          return ps.length ? '<td><select class="pda-in" data-skf="shift-part" data-part="' + k + '" data-id="' + esc(a.id) + '" aria-label="' + (k === 'am' ? 'Morning' : 'Afternoon') + ' producer for ' + esc(a.name) + '">' + (same ? '' : '<option value="-" selected>Changes by hour</option>') + opts(same ? ps[0] : null, 'No one yet') + '</select></td>' : '<td class="pda-off">Not pitching</td>';
        }).join('') + cols.map(function (c) {
          var x = mine.filter(function (y) { return y.hour === c; })[0]; if (!x) return '<td class="pda-off' + (sw(c) ? ' pda-switch' : '') + '">–</td>';
          return '<td' + sw(c) + ' style="box-shadow:inset 0 4px 0 ' + hue(x.producer) + '"><select class="pda-in" data-skf="shift-hour" data-id="' + esc(a.id) + '" data-hour="' + esc(c) + '" aria-label="Producer for ' + esc(a.name) + ' at ' + esc(hourName(c)) + '">' + opts(x.producer, '–') + '</select><span class="pda-small ' + (x.booked && !x.producer ? 'pda-miss' : 'pda-muted') + '">' + (x.booked ? x.booked + ' booked' : 'open') + '</span></td>';
        }).join('') + '</tr>';
      }).join('') + '</table></div>';
      var c = clashes(F.day); if (c.length) h += '<div class="pda-lab" style="margin-top:14px">Check these</div><ul class="pda-need">' + c.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ul>';
    }
    h += '</div>';
    if (d.producers.length) h += card('Each producer’s schedule', 'Open one to see it writer by writer, then print it or download it for them.', d.producers.map(function (p) {
      return '<div class="pda-row2"><div><span class="pda-dot" style="background:' + hue(p.id) + '"></span><b>' + esc(p.name) + '</b>' + days.map(function (x) {
        var l = d.hours.filter(function (y) { return y.producer === p.id && dayOf(y.hour) === x; }); if (!l.length) return '<div class="pda-small pda-muted">' + esc(dayName(x, { weekday: 'long' })) + ': not scheduled</div>';
        var n = d.schedule.filter(function (b) { return b.producer === p.id && dayOf(b.t) === x; }).length;
        return '<div class="pda-small"><b>' + esc(dayName(x, { weekday: 'long' })) + ':</b> ' + esc(spans(l.map(function (y) { return y.hour; }))) + ' ET · ' + esc(uniq(l.map(function (y) { return (agent(y.agent) || {}).name; })).join(', ')) + ' · ' + pl(n, 'pitch', 'pitches') + ' ' + link('prod_sched', 'Open', id(p.id) + ' data-day="' + x + '"') + '</div>';
      }).join('') + '</div></div>';
    }).join(''));
    return h;
  }

  // ---- cancelling some of an agent's times ----------------------------------------------------
  var cut = null; // { ev, id, times: [{t, s, name, email, preread, scholarship}], sel: { t: true } }
  function cutOf(i) { return cut && cut.ev === X.S.event && cut.id === i ? cut : null; }
  function cutPicked() { return cut.times.filter(function (x) { return cut.sel[x.t]; }); }
  function cutCan(x) { return x.s === 'booked' || x.s === 'open' || x.s === 'held'; }
  function cutWords(l) {
    var n = l.filter(function (x) { return x.s === 'booked'; }).length, o = l.length - n;
    return [n ? pl(n, 'booked pitch', 'booked pitches') : '', o ? pl(o, 'open time') : ''].filter(Boolean).join(' and ');
  }
  function cutLoad(i) {
    var c = cut = { ev: X.S.event, id: i, times: null, sel: {} }; X.render();
    X.api('agent_times', { event: X.S.event, agent: i }, 'staff').then(function (d) {
      if (cut !== c) return;
      if (!d.ok) { cut = null; X.toast(X.errText(d)); return X.render(); }
      c.times = d.times; X.render();
    });
  }
  function cutHtml(a) {
    var c = cutOf(a.id); if (!c) return '';
    if (!c.times) return '<div class="pda-files">Loading their times…</div>';
    var days = uniq(c.times.map(function (x) { return dayOf(x.t); })), l = cutPicked(), first = a.name.split(' ')[0];
    var chip = function (x) {
      var t = esc(clock(x.t).replace(/ [AP]M$/, ''));
      if (x.s === 'break') return '<span class="pda-ct pda-ct-off">' + t + ' <small>Break</small></span>';
      if (x.s === 'closed') return btn('cut_open', t + ' <small>Closed. Reopen?</small>', id(x.t), 'pda-ct pda-ct-off');
      return btn('cut_t', t + ' <small>' + (x.s === 'booked' ? esc(x.name || x.email) : x.s === 'held' ? 'Someone is checking out' : 'Open') + '</small>', id(x.t) + ' aria-pressed="' + !!c.sel[x.t] + '"', 'pda-ct' + (x.s === 'booked' ? ' pda-ct-b' : ''));
    };
    var all = function (m) { return m.length && m.every(function (x) { return c.sel[x.t]; }); };
    return '<div class="pda-files pda-cut"><b>Which times can’t ' + esc(first) + ' make?</b><p class="pda-small pda-muted" style="margin:2px 0 0">Tap single times, an hour, or a whole day. ' + esc(first) + ' stays on the Pitch Day for everything else. Times are Eastern.</p>' +
      (days.length ? days.map(function (dy) {
        var m = c.times.filter(function (x) { return dayOf(x.t) === dy; }), hrs = uniq(m.map(function (x) { return hourName(x.t); })), can = m.filter(cutCan);
        return '<div class="pda-cd"><b>' + esc(dayName(dy, { weekday: 'long', month: 'short', day: 'numeric' })) + '</b>' + (can.length ? btn('cut_day', all(can) ? 'Clear the day' : 'Whole day', ' data-v="' + dy + '"') : '') + '</div>' + hrs.map(function (hh) {
          var k = m.filter(function (x) { return hourName(x.t) === hh; }), kc = k.filter(cutCan);
          return '<div class="pda-ch">' + (kc.length ? btn('cut_hour', esc(hh), ' data-v="' + dy + '|' + esc(hh) + '" aria-pressed="' + all(kc) + '" aria-label="All of ' + esc(hh) + '"', 'pda-ct pda-ct-h') : '<span class="pda-ct pda-ct-h pda-ct-off">' + esc(hh) + '</span>') + '<div>' + k.map(chip).join('') + '</div></div>';
        }).join('');
      }).join('') : '<p>No times left ahead of them.</p>') +
      (l.length ? '<div class="pda-actions" style="margin-top:14px"><button type="button" class="pda-btn pda-gold pda-sm" data-sk="cut_go"' + id(a.id) + '>Cancel ' + cutWords(l) + '</button>' + link('cut_clear', 'Clear', '') + '</div>' : '') + '</div>';
  }

  // ---- agents ---------------------------------------------------------------------------------
  function agents() {
    var d = D(), e = ev(), day = X.S.data.day, info = {}, word = { pending: 'Waiting', confirmed: 'Confirmed', cancelled: 'Cancelled' };
    day.agents.forEach(function (g) { info[g.id] = g; });
    var list = d.agents.slice().sort(function (a, b) { return (b.status === 'pending') - (a.status === 'pending') || (a.status === 'cancelled') - (b.status === 'cancelled'); });
    var h = card('Agents', 'Confirming emails the agent. Writers see an agent only after you confirm them' + (e.status === 'draft' ? ' <b>and booking opens</b>' : '') + '.' + (e.test && X.S.data.test_url ? ' Until then, confirmed agents show on the <a href="' + esc(X.S.data.test_url) + '" target="_blank" rel="noopener">test version of the Pitch Days page</a>.' : '') + ' An agent you’ve confirmed once is confirmed automatically for Pitch Days they add later.', list.length ? list.map(function (a) {
      var g = info[a.id] || {}, x = a.extras || {}, on = a.status !== 'cancelled';
      return '<div class="pda-ag"><div class="pda-apph"><div><b style="font-size:18px">' + esc(a.name) + '</b>' + (a.agency ? ' · ' + esc(a.agency) : '') + ' ' + pill(a.status, word[a.status] || esc(a.status)) + '<div class="pda-small">' + mailto(a.email) + (a.phone ? ' · ' + tel(a.phone) : '') + '</div></div>' + (a.status === 'pending' ? '<button type="button" class="pda-btn pda-gold pda-sm" data-agent="' + esc(a.id) + '">Confirm</button>' : '') + '</div>' +
        '<div class="pda-small pda-muted" style="margin-top:6px">' + pl(a.pay.pitches, 'pitch', 'pitches') + ' booked · ' + a.open + ' more can be booked' + (day.packets_open && g.writers ? ' · ' + g.scored + ' of ' + pl(g.writers, 'writer') + ' scored' : '') + (a.beginners ? ' · takes true beginners' : '') + (a.preread ? ' · takes Live Pre-Reads' : '') + (a.donates ? ' · donates scholarship fees' : '') + '</div>' +
        '<div style="margin-top:6px">' + (x.slam ? tag('Offered: Slam panel') : '') + (x.written_query ? tag('Offered: query letter notes') : '') + (x.written_pages ? tag('Offered: first pages notes') : '') + '</div>' +
        (on ? '<div class="pda-sel"><span>Producer: ' + (esc(uniq(d.hours.filter(function (x) { return x.agent === a.id; }).map(function (x) { return pname(x.producer); })).join(', ')) || 'no one yet') + ' ' + go('producers', 'Change') + '</span><label class="pda-inl"><input type="checkbox" data-skf="panel" data-id="' + esc(a.id) + '"' + (a.panel ? ' checked' : '') + '> On the Slam panel</label>' + (a.status === 'pending' ? link('cancel_agent', 'Turn down', id(a.id), 1) : link('cut', cutOf(a.id) ? 'Close' : 'Cancel some pitches or hours', id(a.id) + ' aria-expanded="' + !!cutOf(a.id) + '"', 1) + link('cancel_agent', 'Take off the whole Pitch Day', id(a.id), 1)) + '</div>' + cutHtml(a) : '') + '</div>';
    }).join('') : none('No agents have signed up for this Pitch Day yet.'));
    if (e.test) h += card('Test tools', '', '<div class="pda-actions" style="margin-top:10px"><button type="button" class="pda-btn pda-line pda-sm" data-a="packets">' + (day.packets_early ? 'Close packets again' : 'Open writer packets now') + '</button><span class="pda-small pda-muted">' + (day.packets_early ? 'Agents see packets and can score pitches now, and writers can’t change the book on a pitch. A Pitch Report goes out a minute or two after every agent has scored that writer.' : 'This opens packets to the agents themselves, so you can test their portal, scorecards, and Pitch Reports. To read packets without opening them, use the Writers or Schedule tab.') + '</span></div>');
    if (d.interest.length) h += card('Waiting to hear', 'People who asked for an email. “Agents announced” goes out when you open booking. Waitlist emails go out when that agent has a time again.', table(['Email', 'Waiting for', 'Asked', 'Emailed'], d.interest.map(function (i) { return tr([mailto(i.email), i.agent ? 'A time with ' + esc(i.agent) : 'Agents announced', esc(short(i.at)), i.notified_at ? esc(short(i.notified_at)) : 'Not yet']); })));
    return h;
  }

  // ---- writers --------------------------------------------------------------------------------
  function missing(w) { return (w.pitches && !w.bio) || w.no_book || w.no_files || w.no_page; }
  function writerPkt(w) {
    var bs = D().schedule.filter(function (b) { return b.writer === w.id; }), pre = bs.filter(function (b) { return b.preread; }), nob = bs.filter(function (b) { return !b.book; });
    var at = function (l) { return l.map(function (b) { return esc(b.agent_name || b.agent) + ', ' + esc(when(b.t)); }).join('<br>'); };
    return '<div class="pda-files pda-pk" style="margin-top:0">' + field('Bio', w.bio_text) + (w.books.length ? w.books.map(function (k) {
      return '<div style="border-top:1px solid var(--line);padding-top:12px;margin-top:6px">' + bookPkt(k) + '<div class="pda-lab">Pitching to</div><p style="margin:2px 0 8px">' + ([k.at.length ? at(k.at) : '', k.slam ? 'First Pages Slam' : ''].filter(Boolean).join('<br>') || '<span class="pda-muted">Not used at this Pitch Day</span>') + '</p></div>';
    }).join('') : field('Books', '')) + (nob.length ? '<div class="pda-lab">No book chosen for</div><p style="margin:2px 0 8px">' + at(nob) + '</p>' : '') + pre.map(function (b) { return '<div class="pda-lab">Live Pre-Read with ' + esc(b.agent_name) + '</div><p style="margin:2px 0 8px">' + files(b) + '</p>'; }).join('') + '</div>';
  }
  function writers() {
    var d = D(), q = F.q.toLowerCase(), l = d.writers.filter(function (w) { return !q || ((w.name || '') + ' ' + w.email).toLowerCase().indexOf(q) >= 0; }), cred = {};
    d.credits.forEach(function (c) { if (!c.expired) cred[c.email] = (cred[c.email] || 0) + 1; });
    var KIND = { pitch: 'Pitch', preread: 'Live Pre-Read', slam_page: 'Slam page', written_query: 'Query letter feedback', written_pages: 'First pages feedback' };
    return card('Writers', 'Everyone booked at this Pitch Day. Read packet shows their bio, loglines, comps, and files. ' + packetNote() + ' We remind writers about anything missing 3 days before schedules lock. Live Pre-Read files get two more reminders, 7 days and 1 day before.', '<div class="pda-sel"><label class="pda-inl">Find <input class="pda-in" style="width:240px" data-skf="q" id="sk-q" value="' + esc(F.q) + '" placeholder="Name or email"></label>' + (l.length ? btn('packets_all', l.every(function (w) { return F.open[w.id]; }) ? 'Close all packets' : 'Open all packets') : '') + '</div>' + (l.length ? table(['Writer', 'Booked', 'Still missing', 'Unused credits', 'Pitch Report'], l.map(function (w) {
      var m = [w.pitches && !w.bio ? 'bio' : '', w.no_book ? 'book on ' + pl(w.no_book, 'pitch', 'pitches') : '', w.no_files ? 'Pre-Read files' : '', w.no_page ? 'Slam page' : ''].filter(Boolean);
      return tr(['<b>' + esc(w.name || 'No name yet') + '</b><br>' + mailto(w.email) + '<br>' + link('packet', F.open[w.id] ? 'Hide packet' : 'Read packet', id(w.id) + ' aria-expanded="' + !!F.open[w.id] + '"'), [w.pitches ? pl(w.pitches, 'pitch', 'pitches') : '', w.slam ? 'Slam' : ''].filter(Boolean).join(', '), m.length ? '<span class="pda-miss">' + esc(m.join(', ')) + '</span>' : '<span class="pda-ok">All in</span>', cred[w.email] || '–', w.report ? 'Sent' : '–']) + (F.open[w.id] ? '<tr><td colspan="5">' + writerPkt(w) + '</td></tr>' : '');
    })) : none(q ? 'No one matches.' : 'No writers booked yet.'))) +
      card('Unused credits, all Pitch Days', 'Paid for, not placed yet. If you refund one in Kajabi, mark it here so it can’t be used.', d.credits.length ? table(['Writer', 'Credit', 'Good until', ''], d.credits.map(function (c) { return tr(['<b>' + esc(c.name || '') + '</b> ' + mailto(c.email), esc(KIND[c.kind] || c.kind) + (c.scholarship ? ' ' + tag('Scholarship') : ''), (c.expired ? '<span class="pda-miss">Expired ' : '<span>') + esc(f(c.expires_at, ET, { month: 'short', day: 'numeric', year: 'numeric' })) + '</span>', c.scholarship ? '' : link('credit_refunded', 'Mark refunded', id(c.id))]); })) : none('None.'));
  }

  // ---- slam and written feedback --------------------------------------------------------------
  function slam() {
    var d = D(), e = ev(), p = d.agents.filter(function (a) { return a.panel && a.status === 'confirmed'; }), off = d.agents.filter(function (a) { return a.status === 'confirmed' && !a.panel && (a.extras || {}).slam; });
    return card('First Pages Slam', esc(when(e.slam_start)) + ' / ' + esc(clock(e.slam_start, PT)) + ' PT', '<div class="pda-lab">Panel (' + p.length + ' of 3)</div><p>' + (p.length ? p.map(function (a) { return esc(a.name); }).join(', ') : 'No one yet.') + '</p>' + (off.length ? '<div class="pda-lab">Also offered</div><p>' + off.map(function (a) { return esc(a.name); }).join(', ') + '</p>' : '') + '<p class="pda-small pda-muted">Choose the panel on ' + go('agents', 'the Agents tab') + '. The Slam’s Zoom link is on ' + go('overview', 'the Overview') + (e.zoom_url ? '' : ', and <b>isn’t saved yet</b>') + '.</p>') +
      card('Reading order <span class="pda-muted" style="font-size:20px">' + d.slam.length + ' of ' + e.slam_limit + '</span>', 'In the order they signed up. The moderator reads from these files.', d.slam.length ? table(['', 'Book', 'Writer', 'First page'], d.slam.map(function (s, i) { return tr([i + 1, (s.book ? '<i>' + esc(s.book) + '</i>' : '<span class="pda-miss">No book chosen</span>') + (s.genre ? '<br><span class="pda-small pda-muted">' + esc(s.genre) + '</span>' : ''), esc(s.name || '') + '<br>' + mailto(s.email) + (s.test ? ' ' + tag('Test', 1) : ''), s.file ? link('file', 'Open', id(s.id) + ' data-kind="slam"') : '<span class="pda-miss">Not uploaded yet</span>']); })) : none('No pages yet.'));
  }
  function asked(x, agent) { return (x.asked || []).indexOf(agent) >= 0; }
  function feedback() {
    var d = D(), k = function (x) { return x.kind === 'written_query' ? 'Query letter' : 'First 5 pages'; }, by = function (s) { return d.feedback.filter(function (x) { return x.status === s; }); };
    var pick = function (x) {
      // agents who asked for this writer's pages can't have it: the sign-up page promises them that
      var want = x.kind === 'written_query' ? 'query' : 'pages', out = d.readers.filter(function (r) { return asked(x, r.id); }), can = d.readers.filter(function (r) { return !asked(x, r.id); }), yes = can.filter(function (r) { return r[want]; }), no = can.filter(function (r) { return !r[want]; });
      var why = out.length ? '<p class="pda-small pda-muted" style="margin:8px 0 0!important">Not listed, because they asked for this writer’s pages: ' + out.map(function (r) { return esc(r.name); }).join(', ') + '.</p>' : '';
      var o = function (r) { return '<option value="' + esc(r.id) + '"' + (r.id === x.agent ? ' selected' : '') + '>' + esc(r.name) + (r.n ? ' (' + r.n + ' to do)' : '') + '</option>'; };
      return can.length ? '<div class="pda-sel"><select class="pda-in" id="sk-ag-' + esc(x.id) + '" aria-label="Agent">' + (yes.length ? '<optgroup label="Offered to do these">' + yes.map(o).join('') + '</optgroup>' : '') + (no.length ? '<optgroup label="Didn’t offer">' + no.map(o).join('') + '</optgroup>' : '') + '</select>' + btn('assign', x.agent ? 'Change agent' : 'Send to this agent', id(x.id), 'pda-btn ' + (x.agent ? 'pda-line' : 'pda-gold') + ' pda-sm') + '</div>' + why : why || '<p class="pda-small pda-muted">Confirm an agent first.</p>';
    };
    var row = function (x) {
      return '<div class="pda-ag"><div class="pda-apph"><div><b style="font-size:17px">' + k(x) + '</b> · ' + (x.book ? '<i>' + esc(x.book) + '</i>' : 'no book chosen') + (x.genre ? ' <span class="pda-small pda-muted">' + esc(x.genre) + '</span>' : '') + '<div class="pda-small">' + esc(x.name || '') + ' ' + mailto(x.email) + '</div></div>' + link('file', 'Open file', id(x.id) + ' data-kind="feedback"') + '</div>' +
        (x.status === 'submitted' ? pick(x) : x.status === 'assigned' ? '<p class="pda-small" style="margin:8px 0 0!important">With <b>' + esc(x.agent_name) + '</b>, due ' + (daysTo(x.due_at) < 0 ? '<span class="pda-miss">' + esc(short(x.due_at)) + ' (overdue)</span>' : esc(short(x.due_at))) + '</p>' + (asked(x, x.agent) ? '<p class="pda-small pda-miss" style="margin:8px 0 0!important">' + esc(x.agent_name) + ' has since asked for this writer’s pages. Give it to someone else.</p>' : '') + '<details' + (asked(x, x.agent) ? ' open' : '') + '><summary>Give it to someone else</summary>' + pick(x) + '</details>' : '<p class="pda-small pda-muted" style="margin:8px 0 0!important">' + esc(x.agent_name || 'Agent') + ' sent notes ' + esc(short(x.done_at)) + '</p><details><summary>Read the notes</summary><p style="white-space:pre-wrap">' + esc(x.notes) + '</p></details>') + '</div>';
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
  var MAIL = { order: 'Order confirmation', order_alert: 'New order (to us)', schedule: 'Schedule changed', application_alert: 'New scholarship application (to us)', contract_due: 'Send a contract (to Luca)', quickbooks: 'Set up in QuickBooks (to admin@)', agent_cancelled: 'Agent cancelled', prep: 'Details reminder', preread_soon: 'Live Pre-Read files due in a week', preread_last: 'Live Pre-Read files due tonight', packets: 'Writer packets ready', score_nudge: 'Unfinished scorecards', agent_report: 'Agent’s Pitch Day Report', report: 'Pitch Report ready', report_late: 'Pitch Report running late',
    zoom_writer: 'Zoom links, writers', zoom_agent: 'Zoom links, agents', zoom_missing: 'Zoom links missing (to us)', announced: 'Agents announced', time_open: 'Waitlist: a time opened', feedback_collect: 'Written feedback: send your file', feedback_remind: 'Written feedback: reminder', feedback_in: 'Written feedback to assign (to us)', feedback_assigned: 'Written feedback, to the agent', feedback_nudge: 'Written notes due soon', feedback_ready: 'Written notes ready', tags: 'Kajabi tags' };
  function emails() {
    var d = D(), l = d.mail.filter(function (m) { return (m.kind !== 'tags' || F.mail === 'tags') && (!F.mail || F.mail === m.kind); });
    var bad = function (m) { return !m.sent && m.attempts > 2; };
    var h = card('See any email', 'Sends an example with made-up names to pitch@storycraftacademy.org.', '<div class="pda-sel"><select class="pda-in" id="sk-sample" aria-label="Email">' + Object.keys(MAIL).filter(function (k) { return !/^(tags|order_alert|application_alert)$/.test(k); }).map(function (k) { return '<option value="' + k + '">' + esc(MAIL[k]) + '</option>'; }).join('') + '</select>' + btn('sample', 'Send me a sample') + '</div>');
    return h + card('Every automatic email', 'Newest first, all Pitch Days. Sign-in codes, scholarship decisions, and the emails agents get when they sign up aren’t listed here.', '<div class="pda-sel"><label class="pda-inl">Show <select class="pda-in" data-skf="mail"><option value="">All emails</option>' + Object.keys(MAIL).map(function (k) { return '<option value="' + k + '"' + (F.mail === k ? ' selected' : '') + '>' + esc(MAIL[k]) + '</option>'; }).join('') + '</select></label></div>' + (l.length ? table(['Email', 'To', 'When', 'Status', ''], l.map(function (m) {
      var skip = m.sent && m.result === 'nothing to send';
      return tr([esc(MAIL[m.kind] || m.kind), esc(m.to || '–'), esc(when(m.at)), skip ? '<span class="pda-muted">Not needed</span>' : m.sent ? '<span class="pda-ok">' + (m.kind === 'tags' ? 'Done' : 'Sent') + '</span>' : bad(m) ? '<span class="pda-miss">Not getting through</span><br><span class="pda-small pda-muted">' + esc(m.result) + '</span>' : 'Waiting', m.kind === 'tags' && m.sent || skip ? '' : link('mail_again', m.sent ? 'Send again' : 'Try now', id(m.id))]);
    })) : none('Nothing yet.')));
  }

  // ---- agent pay ------------------------------------------------------------------------------
  function pay() {
    var d = D(), e = ev(), l = d.agents.filter(function (a) { return a.status !== 'cancelled' || a.pay.cents || a.pay.paid || a.unmet.length; });
    var P = [['contract_sent', 'Contract sent'], ['contract_signed', 'Contract signed'], ['w9', 'W-9 in'], ['ach', 'Direct deposit set up']];
    return card('Agent pay', 'Due ' + esc(dayName(e.pay_on, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })) + '. Owed ' + money(d.money.agents) + ', paid ' + money(d.money.paid) + '. Agents are paid for every pitch they showed up for, even if the writer didn’t join or something went wrong on our side.' + (e.over ? '' : ' The totals grow as writers book.') + '<br><br>When an agent signs up, Luca gets an email to send their contract. Tick “Contract signed” and admin@ gets an email to set them up in QuickBooks and tell pitch@ when it’s done.', l.length ? l.map(function (a) {
      var p = a.pay, parts = [pl(p.pitches - p.donated, 'pitch', 'pitches'), p.kept ? p.kept + ' of them didn’t happen' : '', p.donated ? p.donated + ' donated' : '', p.prereads ? pl(p.prereads, 'Live Pre-Read') : '', p.slam ? 'Slam panel' : '', p.written ? pl(p.written, 'set of written notes', 'sets of written notes') : ''].filter(Boolean), left = unpaid(a);
      return '<div class="pda-ag"><div class="pda-apph"><div><b style="font-size:18px">' + esc(a.name) + '</b><div class="pda-small pda-muted">' + esc(parts.join(' · ')) + '</div></div><div style="text-align:right"><b style="font-size:19px">' + money(p.cents) + '</b><div class="pda-small">' + (p.cents && left <= 0 ? '<span class="pda-ok">Paid</span>' : p.paid ? money(left) + ' left' : p.cents ? 'Not paid yet' : '') + '</div></div></div>' +
        '<div class="pda-sel">' + P.map(function (k) { var at = (a.paper || {})[k[0]]; return '<label class="pda-inl"><input type="checkbox" data-skf="paper" data-id="' + esc(a.id) + '" data-item="' + k[0] + '"' + (at ? ' checked' : '') + '> ' + k[1] + (at ? ' <span class="pda-muted">' + esc(short(at)) + '</span>' : '') + '</label>'; }).join('') + '</div>' +
        a.unmet.map(function (y) { return '<div class="pda-small" style="margin-top:6px">' + esc(when(y.t)) + ' with ' + esc(y.name) + ' didn’t happen: <b>' + (y.paid ? 'paid' : 'not paid') + '</b> ' + link('agent_paid', y.paid ? 'Don’t pay for this' : 'Pay for this', id(y.id) + ' data-v="' + (y.paid ? '' : 1) + '"') + '</div>'; }).join('') +
        a.payments.map(function (y) { return '<div class="pda-small" style="margin-top:6px">Paid ' + money(y.cents) + ' on ' + esc(short(y.at)) + (y.note ? ' · ' + esc(y.note) : '') + ' ' + link('payment_undo', 'Remove', id(y.id), 1) + '</div>'; }).join('') +
        (left > 0 ? '<details><summary>Record a payment</summary><div class="pda-sel"><label class="pda-inl">$ <input class="pda-in" style="width:110px" inputmode="decimal" id="sk-amt-' + esc(a.id) + '" value="' + (left / 100) + '"></label><label class="pda-inl">Note <input class="pda-in" style="width:220px" id="sk-note-' + esc(a.id) + '" placeholder="Bank reference"></label>' + btn('payment', 'Save', id(a.id)) + '</div></details>' : '') + '</div>';
    }).join('') + '<p class="pda-small pda-muted">This page only records what you’ve done. It doesn’t send contracts or move money. Keep W-9s and bank details in your payment service, never here.</p>' : none('No agents yet.'));
  }

  // ---- clicks ---------------------------------------------------------------------------------
  function send(el, action, body, done, ok) {
    var S = X.S; if (S.busy) return; S.busy = true; if (el) el.disabled = true;
    body = body || {}; body.event = S.event;
    X.api(action, body, 'staff').then(function (d) {
      S.busy = false;
      if (!d.ok) { X.toast(X.errText(d)); if (el) el.disabled = false; else if (d.error !== 'signed_out') X.render(); return; }
      S.desk = d.desk; if (action === 'move' || action === 'place') S.move = null; if (ok) ok(); X.render(); X.toast(typeof done === 'function' ? done(d.result) : done);
    });
  }
  function cancelText(names) { return names.join(', ') + (names.length === 1 ? ' gets' : ' get') + ' an email now, and can ask for a full refund, keep the credit, or pick another time.'; }
  function cutDone(r) { return (r.cancelled_bookings ? pl(r.cancelled_bookings, 'pitch', 'pitches') + ' cancelled. We’re emailing ' + pl(r.writers, 'writer') + '.' : pl(r.closed, 'time') + ' closed.'); }
  function click(t, ctx) {
    X = ctx; var a = t.getAttribute('data-sk'), i = t.getAttribute('data-id'), d = D(), e = ev(), g = agent(i), b = d.schedule.filter(function (x) { return x.id === i; })[0], val = function (x) { return (document.getElementById(x) || {}).value || ''; };
    if (a === 'day') { F.day = i; X.render(); }
    else if (a === 'csv') csv();
    else if (a === 'print') window.print();
    else if (a === 'moving') { F.why = ''; X.S.move = X.S.move === i ? null : i; X.render(); }
    else if (a === 'open') {
      var n = d.interest.filter(function (x) { return !x.agent && !x.notified_at; }).length, tests = d.schedule.filter(function (x) { return x.test; }).length, warn = [];
      if (tests) warn.push('There ' + (tests === 1 ? 'is a test booking' : 'are ' + tests + ' test bookings') + ' still on the schedule. Clear test data first.');
      if (window.confirm('Open booking for ' + X.evName(e) + '?\n\n' + pl(d.agents.filter(function (x) { return x.status === 'confirmed'; }).length, 'confirmed agent') + ' will show to everyone, and writers can pay for times.' + (n ? '\n\n' + pl(n, 'person', 'people') + ' who asked will be emailed that the agents are announced.' : '') + (warn.length ? '\n\nBefore you do:\n• ' + warn.join('\n• ') : ''))) send(t, 'status', { status: 'open' }, 'Booking is open.');
    }
    else if (a === 'pause') { if (window.confirm('Pause booking for ' + X.evName(e) + '? Bookings already made aren’t affected.')) send(t, 'status', { status: 'locked' }, 'Booking is paused.'); }
    else if (a === 'zoom') send(t, 'zoom', { url: val('sk-zoom').trim(), info: val('sk-info').trim() }, 'Slam link saved.');
    else if (a === 'packet') { F.open[i] = !F.open[i]; X.render(); }
    else if (a === 'packets_all') { var ws = d.writers.filter(function (w) { return !F.q || ((w.name || '') + ' ' + w.email).toLowerCase().indexOf(F.q.toLowerCase()) >= 0; }), on = !ws.every(function (w) { return F.open[w.id]; }); ws.forEach(function (w) { F.open[w.id] = on; }); X.render(); }
    else if (a === 'prod_edit') { F.ed = i; X.render(); var pn = document.getElementById('sk-p-name'); if (pn) pn.focus(); }
    else if (a === 'prod_save') send(t, 'producer', { id: i || null, name: val('sk-p-name').trim(), email: val('sk-p-email').trim(), url: val('sk-p-url').trim(), info: val('sk-p-info').trim() }, 'Producer saved.', function () { F.ed = ''; });
    else if (a === 'prod_delete') { var on2 = d.hours.filter(function (x) { return x.producer === i; }).length; if (window.confirm('Remove ' + pname(i) + '?' + (on2 ? '\n\n' + pl(on2, 'agent hour') + ' they’re covering will have no producer.' : ''))) send(t, 'producer_delete', { id: i }, 'Producer removed.', function () { F.ed = ''; if (F.who === 'p:' + i) F.who = ''; }); }
    else if (a === 'prod_sched') { F.who = 'p:' + i; F.by = 'time'; F.day = t.getAttribute('data-day'); X.S.view = 'schedule'; X.render(); window.scrollTo(0, 0); }
    else if (a === 'checkin') send(t, 'checkin', { booking: i, state: t.getAttribute('aria-pressed') === 'true' ? '' : t.getAttribute('data-v') }, 'Saved.');
    else if (a === 'release') { if (window.confirm('Take ' + (b.name || b.email) + '’s ' + clock(b.t) + ' pitch with ' + b.agent_name + ' off the schedule?\n\n' + (b.scholarship ? 'It’s a scholarship pitch, so it goes back to the scholarship pool.' : 'It goes back to the writer as a credit.') + ' We’ll email them their updated schedule.')) send(t, 'release', { booking: i }, 'Taken off the schedule.'); }
    else if (a === 'move') { if (!val('sk-slot')) return X.toast('Choose a time first.'); send(t, 'move', { booking: i, slot: val('sk-slot') }, function (r) { return 'Moved.' + (r.preread_returned ? ' The new agent doesn’t take Live Pre-Reads, so that came back as a credit.' : ''); }); }
    else if (a === 'missed') { X.S.move = null; F.why = F.why === i ? '' : i; X.render(); }
    else if (a === 'why') { var ap = !!t.getAttribute('data-v'); send(t, 'not_happened', { booking: i, agent_paid: ap }, 'Marked. ' + b.agent_name + (ap ? ' is still paid.' : ' isn’t paid for this one.') + ' Find the writer a new time at the top of this page.', function () { F.why = ''; }); }
    else if (a === 'agent_paid') { var pd = !!t.getAttribute('data-v'); send(t, 'agent_paid', { booking: i, paid: pd }, pd ? 'Added to their pay.' : 'Taken off their pay.'); }
    else if (a === 'place') { if (!val('sk-slot')) return X.toast('Choose a time first.'); send(t, 'place', { booking: i, slot: val('sk-slot') }, function (r) { return 'Booked. We’re emailing them the new time.' + (r.preread_returned ? ' Their Live Pre-Read came back as a credit.' : ''); }); }
    else if (a === 'cancel_agent') { if (window.confirm((g.status === 'pending' ? 'Turn down ' + g.name + ' for ' : 'Take ' + g.name + ' off ') + X.evName(e) + '?\n\n' + (g.ahead ? pl(g.ahead, 'upcoming pitch is', 'upcoming pitches are') + ' cancelled. Those writers are emailed now, and can ask for a full refund, keep the credit, or pick another time. ' : '') + (g.pay.pitches > g.ahead ? pl(g.pay.pitches - g.ahead, 'pitch', 'pitches') + ' already taken ' + (g.pay.pitches - g.ahead === 1 ? 'stays' : 'stay') + ' as is, and the agent is still paid. ' : '') + 'The agent isn’t emailed. You can’t undo this here.')) send(t, 'cancel_agent', { agent: i }, function (r) { return g.name + ' is off this Pitch Day.' + (r.writers.length ? ' We’re emailing ' + pl(r.writers.length, 'writer') + '.' : ''); }); }
    else if (a === 'cut') { if (cutOf(i)) { cut = null; X.render(); } else cutLoad(i); }
    else if (a === 'cut_clear') { cut.sel = {}; X.render(); }
    else if (a === 'cut_t') { cut.sel[i] = !cut.sel[i]; X.render(); }
    else if (a === 'cut_day' || a === 'cut_hour') {
      var vv = t.getAttribute('data-v').split('|'), m = cut.times.filter(function (x) { return cutCan(x) && dayOf(x.t) === vv[0] && (!vv[1] || hourName(x.t) === vv[1]); }), every = m.every(function (x) { return cut.sel[x.t]; });
      m.forEach(function (x) { cut.sel[x.t] = !every; }); X.render();
    }
    else if (a === 'cut_go') {
      var l = cutPicked(), bk = l.filter(function (x) { return x.s === 'booked'; }), names = uniq(bk.map(function (x) { return x.name || x.email; }));
      if (window.confirm('Cancel ' + cutWords(l) + ' for ' + g.name + '?\n\n' + (bk.length ? cancelText(names) + '\n\n' : '') + 'Writers can’t book these times unless you reopen them. ' + g.name + ' isn’t emailed.' + (bk.length ? ' Cancelled pitches can’t be put back from here.' : '')))
        send(t, 'cancel_times', { agent: i, times: l.map(function (x) { return x.t; }) }, cutDone, function () { cut = null; });
    }
    else if (a === 'cut_open') { if (window.confirm('Reopen ' + when(i) + '? Writers can book it again.')) send(t, 'reopen_times', { agent: cut.id, times: [i] }, 'Reopened.', function () { cutLoad(cut.id); }); }
    else if (a === 'cut_one') { if (window.confirm(b.agent_name + ' can’t make ' + clock(b.t) + ' with ' + (b.name || b.email) + '?\n\n' + cancelText([b.name || b.email]) + '\n\nThe time closes, and ' + b.agent_name + ' keeps the rest of their schedule. ' + b.agent_name + ' isn’t emailed. This can’t be undone from here.')) send(t, 'cancel_times', { agent: b.agent, times: [b.t] }, cutDone); }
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
    else if (k === 'all') { F.all = t.checked; X.render(); }
    else if (k === 'p-zoom') { var z = zooms()[t.value]; document.getElementById('sk-p-url').value = z ? z.url : ''; document.getElementById('sk-p-info').value = z ? z.info || '' : ''; if (!z) document.getElementById('sk-p-url').focus(); }
    else if (k === 'shift-part') { if (t.value !== '-') send(null, 'shift', { agent: i, day: F.day, part: t.getAttribute('data-part'), producer: t.value || null }, 'Saved.'); }
    else if (k === 'shift-hour') send(null, 'shift', { agent: i, hour: t.getAttribute('data-hour'), producer: t.value || null }, 'Saved.');
    else if (k === 'panel') send(null, 'agent', { agent: i, panel: t.checked }, t.checked ? 'Added to the Slam panel.' : 'Off the Slam panel.');
    else if (k === 'paper') send(null, 'paperwork', { agent: i, item: t.getAttribute('data-item'), on: t.checked }, function (r) { return r && r.mail ? 'Saved. In 2 minutes we’ll email admin@ to set them up in QuickBooks. Untick it before then to stop the email.' : 'Saved.'; });
  }
  function input(t, ctx) { if (t.getAttribute('data-skf') !== 'q') return; X = ctx; F.q = t.value; var p = t.selectionStart; X.render(); var n = document.getElementById('sk-q'); if (n) { n.focus(); n.setSelectionRange(p, p); } }
  var VIEWS = { overview: overview, schedule: schedule, producers: producers, agents: agents, writers: writers, slam: slam, feedback: feedback, orders: orders, emails: emails, pay: pay };
  return { click: click, change: change, input: input, html: function (v, ctx) { X = ctx; return VIEWS[v](); },
    tabs: [['overview', 'Overview'], ['schedule', 'Schedule'], ['producers', 'Producers'], ['agents', 'Agents'], ['writers', 'Writers'], ['scholarships', 'Scholarships'], ['slam', 'Slam'], ['feedback', 'Written feedback'], ['orders', 'Orders'], ['emails', 'Emails'], ['pay', 'Agent pay']] };
})();
