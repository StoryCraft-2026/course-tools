// Agent Portal: Pitch Day mode, the pre-read list, "Use my phone" and the printed packet.
// Built into portal.js. It covers the whole screen, one writer at a time, and saves as the agent goes, so a laptop and
// a phone can be open together. An agent's notes are private to them: they go only to the agent-portal function, which
// encrypts them. Files (PDF, .docx) are drawn in the page with the libraries in pitch-day/vendor.
var APOPitch = (function () {
  'use strict';
  var BASE = ((document.currentScript && document.currentScript.src) || 'https://storycraft-2026.github.io/course-tools/pitch-day/portal.js').replace(/[^\/]*$/, '');
  var X, P = null, box = null, timer, saveT, qrT, files = {}, libs = {};
  // P: { ev, view: 'day' | 'reads' | 'wrap', day, sel, tab, items, now, ver, since, paired, extra, file }

  function esc(s) { return X.esc(s); }
  function el(id) { return document.getElementById(id); }
  function ev() { return evById(P.ev); }
  function evById(id) { return id === 'practice' ? sample || practice() : (X.S.data.events || []).filter(function (e) { return e.id === id; })[0]; }
  function clockNow() { return Date.now() + (X.S.skew || 0); }
  function tm(ms) { return X.tm(new Date(ms), X.S.tz); }
  function short(ms) { return tm(ms).replace(/\s?[AP]M$/i, ''); }
  function wday(day) { return X.dayLabel(day, { weekday: 'long' }); }
  function longDay(day) { return X.dayLabel(day, { weekday: 'long', month: 'long', day: 'numeric' }); }
  function words(w) { return [w.genre, w.words ? Number(w.words).toLocaleString('en-US') + ' words' : '', w.status === 'in_progress' ? 'manuscript in progress' : ''].filter(Boolean).join(', '); }

  // ---- practice: made-up writers, so an agent can try all of this before their packets open ------
  // Nothing in it reaches the server; api() answers for it here.
  var sample = null;
  var PEOPLE = [
    ['Maren Oakes', 'The Salt Ledger', 'Historical mystery', 88000, 'In 1911 Halifax, a harbor bookkeeper finds eleven drowned men still drawing wages, and the only person who will talk about it is the diver paid to keep quiet.', 'The Lost Apothecary, The Frozen River', 'Maren keeps the books for a boatyard in Nova Scotia. Her short stories have appeared in two regional anthologies.'],
    ['Theo Vance', 'Hollow Tide', 'Young Adult fantasy', 94000, 'When the sea leaves her island and doesn’t come back, a fifteen-year-old net mender walks out across the seabed to bargain for its return.', 'The Girl Who Fell Beneath the Sea, Bone Gap', 'Theo teaches eighth-grade science in Tacoma.', { pre: 1 }],
    ['Priscilla Dunn', 'A House for Wasps', 'Gothic horror', 81000, 'A widow rents out the east wing of her failing estate to an insect collector, then begins to recognize the voices in his specimen drawers.', 'Mexican Gothic, The Spite House', 'Priscilla is a retired pest inspector.', { pre: 1 }],
    ['Jonah Pell', 'Underfoot', 'Narrative Nonfiction', 70000, 'The story of the four men who still inspect Chicago’s freight tunnels by hand, and what the city would lose if they stopped.', 'The Library Book, Underland', 'Jonah is a former transit reporter.', { slots: 2 }],
    0,
    ['Lucille Marsh', 'Small Weather', 'Upmarket', 0, 'Two sisters who haven’t spoken in nine years inherit a rural weather station and the logbook their mother kept there.', '', 'Lucille has never pitched before and is halfway through her first draft.', { beginner: 1 }],
    ['Samir Holt', 'Glass Country', 'Science Fiction', 104000, 'A border surveyor on a tidally locked planet discovers the line she’s spent her career drawing has been moving toward the dark side.', 'Station Eleven, The Space Between Worlds', 'Samir maps wetlands for the state of Maine.'],
    ['Bea Thornton', 'The Orchard Clause', 'Contemporary Romance', 82000, 'A contracts lawyer has one harvest to break her grandmother’s will, and the cider maker named in it has no plans to help.', 'Beach Read, Book Lovers', 'Bea practices family law in Asheville.']
  ];
  function practice() {
    var base = (X.S.data.events || []).filter(function (e) { return e.signup; })[0] || (X.S.data.events || [])[0], day = base ? base.day1 : '2027-05-14';
    var t = Date.parse(day + 'T15:45:00Z'), slots = [];
    PEOPLE.forEach(function (p, i) {
      var o = p[7] || {}, n = p ? o.slots || 1 : 1;
      for (var k = 0; k < n; k++, t += 9e5) slots.push({ t: new Date(t).toISOString(), s: p ? 'booked' : 'break', b: p ? { wk: 'sample' + i, preread: !!o.pre, beginner: !!o.beginner, purpose: k ? 'talk' : null,
        w: { key: 'b' + i, name: p[0], title: p[1], genre: p[2], words: p[3], logline: p[4], comps: p[5], bio: p[6], status: o.beginner ? 'in_progress' : 'complete', files: o.pre ? { query: {}, pages: {} } : {} } } : null });
    });
    return sample = { id: 'practice', name: 'Practice', day1: day, day2: base ? base.day2 : '2027-05-15', test: true, packets_open: true, cards: [], rooms: [], signup: { status: 'confirmed', slots: slots } };
  }
  function samplePages(x, k) {
    var w = x.w, q = function (a) { return a.map(function (y) { return '<p>' + esc(y) + '</p>'; }).join(''); };
    return k === 'query' ? q(['Dear ' + X.first(X.S.data.agent.name || 'Agent') + ',', w.logline, w.title + ' is a ' + w.genre.toLowerCase() + ' novel, complete at ' + Number(w.words).toLocaleString('en-US') + ' words. It will appeal to readers of ' + w.comps.replace(', ', ' and ') + '.', w.bio, 'Thank you for your time. I look forward to talking with you at StoryCraft Pitch Days.', w.name])
      : '<h3>Chapter One</h3>' + q(['This is a sample file. A writer’s real first five pages open here, in the same place, whether they sent a PDF or a Word document.', 'You can read on this screen, keep notes on the right, and mark each one as read. Your notes show beside the writer’s packet when they pitch.']);
  }
  function api(action, body, fn) {
    if (body.event !== 'practice') return X.api(action, body, fn);
    var d = { ok: true, items: [], now_t: null, server: 'practice' };
    if (action === 'save_score') {
      var x = entries(sample).filter(function (y) { return y.t === body.t; })[0], a = {}, k;
      for (k in body.answers) a[k] = body.answers[k];
      sample.cards = sample.cards.filter(function (c) { return !(c.wk === x.wk && c.n === body.n); }).concat({ wk: x.wk, n: body.n, a: a, title: a.title || x.w.title, name: x.w.name });
    }
    return Promise.resolve(d);
  }

  // ---- the schedule, one entry per writer and book ----------------------------------------------
  function entries(e, day) {
    var out = [], byKey = {}, keys = {};
    X.slotsOf(e).forEach(function (s) {
      var b = s.b;
      if (s.s !== 'booked' || !b || !b.w) return;
      var k = b.wk + '|' + b.w.key, x = byKey[k];
      keys[b.wk] = keys[b.wk] || [];
      if (keys[b.wk].indexOf(b.w.key) < 0) keys[b.wk].push(b.w.key);
      if (!x) {
        x = byKey[k] = { wk: b.wk, n: keys[b.wk].indexOf(b.w.key) ? 2 : 1, t: s.t, ms: s.ms, times: [], w: b.w, day: X.dayOfPT(s.ms), files: {}, away: true };
        x.id = x.wk + '|' + x.n;
        out.push(x);
      }
      x.times.push(s.ms);
      x.end = s.ms + 9e5;
      if (b.beginner) x.beginner = true;
      if (!b.no_show) x.away = false;
      if (b.pre_missed) x.missed = true;
      if (b.preread) { x.pre = true; x.preT = s.t; x.files = b.w.files || {}; }
    });
    out.forEach(function (x) { x.books = keys[x.wk].length; });
    return day ? out.filter(function (x) { return x.day === day; }) : out;
  }
  function days(e) { return [e.day1, e.day2].filter(function (d) { return entries(e, d).length; }); }
  function find(id) { return entries(ev()).filter(function (x) { return x.id === id; })[0]; }
  function item(id) { return P.items[id] || (P.items[id] = { draft: {}, note: '', pre: '', read: false }); }
  function today() { return X.dayOfPT(clockNow()); }
  function live(day) { return ev().test || today() === day; }
  function past(x) { // in a private test, "past" follows the writer they're on instead of the clock
    if (!ev().test) return clockNow() >= x.ms;
    var n = nowOf(x.day); return x.ms < n.ms || (P.view === 'wrap' && x.ms === n.ms);
  }

  // the writer they're on: moves only when the agent taps
  function nowOf(day) {
    var l = entries(ev(), day), at = P.now && l.filter(function (x) { return x.times.indexOf(Date.parse(P.now)) >= 0; })[0];
    return at || l[0];
  }
  function nextOf(x) {
    var l = entries(ev(), x.day), i = l.map(function (y) { return y.id; }).indexOf(x.id);
    for (i = i + 1; i < l.length; i++) if (!l[i].away) return l[i];
    return null;
  }

  // ---- scorecards: shorter labels, so each question fits one row
  var SHORT = { category: { words: 'Word count', age: 'Age unclear' }, fit: { strong: 'Strong, not mine' }, next: { full: 'Full', partial: 'Partial', query: 'Query with pages' } };
  function lab(q, o) { return (SHORT[q] || {})[o[0]] || o[1]; }
  // -------------------------------------------------------------------------------
  function card(wk, n) { return X.cardOf(ev(), wk, n); }
  function dirty(d) { return Object.keys(d || {}).length > 0; }
  function answers(wk, n) {
    var c = card(wk, n), d = item(wk + '|' + n).draft, a = {}, k;
    if (c) { for (k in c.a) a[k] = c.a[k]; if (c.title) a.title = c.title; }
    for (k in d) a[k] = d[k];
    return a;
  }
  function count(a) { return X.Q.filter(function (q) { var v = a[q[0]]; return Array.isArray(v) ? v.length : v; }).length; }
  function state(x) { // of this entry's own scorecard
    var c = card(x.wk, x.n), d = item(x.id).draft;
    if (c && c.sent) return 'sent';
    if (c && !dirty(d)) return 'done';
    if (dirty(d)) return count(answers(x.wk, x.n)) === X.Q.length ? 'ready' : 'part';
    return 'none';
  }
  function open(x) { return live(x.day) || past(x); } // the scorecard can be filled in
  function unfinished(day) { return entries(ev(), day).filter(function (x) { return !x.away && past(x) && !item(x.id).sending && ['done', 'sent'].indexOf(state(x)) < 0; }); }

  // ---- saving -----------------------------------------------------------------------------------
  var queue = {}, flying = Promise.resolve(), failed = false;
  function save(id, patch, wait) {
    var q = queue[id] = queue[id] || {}, k;
    for (k in patch) {
      if (k === 'draft') { q.draft = q.draft || {}; for (var j in patch.draft) q.draft[j] = patch.draft[j]; } else q[k] = patch[k];
    }
    status('Saving…');
    clearTimeout(saveT);
    saveT = setTimeout(flush, wait ? 800 : 60);
  }
  function flush() {
    clearTimeout(saveT);
    var evId = P && P.ev, ids = Object.keys(queue);
    if (!evId || !ids.length) return flying;
    var send = queue; queue = {};
    flying = flying.then(function () {
      return Promise.all(ids.map(function (id) {
        var p = id.split('|');
        return api('save_item', { event: evId, wk: p[0], n: +p[1], patch: send[id] }).then(function (d) {
          if (d.ok) return true;
          if (d.error === 'not_found' || d.error === 'bad_request' || d.error === 'signed_out') { X.toast(X.errText(d)); return true; }
          var q = queue[id] = queue[id] || {}; // keep it and try again, without undoing anything newer
          for (var k in send[id]) if (k === 'draft') { q.draft = q.draft || {}; for (var j in send[id].draft) if (!(j in q.draft)) q.draft[j] = send[id].draft[j]; } else if (!(k in q)) q[k] = send[id][k];
          return false;
        });
      })).then(function (r) {
        failed = r.indexOf(false) >= 0;
        status(failed ? 'Not saved yet. Trying again…' : Object.keys(queue).length ? 'Saving…' : 'Saved', failed);
        if (failed) { clearTimeout(saveT); saveT = setTimeout(flush, 5000); }
      });
    });
    return flying;
  }
  function status(t, bad) { ['pd-status', 'pd-status2'].forEach(function (i) { var s = el(i); if (s) { s.textContent = t; s.className = 'pd-status' + (bad ? ' pd-bad' : ''); } }); }

  function submit(wk, n) { // send a finished scorecard; the agent has already moved on
    var id = wk + '|' + n, x = entries(ev()).filter(function (y) { return y.wk === wk; })[0], a = answers(wk, n), evId = P.ev;
    if (queue[id]) { delete queue[id].draft; if (!Object.keys(queue[id]).length) delete queue[id]; }
    var own = entries(ev()).filter(function (y) { return y.id === id; })[0] || x;
    item(id).sending = true;
    flying = flying.then(function () {
      return api('save_score', { event: evId, t: own.t, n: n, answers: a }, 'scorecards').then(function (d) {
        if (!P) return;
        item(id).sending = false;
        if (!d.ok) {
          save(id, { draft: a });
          X.toast(own.w.name + ': ' + X.errText(d) + ' Your answers are kept.');
          return paint();
        }
        item(id).draft = {};
        return refresh();
      });
    });
    return flying;
  }
  function refresh() { if (P.ev === 'practice') { paint(true); return Promise.resolve(); } return X.api('me').then(function (d) { if (d.ok && P) { X.setData(d); paint(true); } }); }

  // ---- keeping two screens together -------------------------------------------------------------
  function busyIn(id) { var a = document.activeElement; return a && a.id === id; }
  function poll() {
    clearTimeout(timer);
    if (!P) return;
    var go = document.visibilityState === 'hidden' ? Promise.resolve() : pull();
    go.then(function () { if (P) timer = setTimeout(poll, P.paired ? 6000 : 60000); });
  }
  function pull() {
    var evId = P.ev;
    return api('day_state', { event: evId, since: P.since || undefined }).then(function (d) {
      if (!d.ok || !P || P.ev !== evId) return d;
      var firstTime = !P.since, was = nowOf(P.day), changed = firstTime;
      P.since = d.server;
      d.items.forEach(function (i) {
        var id = i.wk + '|' + i.n, m = item(id), q = queue[id] || {}, cur = P.sel === id;
        if (m.sending) return;
        if (!q.draft && JSON.stringify(m.draft) !== JSON.stringify(i.draft) && !(cur && (busyIn('pd-work') || busyIn('pd-fix') || busyIn('pd-title')))) { m.draft = i.draft; changed = true; }
        if (q.note == null && m.note !== i.note && !(cur && busyIn('pd-note'))) { m.note = i.note; changed = true; }
        if (q.pre == null && m.pre !== i.pre && !(cur && busyIn('pd-pre'))) { m.pre = i.pre; changed = true; }
        if (q.read == null && m.read !== i.read) { m.read = i.read; changed = true; }
      });
      if (!P.moving && d.now_t && d.now_t !== P.now) {
        P.now = d.now_t; changed = true;
        var n = nowOf(P.day);
        if (P.view === 'day' && n && was && n.id !== was.id && (P.sel === was.id || firstTime)) { P.sel = n.id; P.card = n.n; if (!firstTime) X.toast('Moved to ' + n.w.name + ' with your other screen'); }
        if (firstTime && n && !P.asked) { P.sel = n.id; P.card = n.n; }
      }
      if (P.ver && d.ver !== P.ver) { P.ver = d.ver; return refresh(); }
      P.ver = d.ver;
      if (changed) paint(true);
      return d;
    });
  }
  function goNow(x) {
    P.now = x.t; P.sel = x.id; P.card = x.n; P.tab = 'packet'; P.moving = true;
    api('set_now', { event: P.ev, t: x.t }).then(function () { if (P) P.moving = false; });
    paint(); top_();
  }
  function top_() { ['pd-main', 'pd-score'].forEach(function (i) { var e = el(i); if (e) e.scrollTop = 0; }); }

  // ---- open and close ---------------------------------------------------------------------------
  function start(evId, view, o) {
    o = o || {};
    var e = evById(evId);
    if (!e || !e.packets_open || !e.signup || !days(e).length) return false;
    var same = P && P.ev === evId, keep = P;
    if (evId === 'practice' && !same) e = practice();
    P = same ? keep : { ev: evId, items: {}, now: null, since: null, extra: {}, paired: !!X.S.paired, tab: 'packet', file: 'query' };
    P.view = view || 'day';
    var ds = days(e), t = today();
    if (!same || o.day) P.day = o.day || (ds.indexOf(t) >= 0 ? t : t > ds[0] && ds[1] ? ds[1] : ds[0]);
    if (o.sel) { P.sel = o.sel; P.asked = true; P.card = +o.sel.split('|')[1]; P.day = find(o.sel).day; }
    else if (!same || !P.sel) { var n = nowOf(P.day); P.sel = n.id; P.card = n.n; }
    if (P.view === 'reads') pickRead(o.sel);
    if (!box) {
      box = document.createElement('div'); box.id = 'apo-pd';
      document.body.appendChild(box);
      box.addEventListener('click', click); box.addEventListener('input', input);
      document.documentElement.classList.add('apo-pd-on');
    }
    try { history[location.hash.indexOf('#pitch-day=') === 0 || location.hash.indexOf('#pre-reads=') === 0 ? 'replaceState' : 'pushState'](null, '', '#' + (P.view === 'reads' ? 'pre-reads=' : 'pitch-day=') + evId); } catch (x) {}
    paint(); poll();
    return true;
  }
  function close(fromBack) {
    if (!box) return;
    flush(); clearTimeout(timer); closeDialog();
    box.remove(); box = null; P = null;
    document.documentElement.classList.remove('apo-pd-on');
    if (!fromBack) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (X.S.data) X.render();
  }

  // ---- drawing ----------------------------------------------------------------------------------
  function paint(soft) {
    if (!P || !box) return;
    var keep = {}, a = document.activeElement, id = a && a.id, pos = a && a.selectionStart;
    if (soft) ['pd-main', 'pd-score', 'pd-nav', 'pd-doc'].forEach(function (i) { var e = el(i); if (e) keep[i] = e.scrollTop; });
    var doc = P.view === 'reads' && el('pd-docin');
    box.innerHTML = P.view === 'reads' ? readsHtml() : P.view === 'wrap' ? wrapHtml() : dayHtml();
    if (P.view === 'reads') { if (soft && doc && doc.getAttribute('data-k') === docKey()) el('pd-docin').replaceWith(doc); else drawDoc(); }
    for (var k in keep) if (el(k)) el(k).scrollTop = keep[k];
    if (soft && id && el(id) && box.contains(el(id))) { el(id).focus({ preventScroll: true }); try { if (pos != null) el(id).setSelectionRange(pos, pos); } catch (e) {} }
  }
  function btn(act, text, cls, attrs) { return '<button type="button" class="' + (cls || 'pd-ghost') + '" data-pd="' + act + '"' + (attrs || '') + '>' + text + '</button>'; }
  function room(e) {
    var r = (e.rooms || []).filter(function (y) { return y.url && Date.parse(y.to) > clockNow(); }).sort(function (a, b) { return Date.parse(a.from) - Date.parse(b.from); })[0];
    return r ? '<a class="pd-zoom" href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc('Your producer is ' + r.producer) + '">Join Zoom room</a>' : '';
  }
  function head(title, sub, right) {
    return '<header class="pd-head"><div class="pd-ttl">' + btn('close', '<span aria-hidden="true">‹</span> Portal', 'pd-back') + '<div><h1>' + title + '</h1><p>' + sub + '</p></div></div><div class="pd-hb">' + right + '</div></header>';
  }
  function tzText(day) { var l = entries(ev(), day); return 'Times in ' + X.tzName(new Date(l[0].ms), X.S.tz); }

  function dayHtml() {
    var e = ev(), x = find(P.sel) || nowOf(P.day), on = live(P.day), now = nowOf(P.day), nx = nextOf(now), l = entries(e, P.day), ds = days(e);
    P.sel = x.id;
    var left = unfinished(P.day).filter(function (y) { return !on || y.id !== now.id; }).length;
    var seen = l.map(function (y) { return y.id; }).indexOf(now.id), sub = tzText(P.day) + '. ' + (on ? seen + ' of ' + l.length + ' writers seen' + (left ? ', ' + left + ' still to score' : '') + '.' : X.plural(l.length, 'writer') + '.');
    var pre = entries(e).filter(function (y) { return y.pre; }), unread = pre.filter(function (y) { return !item(y.id).read; }).length;
    var h = head(esc(longDay(P.day)), esc(sub), (ds.length > 1 ? '<span class="pd-seg" role="group" aria-label="Day">' + ds.map(function (d) { return btn('day', esc(wday(d)), 'pd-segb', ' data-v="' + d + '" aria-pressed="' + (d === P.day) + '"'); }).join('') + '</span>' : '') +
      (pre.length ? btn('reads', 'Pre-reads' + (unread ? ' (' + unread + ')' : '')) : '') + (P.paired || X.S.phone || P.ev === 'practice' ? '' : btn('phone', 'Use my phone', 'pd-ghost pd-big')) + btn('print', 'Print packet', 'pd-ghost pd-big') + room(e));
    if (P.ev === 'practice') h += '<div class="pd-prac"><b>Practice.</b> These writers are made up. Tap anything: nothing is saved or sent.</div>';
    if (on) {
      var off = x.id !== now.id;
      h += '<div class="pd-strip"><span><i>Now</i> <b>' + esc(short(now.ms) + ' ' + now.w.name) + '</b></span>' + (nx ? '<span><i>Next</i> <b>' + esc(short(nx.ms) + ' ' + nx.w.name) + '</b></span>' : '<span><i>Next</i> <b>That’s everyone today</b></span>') +
        (off ? '<span class="pd-off"><span>You’re looking at ' + esc(x.w.name) + '</span>' + (x.ms > now.ms && !x.away ? btn('start', 'Start ' + esc(X.first(x.w.name)) + ' now', 'pd-lite pd-lite2') : '') + btn('back', 'Back to ' + esc(now.w.name), 'pd-lite') + '</span>' : '') + '</div>';
    } else h += '<div class="pd-strip"><span>' + (today() < P.day ? 'Your first pitch is ' + esc(wday(P.day) + ' at ' + tm(l[0].ms)) + '. Look through your writers any time before then.' : 'This day is over. You can still read packets' + (left ? ' and finish your scorecards' : '') + '.') + '</span></div>';

    h += '<div class="pd-tabs" role="group" aria-label="View">' + [['packet', 'Packet'], ['score', 'Scorecard'], ['list', 'My day']].map(function (t) { return btn('tab', t[1], 'pd-tab', ' data-v="' + t[0] + '" aria-pressed="' + (P.tab === t[0]) + '"'); }).join('') + '</div>';
    return h + '<div class="pd-cols" data-tab="' + P.tab + '"><nav class="pd-nav" id="pd-nav" aria-label="' + esc(wday(P.day)) + '’s writers"><div class="pd-navh">Your day</div>' + navHtml(on, now) + '</nav>' +
      '<main class="pd-main" id="pd-main">' + packetHtml(x) + '</main><section class="pd-score" id="pd-score" aria-label="Scorecard">' + scoreHtml(x, on, now) + '</section></div><div class="pd-foot">' + nextHtml(x, on, now) + '</div>';
  }

  function navHtml(on, now) {
    var e = ev(), l = entries(e, P.day), rows = [], done = {};
    X.slotsOf(e).forEach(function (s) {
      if (X.dayOfPT(s.ms) !== P.day) return;
      if (s.s === 'break') return SCTimes.isBreak(s.ms - 9e5) ? 0 : rows.push({ brk: '<div class="pd-brk"><span>' + esc(short(s.ms)) + '</span><span>' + brk(s.ms) + '</span></div>' });
      var x = l.filter(function (y) { return y.times.indexOf(s.ms) >= 0; })[0];
      if (!x || done[x.id]) return;
      done[x.id] = 1;
      var st = state(x), cur = on && x.id === now.id, c = card(x.wk, x.n), need = !x.away && past(x) && !cur && !item(x.id).sending && (st === 'none' || st === 'part' || st === 'ready');
      var note = x.away ? 'Didn’t join' : cur ? 'Now' : item(x.id).sending ? 'Sending…' : st === 'done' || st === 'sent' ? 'Scored, ' + lab('next', [c.a.next, X.lab('next', c.a.next)]).toLowerCase() : need ? 'Finish scorecard' : x.pre ? (item(x.id).read ? 'Pre-read done' : 'Pre-read to do') : x.missed ? 'No pre-read files sent' : x.beginner ? 'True beginner' : x.times.length > 1 ? X.plural(x.times.length * 15, 'minute') : x.w.title || '';
      rows.push(btn('pick', '<span class="pd-t">' + esc(short(s.ms)) + '</span><span class="pd-n"><b>' + esc(x.w.name || 'Writer') + '</b><span' + (need ? ' class="pd-need"' : cur ? ' class="pd-cur"' : '') + '>' + esc(note) + '</span></span>', 'pd-row' + (cur ? ' pd-rnow' : ''), ' data-id="' + esc(x.id) + '" aria-pressed="' + (x.id === P.sel) + '"'));
    });
    while (rows.length && rows[rows.length - 1].brk) rows.pop();
    while (rows.length && rows[0].brk) rows.shift();
    return rows.map(function (r) { return r.brk || r; }).join('');
  }
  function brk(ms) { return SCTimes.isSwitch(ms) ? 'Break, 30 minutes' : 'Break'; }

  function packetHtml(x) {
    var w = x.w, i = item(x.id), end = x.times.length > 1 ? ' (' + x.times.length * 15 + ' minutes)' : '';
    return '<div class="pd-tags"><span>' + esc(tm(x.ms) + end) + '</span>' + (x.pre ? '<span class="pd-g">Live Pre-Read</span>' : '') + (x.beginner ? '<span class="pd-g">True beginner</span>' : '') + (x.n === 2 ? '<span>Second book</span>' : '') + (x.away ? '<span class="pd-g">Didn’t join</span>' : '') + '</div>' +
      '<h2 class="pd-title">' + esc(w.title || 'No title yet') + '</h2><p class="pd-by"><b>' + esc(w.name || 'Writer') + '</b></p>' + (words(w) ? '<p class="pd-meta">' + esc(words(w)) + '</p>' : '') +
      (w.logline ? '<p class="pd-log">' + esc(w.logline) + '</p>' : '') +
      '<dl class="pd-dl">' + (w.comps ? '<dt>Comps</dt><dd>' + esc(w.comps) + '</dd>' : '') + (w.bio ? '<dt>Bio</dt><dd>' + esc(w.bio) + '</dd>' : '') + '</dl>' +
      (!w.title && !w.logline ? '<p class="pd-meta">This writer hasn’t added their book details.</p>' : '') +
      (x.pre ? '<div class="pd-box"><b>Pre-read</b> ' + ['query', 'pages'].map(function (k) { return x.files[k] ? btn('read', k === 'query' ? 'Query letter' : 'First 5 pages', 'pd-link', ' data-id="' + esc(x.id) + '" data-v="' + k + '"') : '<span class="pd-meta">' + (k === 'query' ? 'No query letter sent' : 'No pages sent') + '</span>'; }).join(' ') +
        '<p>' + (i.pre ? '<span class="pd-meta">Your note from reading:</span> <span class="pd-pre">' + esc(i.pre) + '</span>' : '<span class="pd-meta">Notes you make while reading show up here.</span>') + '</p></div>' : '') +
      (x.missed ? '<div class="pd-box"><b>Regular pitch.</b> This writer booked a Live Pre-Read but didn’t send files by the deadline. You’re still paid the Pre-Read fee.</div>' : '') +
      '<label class="pd-lab" for="pd-note">Notes <span>private: no one else sees these, including StoryCraft</span></label><textarea class="pd-ta" id="pd-note" maxlength="8000" placeholder="Jot anything while they talk">' + esc(i.note) + '</textarea>';
  }

  function scoreHtml(x, on, now) {
    var second = x.n === 1 && x.books < 2 && x.times.length > 1, n = second ? (P.card === 2 ? 2 : 1) : x.n, id = x.wk + '|' + n;
    P.card = n;
    var c = card(x.wk, n), a = answers(x.wk, n), can = open(x), locked = c && c.sent, got = count(a);
    var h = '<div class="pd-sch"><h2>Scorecard</h2><span class="pd-status" id="pd-status">' + (locked ? 'Sent' : c && !dirty(item(id).draft) ? 'Finished' : got ? got + ' of ' + X.Q.length + ' answered' : '') + '</span></div>';
    if (x.away) return h + '<p class="pd-meta">This writer didn’t join, so there’s nothing to score. You’re still paid for this pitch.</p>';
    if (second && (P.extra[x.wk] || card(x.wk, 2) || dirty(item(x.wk + '|2').draft))) h += '<div class="pd-seg pd-seg2" role="group" aria-label="Book">' + [1, 2].map(function (k) { return btn('book', k === 1 ? 'First book' : 'Second book', 'pd-segb', ' data-v="' + k + '" aria-pressed="' + (k === n) + '"'); }).join('') + '</div>';
    if (locked) h += '<p class="pd-box">This is in the writer’s Pitch Report, so it can’t change. If something is wrong, email pitch@storycraftacademy.org.</p>';
    else if (!can) h += '<p class="pd-box">You can fill this in on ' + esc(wday(x.day)) + ', once pitches start.</p>';
    var off = locked || !can ? ' disabled' : '';
    if (second && n === 2) h += '<label class="pd-lab" for="pd-title">Title of the second book</label><input class="pd-in" id="pd-title" maxlength="200" value="' + esc(a.title || '') + '"' + off + '>';
    X.Q.forEach(function (q) {
      var v = a[q[0]], opts = q[3].concat(x.beginner && q[0] !== 'next' ? [['na', 'N/A']] : []);
      h += '<div class="pd-q" role="group" aria-label="' + esc(q[1]) + '"><div class="pd-ql"><b>' + (q[0] === 'category' ? 'Category and word count' : q[1]) + '</b>' + ({ hook: ' <span>1 couldn’t tell, 4 could pitch it</span>', category: ' <span>tap any that apply</span>' }[q[0]] || '') + '</div><div class="pd-os">' +
        opts.map(function (o) { return btn('ans', lab(q[0], o), 'pd-o', ' data-q="' + q[0] + '" data-v="' + o[0] + '" aria-pressed="' + (q[0] === 'category' ? (v || []).indexOf(o[0]) >= 0 : v === o[0]) + '"' + off); }).join('') + '</div></div>';
    });
    h += '<label class="pd-lab" for="pd-work">One thing that’s working</label><input class="pd-in" id="pd-work" maxlength="600" value="' + esc(a.work || '') + '"' + off + '>' +
      '<label class="pd-lab" for="pd-fix">One thing to change before querying</label><input class="pd-in" id="pd-fix" maxlength="600" value="' + esc(a.fix || '') + '"' + off + '>' +
      (x.beginner ? '<p class="pd-meta" style="margin-top:8px">This writer is a true beginner. Use N/A for anything you didn’t cover.</p>' : '');
    if (second && n === 1 && can && !P.extra[x.wk] && !card(x.wk, 2)) h += '<p>' + btn('extra', 'They pitched a second book', 'pd-link') + '</p>';
    return h + '<div class="pd-next2">' + nextHtml(x, on, now) + '</div>';
  }

  function nextHtml(x, on, now) {
    var id = x.wk + '|' + (P.card || x.n), a = answers(x.wk, P.card || x.n), c = card(x.wk, P.card || x.n), can = open(x) && !x.away && !(c && c.sent);
    var full = can && count(a) === X.Q.length && (!c || dirty(item(id).draft)), nx = nextOf(x), away = on && x.id !== now.id;
    var to = away ? 'go back to ' + now.w.name : nx ? 'go to ' + nx.w.name : 'finish the day', plain = away ? 'Back to ' + now.w.name : nx ? 'Next writer: ' + nx.w.name : on ? 'Finish the day' : 'Done looking';
    var h = full ? btn('finish', 'Send scorecard and ' + esc(to), 'pd-go') + '<p>' + btn('next', 'Finish it later and ' + esc(to), 'pd-link') + '</p>' : btn('next', esc(plain), 'pd-go');
    return h + '<p class="pd-hint">' + (full ? P.ev === 'practice' ? 'On the day, it goes into the writer’s Pitch Report.' : 'It goes into ' + esc(X.first(x.w.name)) + '’s Pitch Report.' : c && !dirty(item(id).draft) ? 'This scorecard is finished.' : P.ev === 'practice' ? 'On the day, your answers save as you go.' : can ? 'Saved as you go. Scorecards are due within 24 hours of your last pitch today.' : '') + '</p>';
  }

  function wrapHtml() {
    var e = ev(), l = unfinished(P.day), cs = e.cards || [], yes = cs.filter(function (c) { return /full|partial|query/.test(c.a.next); }).map(function (c) { return c.wk; }).filter(function (k, i, l) { return l.indexOf(k) === i; }).length, other = days(e).filter(function (d) { return d > P.day; })[0];
    return head(esc(longDay(P.day)), l.length ? 'That’s everyone. ' + X.plural(l.length, 'scorecard') + ' left to finish.' : 'That’s everyone, and every scorecard is in.', room(e)) +
      '<div class="pd-wrap"><h2 class="pd-title">' + (l.length ? 'Finish these while they’re fresh' : 'You’re done for ' + esc(wday(P.day))) + '</h2>' +
      (l.length ? '<p class="pd-by">They’re due within 24 hours of your last pitch today, so writers get their Pitch Reports on time.</p><div class="pd-todo">' + l.map(function (x) { return btn('pick', '<span class="pd-t">' + esc(short(x.ms)) + '</span><span class="pd-n"><b>' + esc(x.w.name) + '</b><span>' + esc((x.w.title ? x.w.title + ', ' : '') + (item(x.id).sending ? 'sending…' : count(answers(x.wk, x.n)) + ' of ' + X.Q.length + ' answered')) + '</span></span>', 'pd-row', ' data-id="' + esc(x.id) + '"'); }).join('') + '</div>' : '<p class="pd-by">Thank you. ' + (yes ? 'You asked ' + X.plural(yes, 'writer') + ' for pages. The list is in your Pitch Day Report.' : '') + '</p>') +
      '<p>' + (other ? btn('day', 'Look at ' + esc(wday(other)), 'pd-go pd-inl', ' data-v="' + other + '"') + ' ' : '') + btn('back', 'Back to my writers', 'pd-line') + ' ' + btn('close', 'Go to my portal', 'pd-line') + '</p></div>';
  }

  // ---- pre-reads --------------------------------------------------------------------------------
  function reads() { return entries(ev()).filter(function (x) { return x.pre; }); }
  function pickRead(id) {
    var l = reads(), x = l.filter(function (y) { return y.id === id; })[0] || l.filter(function (y) { return !item(y.id).read; })[0] || l[0];
    if (!x) return;
    P.read = x.id;
    if (!x.files[P.file]) P.file = x.files.query ? 'query' : 'pages';
  }
  function docKey() { return P.read + '|' + P.file; }
  function readsHtml() {
    var e = ev(), l = reads(), x = l.filter(function (y) { return y.id === P.read; })[0], left = l.filter(function (y) { return !item(y.id).read; }).length, none = entries(e).filter(function (y) { return y.missed; });
    var h = head(P.ev !== 'practice' && clockNow() < Date.parse(e.day1 + 'T15:00:00Z') ? 'Read before ' + esc(longDay(days(e)[0])) : 'Pre-reads', (l.length ? left ? left + ' of ' + X.plural(l.length, 'pre-read') + ' left, about ' + left * 10 + ' minutes. ' : 'All done. ' : '') + 'Writers can’t add or change files now, so this is everything.', btn('day', 'Full schedule', 'pd-ghost', ' data-v="' + P.day + '"'));
    if (P.ev === 'practice') h += '<div class="pd-prac"><b>Practice.</b> These writers and files are made up. Nothing is saved or sent.</div>';
    if (!x) return h + '<div class="pd-wrap"><h2 class="pd-title">Nothing to read</h2><p class="pd-by">' + (none.length ? 'The writers who booked a Live Pre-Read didn’t send files by the deadline, so those are regular pitches. You’re still paid the Pre-Read fee.' : 'No one booked a Live Pre-Read with you this time.') + '</p></div>';
    var up = l.filter(function (y) { return !item(y.id).read && y.id !== x.id; })[0], it = item(x.id);
    P.sel = x.id;
    h += '<div class="pd-rcols"><nav class="pd-nav pd-rnav" id="pd-nav" aria-label="Pre-reads">' + days(e).map(function (d) {
      var m = l.filter(function (y) { return y.day === d; });
      return m.length ? '<div class="pd-navh">' + esc(longDay(d)) + '</div>' + m.map(function (y) {
        return btn('pickread', '<span class="pd-t">' + esc(short(y.ms)) + '</span><span class="pd-n"><b>' + esc(y.w.title || 'No title') + '</b><span>' + esc(y.w.name + (y.w.genre ? ', ' + y.w.genre : '')) + '</span></span><span class="pd-chip' + (item(y.id).read ? ' pd-ok' : '') + '">' + (item(y.id).read ? 'Read' : 'To read') + '</span>', 'pd-row', ' data-id="' + esc(y.id) + '" aria-pressed="' + (y.id === x.id) + '"');
      }).join('') : '';
    }).join('') + (none.length ? '<p class="pd-meta" style="padding:10px 14px">No files came in from ' + esc(none.map(function (y) { return y.w.name; }).join(', ')) + ', so ' + (none.length > 1 ? 'those are regular pitches' : 'that’s a regular pitch') + '. You’re still paid the Pre-Read fee.</p>' : '') + '</nav>';
    h += '<main class="pd-doc" id="pd-doc"><div class="pd-dh"><div><h2 class="pd-title">' + esc(x.w.title || 'No title') + '</h2><p class="pd-meta">' + esc([x.w.name, words(x.w)].filter(Boolean).join(', ')) + '. Pitching ' + esc(wday(x.day) + ' at ' + tm(x.ms)) + '.</p></div><div class="pd-seg pd-seg2" role="group" aria-label="File">' +
      ['query', 'pages'].map(function (k) { return btn('file', k === 'query' ? 'Query letter' : 'First 5 pages', 'pd-segb', ' data-v="' + k + '" aria-pressed="' + (k === P.file) + '"' + (x.files[k] ? '' : ' disabled title="Not sent"')); }).join('') + '</div></div>' +
      '<div class="pd-dcols"><div class="pd-paper"><div id="pd-docin" data-k="' + esc(docKey()) + '"></div></div><div class="pd-side"><label class="pd-lab" for="pd-pre" style="margin-top:0">Your notes</label><p class="pd-meta">These show beside ' + esc(X.first(x.w.name)) + '’s packet during the pitch as a reminder to you. Nobody else will ever see them. ' + esc(X.first(x.w.name)) + ' will only get what you put in the scorecard.</p><textarea class="pd-ta" id="pd-pre" maxlength="8000" placeholder="What do you want to say or ask?">' + esc(it.pre) + '</textarea><span class="pd-status" id="pd-status2"></span>' +
      btn('markread', it.read ? 'Mark as unread' : up ? 'Mark read, open next' : 'Mark read', it.read ? 'pd-line pd-full' : 'pd-go') + (P.from ? '<p>' + btn('back', 'Back to ' + esc((find(P.from) || x).w.name), 'pd-link') + '</p>' : '') + '</div></div></main></div>';
    return h;
  }

  function script(name) {
    return libs[name] = libs[name] || new Promise(function (ok, no) { var s = document.createElement('script'); s.src = BASE + 'vendor/' + name; s.onload = ok; s.onerror = function () { libs[name] = null; no(new Error('lib')); }; document.head.appendChild(s); });
  }
  function pdfLib() {
    return libs.pdf = libs.pdf || import(BASE + 'vendor/pdf.min.mjs').then(function (m) { m.GlobalWorkerOptions.workerSrc = BASE + 'vendor/pdf.worker.min.mjs'; return m; }, function (e) { libs.pdf = null; throw e; });
  }
  // Word files become plain, safe HTML: only text formatting is kept.
  function clean(html) {
    var d = new DOMParser().parseFromString(html, 'text/html'), ok = { P: 1, BR: 1, EM: 1, I: 1, STRONG: 1, B: 1, U: 1, H1: 1, H2: 1, H3: 1, H4: 1, UL: 1, OL: 1, LI: 1, SUP: 1, SUB: 1, S: 1, TABLE: 1, TBODY: 1, THEAD: 1, TR: 1, TD: 1, TH: 1, BLOCKQUOTE: 1 };
    var out = document.createElement('div');
    (function walk(from, to) {
      [].forEach.call(from.childNodes, function (n) {
        if (n.nodeType === 3) return to.appendChild(document.createTextNode(n.nodeValue));
        if (n.nodeType !== 1 || /^(SCRIPT|STYLE|IFRAME|OBJECT|IMG|SVG)$/i.test(n.tagName)) return;
        if (!ok[n.tagName]) return walk(n, to);
        var c = document.createElement(n.tagName); to.appendChild(c); walk(n, c);
      });
    })(d.body, out);
    return out.innerHTML;
  }
  function loadFile(e, x, k) { // {pdf} or {html}; kept for this visit
    var key = e.id + '|' + x.preT + '|' + k;
    if (e.id === 'practice') return Promise.resolve({ html: samplePages(x, k) });
    return files[key] = files[key] || api('packet_file', { event: e.id, t: x.preT, k: k }).then(function (d) {
      if (!d.ok) throw new Error('file');
      return fetch(d.url).then(function (r) { if (!r.ok) throw new Error('file'); return r.arrayBuffer(); }).then(function (buf) {
        if (d.ext === 'pdf') return pdfLib().then(function (m) { return m.getDocument({ data: buf, isEvalSupported: false, enableXfa: false }).promise; }).then(function (pdf) { return { pdf: pdf }; });
        if (d.ext === 'docx') return script('mammoth.browser.min.js').then(function () { return window.mammoth.convertToHtml({ arrayBuffer: buf }); }).then(function (r) { return { html: clean(r.value) }; });
        return { other: true };
      });
    }).catch(function (err) { delete files[key]; throw err; });
  }
  // Writers are asked for a one-page letter and 5 pages. These allow for formatting that runs over, and match LIMIT in mine.js,
  // which refuses anything longer. A longer file that's already in stops here.
  var LIMIT = { query: { pages: 3, words: 1000 }, pages: { pages: 7, words: 2200 } };
  function shorten(html, k) { // {html, cut}
    var d = document.createElement('div'), words = 0, cut = false;
    d.innerHTML = html;
    [].slice.call(d.childNodes).forEach(function (n) { if (words >= LIMIT[k].words) { if ((n.textContent || '').trim()) cut = true; n.remove(); } else words += ((n.textContent || '').match(/\S+/g) || []).length; });
    return { html: d.innerHTML, cut: cut };
  }
  // print: draw without waiting for the screen. The packet opens in front of this tab, and browsers pause screen drawing in a tab that's behind.
  function drawPage(pdf, n, width, print) {
    return pdf.getPage(n).then(function (pg) {
      var v = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: width / v.width }), c = document.createElement('canvas');
      c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      return pg.render({ canvas: c, canvasContext: c.getContext('2d'), viewport: vp, intent: print ? 'print' : 'display' }).promise.then(function () { return c; });
    });
  }
  function drawDoc() {
    var into = el('pd-docin'), e = ev(), x = P.read && find(P.read), k = P.file, key = docKey();
    if (!into || !x) return;
    if (!x.files[k]) { into.innerHTML = '<p class="pd-meta">This writer didn’t send ' + (k === 'query' ? 'a query letter' : 'pages') + '.</p>'; return; }
    into.innerHTML = '<p class="pd-meta"><span class="apo-spin"></span>Opening…</p>';
    var here = function () { return el('pd-docin') === into && docKey() === key; };
    loadFile(e, x, k).then(function (f) {
      if (!here()) return;
      var stop = function (t) { var p = document.createElement('p'); p.className = 'pd-box'; p.innerHTML = '<b>This is where you can stop.</b> ' + t; into.appendChild(p); };
      if (f.html != null) {
        var sh = shorten(f.html, k);
        into.innerHTML = '<div class="pd-word">' + (sh.html || '<p>This file is empty.</p>') + '</div>';
        if (sh.cut) stop('The file runs longer than ' + (k === 'query' ? 'a query letter' : '5 pages') + ', so the rest isn’t shown.');
        return orig(into);
      }
      if (!f.pdf) { into.innerHTML = '<p>This file can’t be shown here.</p>'; return orig(into); }
      into.innerHTML = '';
      var w = Math.min(1700, Math.max(320, into.clientWidth) * Math.min(3, window.devicePixelRatio || 1)), chain = Promise.resolve();
      for (var n = 1; n <= Math.min(f.pdf.numPages, LIMIT[k].pages); n++) (function (n) {
        chain = chain.then(function () { return here() && drawPage(f.pdf, n, w).then(function (c) { if (!here()) return; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Page ' + n + ' of ' + f.pdf.numPages); into.appendChild(c); }); });
      })(n);
      return chain.then(function () { if (!here()) return; if (f.pdf.numPages > LIMIT[k].pages) stop('The file is ' + f.pdf.numPages + ' pages long, and only the first ' + LIMIT[k].pages + ' are shown.'); orig(into); });
    }).catch(function (err) {
      if (window.console) console.error('pre-read', err);
      if (here()) into.innerHTML = '<p>We couldn’t open this one here.</p><p>' + btn('retry', 'Try again', 'pd-line') + ' ' + btn('orig', 'Open the original file', 'pd-link') + '</p>';
    });
  }
  function orig(into) { if (P.ev === 'practice') return; var p = document.createElement('p'); p.className = 'pd-orig'; p.innerHTML = btn('orig', 'Open the original file', 'pd-link'); into.appendChild(p); }

  // ---- dialogs ----------------------------------------------------------------------------------
  var dlg = null;
  function dialog(html) {
    closeDialog();
    dlg = document.createElement('div'); dlg.id = 'apo-pdd';
    dlg.innerHTML = '<div class="pd-dlg" role="dialog" aria-modal="true" aria-label="Dialog">' + html + '</div>';
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDialog(); else click(e); });
    document.body.appendChild(dlg);
    var b = dlg.querySelector('button'); if (b) b.focus();
  }
  function closeDialog() { clearTimeout(qrT); if (dlg) dlg.remove(); dlg = null; }

  function phone() {
    dialog('<h2>Use my phone</h2><p>Making your code…</p>' + btn('dlgclose', 'Close', 'pd-line'));
    Promise.all([X.api('link_create'), script('qrcode.js')]).then(function (r) {
      var d = r[0];
      if (!dlg) return;
      if (!d.ok) return dialog('<h2>Use my phone</h2><p>' + esc(d.error === 'too_many_links' ? 'You’ve made a lot of codes in the last hour. Wait a little, or sign in on your phone with your email.' : X.errText(d)) + '</p>' + btn('dlgclose', 'Close', 'pd-line'));
      dialog('<h2>Use my phone</h2><p>Keep Zoom on this screen and your packets on your phone. Point your phone’s camera at the code.</p><div class="pd-qr">' + qr(location.origin + location.pathname + '#link=' + d.link) + '</div><p><b>You’ll be signed in already.</b> There’s nothing to download, and both screens stay on the same writer.</p><p class="pd-meta">The code works once and expires in 5 minutes. Don’t share your screen on Zoom while it’s showing.</p>' + btn('dlgclose', 'Close', 'pd-line'));
      var end = Date.now() + d.seconds * 1000;
      (function wait() {
        qrT = setTimeout(function () {
          if (!dlg) return;
          if (Date.now() > end) return dialog('<h2>That code expired</h2><p>Each one lasts 5 minutes.</p>' + btn('phone', 'Show a new code', 'pd-go') + '<p>' + btn('dlgclose', 'Close', 'pd-link') + '</p>');
          X.api('link_status', { link: d.link }).then(function (s) {
            if (!dlg) return;
            if (!s.used) return wait();
            pair();
            dialog('<h2>Your phone is connected</h2><p>Go to the next writer on either screen and the other one follows. Notes and scorecards save to both.</p>' + btn('dlgclose', 'Done', 'pd-go'));
          });
        }, 2500);
      })();
    }).catch(function () { if (dlg) dialog('<h2>Use my phone</h2><p>We couldn’t make a code just now. On your phone, open storycraftacademy.org' + esc(location.pathname) + ' and sign in with your email.</p>' + btn('dlgclose', 'Close', 'pd-line')); });
  }
  function pair() { X.S.paired = true; try { sessionStorage.setItem('apo-paired', '1'); } catch (e) {} if (P) { P.paired = true; paint(true); poll(); } }
  function qr(text) { var q = window.qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); }

  function askPrint(evId) {
    var e = evById(evId), ds = days(e), pre = entries(e).some(function (x) { return x.pre; });
    dialog('<h2>Print packet</h2><p>One page per writer, with room for notes and a paper scorecard. A one-page schedule goes on top of each day.</p><div class="pd-pick" role="radiogroup" aria-label="Which day">' +
      (ds.length > 1 ? [['both', 'Both days']] : []).concat(ds.map(function (d) { return [d, longDay(d)]; })).map(function (o, i) { return '<label><input type="radio" name="pd-pd" value="' + o[0] + '"' + (i ? '' : ' checked') + '> ' + esc(o[1]) + '</label>'; }).join('') + '</div>' +
      (pre ? '<label class="pd-chk"><input type="checkbox" id="pd-pr" checked> Include the pre-reads, behind each writer’s page</label>' : '') +
      '<p class="pd-meta">Your private notes aren’t printed.</p>' + btn('doprint', 'Make my packet', 'pd-go', ' data-ev="' + esc(evId) + '"') + '<p>' + btn('dlgclose', 'Cancel', 'pd-link') + '</p>');
  }

  // ---- the printed packet -----------------------------------------------------------------------
  // Its own window with nothing from the website in it. Every sheet is a Letter page laid out here, so page numbers are right.
  var CSS = '@page{size:letter;margin:0}*{box-sizing:border-box}html,body{margin:0;background:#8b918d;font-family:Lato,Arial,sans-serif;color:#17231E;font-size:16px;line-height:1.42;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.bar{position:sticky;top:0;z-index:2;background:#17231E;color:#fff;padding:14px 20px;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;justify-content:center;font-size:16px}.bar button{font:900 16px Lato,Arial,sans-serif;border:0;border-radius:24px;background:#E3C48F;color:#17231E;padding:12px 26px;cursor:pointer}.bar button[disabled]{opacity:.5}' +
    '.pg{width:816px;height:1055px;background:#fff;margin:18px auto;padding:50px 60px 40px;display:flex;flex-direction:column;overflow:hidden;position:relative;break-after:page}.pg:last-child{break-after:auto}.ft{margin-top:auto;padding-top:12px;display:flex;justify-content:space-between;font-size:13px;color:#4f5a54;flex:none}' +
    'h1{font:600 50px/1.05 "Cormorant Garamond",Georgia,serif;margin:0 0 6px}h2{font:600 40px/1.06 "Cormorant Garamond",Georgia,serif;margin:18px 0 0;overflow-wrap:anywhere}p{margin:0 0 12px;overflow-wrap:anywhere}' +
    '.r{display:grid;grid-template-columns:64px minmax(0,1fr) 112px 100px 40px;column-gap:14px;align-items:center;border-bottom:1px solid #b5b0a2;min-height:56px;padding:7px 0;flex:none}.r.h{font-size:13px;font-weight:900;border-bottom:2px solid #17231E;min-height:0}.r.k{min-height:34px}.r small{display:block;font-size:14px}.r>:last-child{text-align:right}.bx{display:inline-block;width:15px;height:15px;border:1.5px solid #17231E;vertical-align:-2px;margin-right:6px}' +
    '.sf{display:flex;gap:18px;align-items:center;border-top:2px solid #17231E;padding-top:14px;margin-top:auto;font-size:15px;flex:none}.sf svg{width:88px;height:88px;flex:none}.sf p{margin:0}.sf+.ft{margin-top:0}' +
    '.wh{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #17231E;padding-bottom:9px;flex:none}.wh b{font-size:23px}.tg{font-size:14px;font-weight:900;border:1.5px solid #17231E;border-radius:6px;padding:3px 9px;margin-left:6px}.lg{font-size:18px;line-height:1.45}.dl{display:grid;grid-template-columns:58px minmax(0,1fr);gap:4px 12px}.dl span{overflow-wrap:anywhere}' +
    '.nt{flex:1 1 0;min-height:96px;margin-top:4px;overflow:hidden}.nt i{display:block;height:32px;border-bottom:1px solid #a39d8c}.sc{margin-top:16px;border:1.5px solid #17231E;border-radius:10px;padding:12px 16px 18px;flex:none}.sc .t{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}.sg{display:grid;grid-template-columns:140px minmax(0,1fr);gap:7px 12px;font-size:14.5px}.sg span span{white-space:nowrap;margin-right:14px}.ln{display:flex;align-items:flex-end;gap:10px;margin-top:17px;font-size:14.5px}.ln i{flex:1;border-bottom:1px solid #17231E}' +
    '.rh{display:flex;justify-content:space-between;font-size:13px;color:#4f5a54;border-bottom:1px solid #b5b0a2;padding-bottom:7px;margin-bottom:14px;flex:none}.pdf{padding:26px 34px 26px}.pdf img{flex:1 1 auto;min-height:0;width:100%;object-fit:contain;object-position:top center}.wd{flex:1 1 auto;min-height:0;font:16px/1.7 Georgia,serif;overflow:hidden}.wd p{margin:0 0 13px}.wd h1,.wd h2,.wd h3,.wd h4{font:700 18px/1.4 Georgia,serif;margin:0 0 12px}' +
    '@media print{html,body{background:#fff}.bar{display:none!important}.pg{margin:0;box-shadow:none}}';

  function printPacket(evId, which, withReads) {
    var win = window.open('', '_blank');
    if (!win) { X.toast('Your browser blocked the packet window. Allow pop-ups for this page and try again.'); return; }
    closeDialog();
    var e = evById(evId), a = X.S.data.agent, d = win.document, tz = X.S.tz, ds = which === 'both' ? days(e) : [which];
    d.open();
    d.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=816"><title>Pitch Day packet, ' + esc(a.name) + '</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Lato:wght@400;700;900&display=swap"><style>' + CSS + '</style></head><body><div class="bar"><span id="st">Making your packet…</span><button id="go" disabled>Print or save as PDF</button></div><div id="pp"></div></body></html>');
    d.close();
    var pp = d.getElementById('pp'), st = d.getElementById('st'), pages = 0, sched = [], bad = [];
    d.getElementById('go').onclick = function () { win.print(); };
    function page(cls, html) { var p = d.createElement('div'); p.className = 'pg ' + (cls || ''); p.innerHTML = html || ''; pp.appendChild(p); pages++; return p; }
    function foot(p) { var f = d.createElement('div'); f.className = 'ft'; f.innerHTML = '<span>StoryCraft Pitch Days, ' + esc(a.name) + '</span><span>Page ' + pages + '</span>'; p.appendChild(f); }
    function over(p) { return p.scrollHeight > p.clientHeight + 1; }

    function schedule(day) {
      var l = entries(e, day), z = X.tzName(new Date(l[0].ms), tz), p, first = true, rows = [], done = {}, last = l[l.length - 1].end;
      X.slotsOf(e).forEach(function (s) {
        if (X.dayOfPT(s.ms) !== day) return;
        if (s.s === 'break') return SCTimes.isBreak(s.ms - 9e5) ? 0 : rows.push({ brk: s.ms });
        var x = l.filter(function (y) { return y.times.indexOf(s.ms) >= 0; })[0];
        if (x && !done[x.id]) { done[x.id] = 1; rows.push({ x: x }); }
      });
      while (rows.length && rows[rows.length - 1].brk) rows.pop();
      while (rows.length && rows[0].brk) rows.shift();
      function begin() {
        p = page('', '<h1>' + esc(longDay(day)) + (first ? '' : ', continued') + '</h1><p>' + esc(X.plural(l.length, 'writer') + ', ' + tm(l[0].ms) + ' to ' + tm(last) + ' ' + z + '. Join your Zoom room 15 minutes early.') + '</p><div class="r h"><span>Time</span><span>Writer and book</span><span>Good to know</span><span>Pages?</span><span>Page</span></div>');
        first = false;
      }
      function end(final) {
        if (final) { var f = d.createElement('div'); f.className = 'sf'; f.innerHTML = qr(location.origin + location.pathname) + '<p><b>Enter your scorecards online by ' + esc(X.fmt(new Date(last + 864e5), tz, { weekday: 'long', hour: 'numeric', minute: '2-digit' }) + ' ' + z) + '.</b><br>Scan to sign in to your Agent Portal, or go to storycraftacademy.org' + esc(location.pathname) + '. Questions: pitch@storycraftacademy.org</p>'; p.appendChild(f); if (over(p)) { f.remove(); foot(p); begin(); p.querySelector('.h').remove(); p.appendChild(f); } }
        foot(p);
      }
      begin();
      rows.forEach(function (r) {
        var g = d.createElement('div'), x = r.x;
        g.className = 'r' + (x ? '' : ' k');
        g.innerHTML = x ? '<b>' + esc(short(x.ms)) + '</b><span><b>' + esc(x.w.name) + '</b><small>' + esc([x.w.title, x.w.genre].filter(Boolean).join(', ')) + '</small></span><small>' + (x.pre ? '<b>Live Pre-Read</b>' : x.beginner ? 'True beginner' : x.n === 2 ? 'Second book' : '') + (x.times.length > 1 ? (x.pre || x.beginner ? '<br>' : '') + x.times.length * 15 + ' minutes' : '') + '</small><small><span class="bx"></span>Yes&nbsp;&nbsp; <span class="bx"></span>No</small><span></span>'
          : '<b>' + esc(short(r.brk)) + '</b><span>' + brk(r.brk) + '</span><span></span><span></span><span></span>';
        p.appendChild(g);
        if (g.offsetTop + g.offsetHeight > p.clientHeight - 74) { g.remove(); // room for the page number
          foot(p); begin(); p.appendChild(g); }
        if (x) sched.push([x.id, g.lastChild]);
      });
      end(true);
    }

    function paper(x) {
      return '<div class="sc"><div class="t"><b style="font-size:18px">Scorecard</b><span style="font-size:13.5px">Copy into your Agent Portal within 24 hours</span></div><div class="sg">' + X.Q.map(function (q) {
        return '<b>' + ({ category: 'Category' }[q[0]] || q[1]) + '</b><span>' + q[3].concat(x.beginner && q[0] !== 'next' ? [['na', 'N/A']] : []).map(function (o) { return '<span><i class="bx"></i>' + lab(q[0], o) + '</span> '; }).join('') + '</span>';
      }).join('') + '</div><div class="ln"><b>One thing that’s working</b><i></i></div><div class="ln"><b>One thing to change</b><i></i></div></div>';
    }
    function writer(x, extra) {
      var w = x.w, top = '<div class="wh"><span><b>' + esc(tm(x.ms)) + '</b> ' + esc(wday(x.day) + ', ' + X.tzName(new Date(x.ms), tz) + (x.times.length > 1 ? ', ' + x.times.length * 15 + ' minutes' : '')) + '</span><span>' + (x.pre ? '<span class="tg">Live Pre-Read</span>' : '') + (x.beginner ? '<span class="tg">True beginner</span>' : '') + (x.n === 2 ? '<span class="tg">Second book</span>' : '') + '</span></div>';
      var p = page('', top + '<h2>' + esc(w.title || 'No title yet') + '</h2><p style="margin-top:6px;font-size:17px"><b>' + esc(w.name) + '</b>' + (words(w) ? '<br>' + esc(words(w)) : '') + '</p>' + (w.logline ? '<p class="lg">' + esc(w.logline) + '</p>' : '') +
        '<div class="dl">' + (w.comps ? '<b>Comps</b><span>' + esc(w.comps) + '</span>' : '') + (w.bio ? '<b>Bio</b><span>' + esc(w.bio) + '</span>' : '') + (extra ? '<b>Read</b><span>' + extra + '</span>' : '') + '</div>');
      sched.forEach(function (s) { if (s[0] === x.id) s[1].textContent = pages; });
      var rest = d.createElement('div'); rest.style.cssText = 'display:flex;flex-direction:column;flex:1 1 auto;min-height:0';
      rest.innerHTML = '<b style="margin-top:18px">Notes</b><div class="nt">' + new Array(31).join('<i></i>') + '</div>' + paper(x);
      p.appendChild(rest); foot(p);
      if (over(p) || rest.scrollHeight > rest.clientHeight + 1) { // long packet: notes and scorecard get their own sheet
        rest.remove(); p.querySelector('.ft').remove(); foot(p);
        var q = page('', '<div class="wh"><span><b>' + esc(w.name) + '</b> continued</span></div>'); q.appendChild(rest); foot(q);
      }
    }
    // text pages: fill a sheet, then carry on, splitting a paragraph between words when it has to
    function flow(html, header) {
      var src = d.createElement('div'), p, b; src.innerHTML = html;
      function begin() { p = page('', '<div class="rh">' + header + '</div><div class="wd"></div>'); foot(p); b = p.querySelector('.wd'); }
      function full() { return b.scrollHeight > b.clientHeight + 1; }
      begin();
      var list = [].slice.call(src.childNodes), guard = 0;
      while (list.length && guard++ < 2000) {
        var n = list.shift(); b.appendChild(n);
        if (!full()) continue;
        var text = n.textContent || '', cuts = [], re = /\s+/g, m;
        while ((m = re.exec(text))) cuts.push(m.index);
        var lo = 0, hi = cuts.length - 1, best = -1, part = function (from, to) {
          var r = d.createRange(), c = 0, sN = null, sO = 0, eN = null, eO = 0, tw = d.createTreeWalker(n, 4), t;
          while ((t = tw.nextNode())) { var len = t.nodeValue.length; if (!sN && from <= c + len) { sN = t; sO = from - c; } if (to <= c + len) { eN = t; eO = to - c; break; } c += len; }
          r.setStart(sN || n, sN ? sO : 0); if (eN) r.setEnd(eN, eO); else r.setEnd(n, n.childNodes.length);
          var k = n.cloneNode(false); k.appendChild(r.cloneContents()); return k;
        };
        n.remove();
        if (n.nodeType === 1) while (lo <= hi) { var mid = (lo + hi) >> 1, trial = part(0, cuts[mid]); b.appendChild(trial); if (full()) hi = mid - 1; else { best = mid; lo = mid + 1; } trial.remove(); }
        if (best >= 4 && text.length - cuts[best] > 20) { b.appendChild(part(0, cuts[best])); list.unshift(part(cuts[best] + 1, text.length)); begin(); }
        else if (b.childNodes.length) { list.unshift(n); begin(); }
        else { b.appendChild(n); if (list.length) begin(); } // one thing taller than a sheet
      }
    }
    function readPages(x) {
      return ['query', 'pages'].filter(function (k) { return x.files[k]; }).reduce(function (c, k) {
        var name = k === 'query' ? 'Query letter' : 'First 5 pages', header = '<span>' + esc(name + ', ' + x.w.name) + '</span><span>' + esc(x.w.title || '') + '</span>';
        return c.then(function () { return loadFile(e, x, k); }).then(function (f) {
          if (f.html != null) return flow(shorten(f.html, k).html, header);
          if (!f.pdf) throw new Error('type');
          var c2 = Promise.resolve();
          for (var n = 1; n <= Math.min(f.pdf.numPages, LIMIT[k].pages); n++) (function (n) {
            c2 = c2.then(function () { return drawPage(f.pdf, n, 1500, true); }).then(function (cv) {
              var p = page('pdf', '<div class="rh">' + header + '</div>'), im = d.createElement('img'); im.alt = name + ', page ' + n; im.src = cv.toDataURL('image/jpeg', 0.86); p.appendChild(im); foot(p);
              return im.decode ? im.decode().catch(function () {}) : null;
            });
          })(n);
          return c2;
        }).catch(function () { bad.push(x.w.name + '’s ' + name.toLowerCase()); });
      }, Promise.resolve());
    }

    script('qrcode.js').then(function () { return Promise.race([d.fonts ? Promise.all([d.fonts.load('600 40px "Cormorant Garamond"'), d.fonts.load('16px Lato'), d.fonts.load('900 16px Lato')]).catch(function () {}) : null, new Promise(function (r) { setTimeout(r, 4000); })]); }).then(function () {
      return ds.reduce(function (c, day) {
        return c.then(function () { if (!win.closed) schedule(day); return entries(e, day).filter(function (x) { return !x.away; }).reduce(function (c2, x) {
          return c2.then(function () {
            if (win.closed) return;
            st.textContent = 'Making your packet… ' + x.w.name;
            var has = ['query', 'pages'].filter(function (k) { return x.files[k]; }).map(function (k) { return k === 'query' ? 'query letter' : 'first 5 pages'; }).join(' and ');
            writer(x, x.pre ? (withReads ? 'Their ' + has + (has.indexOf('pages') < 0 ? ' is' : ' are') + ' right behind this page.' : 'Their ' + has + (has.indexOf('pages') < 0 ? ' is' : ' are') + ' in your Agent Portal.') : '');
            return x.pre && withReads ? readPages(x) : null;
          });
        }, Promise.resolve()); });
      }, Promise.resolve());
    }).then(function () {
      if (win.closed) return;
      st.textContent = pages + ' pages, ready to print.' + (bad.length ? ' We couldn’t add ' + bad.join(', ') + '. Open ' + (bad.length > 1 ? 'those' : 'that') + ' from your portal.' : '');
      d.getElementById('go').disabled = false;
    }).catch(function (err) { if (window.console) console.error('packet', err); if (!win.closed) st.textContent = 'Something went wrong making this packet. Close this tab and try again, or email pitch@storycraftacademy.org.'; });
  }

  // ---- events -----------------------------------------------------------------------------------
  function curCard() { return P.sel.split('|')[0] + '|' + (P.card || +P.sel.split('|')[1]); }
  function sel(id) { var x = find(id); if (!x) return; P.view = 'day'; P.day = x.day; P.sel = id; P.card = x.n; P.tab = 'packet'; paint(); top_(); }
  function click(e) {
    var t = e.target.closest('[data-pd]');
    if (!t || t.disabled) return;
    var a = t.getAttribute('data-pd'), v = t.getAttribute('data-v'), id = t.getAttribute('data-id'), x;
    if (a === 'dlgclose') return closeDialog();
    if (a === 'phone') return phone();
    if (a === 'doprint') { var day = dlg.querySelector('[name=pd-pd]:checked').value, r = dlg.querySelector('#pd-pr'); return printPacket(t.getAttribute('data-ev'), day, r && r.checked); }
    if (!P) return;
    if (a === 'close') return close();
    if (a === 'print') return askPrint(P.ev);
    if (a === 'tab') { P.tab = v; return paint(); }
    if (a === 'day') { P.view = 'day'; P.from = null; if (v !== P.day || !find(P.sel) || find(P.sel).day !== v) { P.day = v; x = nowOf(v); P.sel = x.id; P.card = x.n; } start(P.ev, 'day'); return top_(); }
    if (a === 'pick') { flush(); return sel(id); }
    if (a === 'back') { flush(); if (P.view === 'reads' && P.from) { id = P.from; P.from = null; start(P.ev, 'day'); return sel(id); } return sel(nowOf(P.day).id); }
    if (a === 'start') { flush(); return goNow(find(P.sel)); }
    if (a === 'reads') { P.from = null; return start(P.ev, 'reads'); }
    if (a === 'read') { P.from = id; P.file = v; return start(P.ev, 'reads', { sel: id }); }
    if (a === 'pickread') { flush(); P.file = 'query'; pickRead(id); paint(); el('pd-doc').scrollTop = 0; if (window.innerWidth < 761) el('pd-doc').scrollIntoView(); return; }
    if (a === 'file') { P.file = v; return paint(); }
    if (a === 'retry') return drawDoc();
    if (a === 'orig') {
      var w = window.open('', '_blank'); x = find(P.read);
      return api('packet_file', { event: P.ev, t: x.preT, k: P.file }).then(function (d) { if (!d.ok) { if (w) w.close(); return X.toast(X.errText(d)); } if (w) w.location = d.url; else location.href = d.url; });
    }
    if (a === 'markread') {
      var it = item(P.read), was = it.read;
      it.read = !was; save(P.read, { read: it.read });
      if (!was) { var up = reads().filter(function (y) { return !item(y.id).read; })[0]; if (up) { P.file = 'query'; pickRead(up.id); } else X.toast('That’s all your pre-reads'); }
      paint(); if (el('pd-doc')) el('pd-doc').scrollTop = 0;
      return;
    }
    if (a === 'extra') { P.extra[P.sel.split('|')[0]] = true; P.card = 2; paint(true); return el('pd-title') && el('pd-title').focus(); }
    if (a === 'book') { P.card = +v; return paint(true); }
    if (a === 'ans') {
      var q = t.getAttribute('data-q'), cid = curCard(), p = cid.split('|'), cur = answers(p[0], +p[1])[q], val = v, d = {};
      if (q === 'category') { cur = cur || []; val = v === 'fine' || v === 'na' ? [v] : cur.indexOf(v) >= 0 ? cur.filter(function (y) { return y !== v; }) : cur.filter(function (y) { return y !== 'fine' && y !== 'na'; }).concat(v); }
      d[q] = val; item(cid).draft[q] = val; save(cid, { draft: d });
      return paint(true);
    }
    if (a === 'finish' || a === 'next') {
      x = find(P.sel); var cc = curCard().split('|');
      if (a === 'finish') {
        if (cc[1] === '2' && x.n === 1 && !answers(cc[0], 2).title) { X.toast(X.errText({ error: 'title_required' })); return el('pd-title').focus(); }
        submit(cc[0], +cc[1]);
        // one time, two books: stay for the other card if it isn't finished
      } else flush();
      var on = live(x.day), now = nowOf(x.day), nx = nextOf(x);
      if (on && x.id !== now.id) return sel(now.id);
      if (nx) return on ? goNow(nx) : sel(nx.id);
      if (!on && !unfinished(x.day).length) return close();
      P.view = 'wrap'; return paint();
    }
  }
  function input(e) {
    var t = e.target, v = t.value, d = {};
    if (t.id === 'pd-note') { item(P.sel).note = v; return save(P.sel, { note: v }, true); }
    if (t.id === 'pd-pre') { item(P.read).pre = v; return save(P.read, { pre: v }, true); }
    var k = { 'pd-work': 'work', 'pd-fix': 'fix', 'pd-title': 'title' }[t.id];
    if (k) { var c = curCard(); d[k] = v; item(c).draft[k] = v; save(c, { draft: d }, true); }
  }

  return {
    init: function (x) {
      X = x;
      try { if (sessionStorage.getItem('apo-paired')) X.S.paired = true; } catch (e) {}
      document.addEventListener('visibilitychange', function () { if (!P) return; if (document.visibilityState === 'hidden') flush(); else poll(); });
      window.addEventListener('online', function () { if (P) { flush(); poll(); } });
      window.addEventListener('beforeunload', function (e) { if (Object.keys(queue).length) { flush(); e.preventDefault(); e.returnValue = ''; } });
      window.addEventListener('popstate', function () { if (P && !/^#(pitch-day|pre-reads)=/.test(location.hash)) close(true); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dlg) closeDialog(); });
    },
    // the panel on the portal's Pitch Day card. Before packets open it says when they will, on the agent's next Pitch Day only.
    panel: function (e, main) {
      var l = entries(e), pre = l.filter(function (x) { return x.pre; }).length, B = function (a, t, c) { return '<button type="button" class="apo-btn ' + (c || 'apo-line') + '" data-apo-pd="' + a + '" data-ev="' + esc(e.id) + '">' + t + '</button>'; };
      if (e.signup.status === 'cancelled') return '';
      if (!e.packets_open || !l.length) return !main ? '' : '<div class="apo-ready"><h3>Pitch Day mode</h3><p>On Pitch Day you’ll see one writer at a time: their packet, your scorecard, and who’s next. ' + (e.packets_open ? 'It opens here as soon as a writer books you.' : 'It opens here with your writer packets on <b>' + esc(X.longDate(e.packets_at, X.S.tz)) + '</b>.') + '</p><p>Want to see how it works? Try it now with sample writers.</p><div class="apo-actions">' + B('practice', 'Try Pitch Day mode', 'apo-gold') + B('practice-reads', 'See the pre-read list') + B('practice-print', 'Print a sample packet') + '</div></div>';
      return '<div class="apo-ready"><h3>Your writer packets are ready</h3><p>Pitch Day mode shows one writer at a time, with their packet, your scorecard, and who’s next. Each day’s scorecards are due within 24 hours of your last pitch that day.</p><div class="apo-actions">' +
        B('day', 'Open Pitch Day mode', 'apo-gold') + (pre ? B('reads', 'Read ' + (pre === 1 ? 'your pre-read' : 'your ' + pre + ' pre-reads')) : '') + B('print', 'Print packet') + (X.S.phone ? '' : B('phone', 'Use my phone', 'apo-line apo-pdbig')) + '</div>' +
        '<p><button type="button" class="apo-link" data-apo-pd="practice">Practice with sample writers first</button></p></div>';
    },
    act: function (a, evId, id) { if (a === 'phone') phone(); else if (a === 'print') askPrint(evId); else if (a === 'practice') start('practice', 'day'); else if (a === 'practice-reads') start('practice', 'reads'); else if (a === 'practice-print') { practice(); askPrint('practice'); } else start(evId, a, id ? { sel: id } : {}); },
    entries: entries, close: close,
    isOpen: function () { return !!P; },
    fromHash: function () {
      var m = /^#(pitch-day|pre-reads)(?:=([\w-]+))?/.exec(location.hash);
      if (!m) return false;
      var id = m[2] || ((X.S.data.events || []).filter(function (e) { return e.packets_open && entries(e).length; })[0] || {}).id;
      return !!id && start(id, m[1] === 'pre-reads' ? 'reads' : 'day');
    }
  };
})();
