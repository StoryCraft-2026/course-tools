// StoryCraft Pitch Days Agent Portal (/pitch-days-agent-portal).
// Agents sign in with an emailed code, then manage their profile and wishlist, their hours,
// pitch cap and options for each Pitch Day, and see their schedule and writer packets.
(function () {
  'use strict';
  var root = document.getElementById('apo-root');
  if (!root) return;

  var API = 'https://npvnnwusawhymxxznvrw.supabase.co/functions/v1/agent-portal';
  var KEY = 'apo-session-v1';
  var PT = 'America/Los_Angeles', ET = 'America/New_York';
  var HOURS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]; // Pacific hour starts: 7 AM to 5 PM (last ends 9 PM ET)
  var GENRES = {
    age: ['Picture Book', 'Middle Grade', 'Young Adult', 'New Adult', 'Adult'],
    fic: ['Fantasy', 'Romantasy', 'Science Fiction', 'Speculative', 'Horror', 'Thriller', 'Suspense', 'Mystery', 'Crime', 'Romance', 'Rom-Com', 'Historical', 'Literary', 'Upmarket / Book Club', "Women's Fiction", 'Contemporary', 'Magical Realism', 'Dark Academia', 'Retellings', 'Graphic Novel', 'LGBTQ+'],
    nf: ['Memoir', 'Narrative Nonfiction', 'True Crime', 'History', 'Self-Help', 'Business', 'Health & Wellness', 'Pop Culture', 'Science']
  };
  var TZS = [['America/New_York', 'Eastern'], ['America/Chicago', 'Central'], ['America/Denver', 'Mountain'], ['America/Phoenix', 'Arizona'], ['America/Los_Angeles', 'Pacific'], ['America/Anchorage', 'Alaska'], ['Pacific/Honolulu', 'Hawaii'], ['America/Toronto', 'Toronto'], ['Europe/London', 'London'], ['Europe/Dublin', 'Dublin'], ['Europe/Paris', 'Central Europe'], ['Australia/Sydney', 'Sydney']];

  var S = { session: null, data: null, tab: 'days', edit: null, sched: {}, card: null, email: '', step: 'email', busy: false, tz: null, prof: null };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plural(n, w, ws) { return n + ' ' + (n === 1 ? w : (ws || w + 's')); }
  function first(name) { return String(name || '').split(/\s+/)[0]; }
  function initials(name) { return String(name || '?').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }

  // ---- storage --------------------------------------------------------------------------------
  function loadSession() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.token && new Date(s.exp) > new Date()) return s;
    } catch (e) {}
    return null;
  }
  function saveSession(s) { try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {} }

  // ---- time -----------------------------------------------------------------------------------
  function validTz(z) { try { new Intl.DateTimeFormat('en-US', { timeZone: z }); return true; } catch (e) { return false; } }
  function fmt(d, tz, o) { var x = { timeZone: tz }; for (var k in o) x[k] = o[k]; return new Intl.DateTimeFormat('en-US', x).format(d); }
  function tm(d, tz) { return fmt(d, tz, { hour: 'numeric', minute: '2-digit' }); }
  function tzName(d, tz) {
    try { var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(d); for (var i = 0; i < p.length; i++) if (p[i].type === 'timeZoneName') return p[i].value; } catch (e) {}
    return '';
  }
  function offset(tz, ms) { // tz offset from UTC, in ms, at instant ms
    var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ms));
    var v = {}; p.forEach(function (x) { v[x.type] = +x.value; });
    return Date.UTC(v.year, v.month - 1, v.day, v.hour % 24, v.minute, v.second) - ms;
  }
  function ptHour(day, h) { // UTC ms of h:00 Pacific on day (YYYY-MM-DD)
    var a = day.split('-'), g = Date.UTC(+a[0], +a[1] - 1, +a[2], h);
    var t = g - offset(PT, g);
    return g - offset(PT, t);
  }
  function hourOfPT(ms) { return +new Intl.DateTimeFormat('en-US', { timeZone: PT, hour: 'numeric', hourCycle: 'h23' }).format(new Date(ms)); }
  function dayOfPT(ms) { return new Date(ms).toLocaleDateString('en-CA', { timeZone: PT }); }
  function dayLabel(day, o) { var a = day.split('-'); return fmt(new Date(Date.UTC(+a[0], +a[1] - 1, +a[2], 18)), 'UTC', o || { weekday: 'short', month: 'short', day: 'numeric' }); }
  function evTitle(ev) {
    var a = ev.day1.split('-'), b = ev.day2.split('-');
    var m = dayLabel(ev.day1, { month: 'long' });
    return m + ' ' + (+a[2]) + '–' + (+b[2]) + ', ' + a[0];
  }
  function longDate(iso, tz) { return fmt(new Date(iso), tz, { weekday: 'long', month: 'long', day: 'numeric' }); }
  function ranges(times) { // [ms] sorted, 15-min slots -> [[start, end]]
    var out = [], cur = null;
    times.forEach(function (t) { if (cur && t === cur[1]) cur[1] = t + 9e5; else { cur = [t, t + 9e5]; out.push(cur); } });
    return out;
  }
  function rangeText(rs, tz) {
    return rs.map(function (r) { return tm(new Date(r[0]), tz) + '–' + tm(new Date(r[1]), tz); }).join(', ');
  }

  // ---- api ------------------------------------------------------------------------------------
  function api(action, body, fn) {
    body = body || {};
    body.action = action;
    if (S.session && !body.email) body.token = S.session.token;
    return fetch(fn ? API.replace(/[^\/]+$/, fn) : API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'server' }; }); })
      .catch(function () { return { ok: false, error: 'network' }; })
      .then(function (d) {
        if (d && d.error === 'signed_out' && S.session) { saveSession(null); S.session = null; S.data = null; renderSignIn('Your sign-in ran out. Sign in again to keep going.'); }
        return d || { ok: false, error: 'server' };
      });
  }

  var ERR = {
    network: "We couldn't reach StoryCraft. Check your connection and try again.",
    server: 'Something went wrong on our side. Try again in a minute.',
    bad_email: 'Enter a valid email address.',
    too_many_codes: "You've asked for several codes in the last hour. Wait a little, then try again.",
    email_failed: "We couldn't send the email just now. Try again in a minute, or email pitch@storycraftacademy.org.",
    code_expired: 'That code has expired. Send yourself a new one.',
    too_many_tries: 'Too many tries with that code. Send yourself a new one.',
    locked: "This Pitch Day's schedule is locked. Email pitch@storycraftacademy.org if something has to change.",
    not_open: "This Pitch Day isn't taking agent changes.",
    cancelled: 'StoryCraft has cancelled your spot for this Pitch Day. Email pitch@storycraftacademy.org with questions.',
    has_beginner_bookings: 'A true beginner has already booked you for this Pitch Day, so this option has to stay on. Email us if you need to change it.',
    has_preread_bookings: 'A writer has already booked a Live Pre-Read with you for this Pitch Day, so Live Pre-Reads have to stay on. Email us if you need to change it.',
    name_required: 'Add your name.',
    bad_image: "That file isn't a photo we can use. Try a JPG or PNG.",
    too_large: 'That photo is too big. Try a smaller one.',
    bad_request: "Something in that change didn't look right. Reload the page and try again.",
    too_early: 'This scorecard opens when the pitch starts.',
    incomplete: 'Tap one answer in each row to finish.',
    title_required: 'Add the title of the second book.',
    report_sent: 'This writer already has their Pitch Report, so this scorecard can’t change. Email pitch@storycraftacademy.org if something is wrong.',
    feedback_gone: 'This one isn’t on your list anymore. Reload the page.',
    feedback_sent: 'These notes were already sent to the writer.',
    feedback_short: 'Write at least 50 words before you send your notes.',
    not_found: 'We couldn’t find that pitch. Reload the page and try again.'
  };
  function errText(d) {
    if (!d) return ERR.server;
    if (d.error === 'wrong_code') return "That code doesn't match." + (d.tries_left > 0 ? ' ' + plural(d.tries_left, 'try', 'tries') + ' left.' : ' Send yourself a new one.');
    if (d.error === 'booked_time' && d.detail) {
      var tz = S.tz || PT;
      return 'A writer has booked or is checking out ' + d.detail.times.map(function (t) { return tm(new Date(t), tz); }).join(', ') + ' on ' + dayLabel(d.detail.day) + ', so that hour has to stay. Email pitch@storycraftacademy.org if you need to move them.';
    }
    if (d.error === 'cap_below_booked' && d.detail) return 'You already have ' + plural(d.detail.booked, 'pitch', 'pitches') + ' booked on ' + dayLabel(d.detail.day) + ', so your cap for that day can’t go below ' + d.detail.booked + '.';
    return ERR[d.error] || ERR.server;
  }

  var toastT;
  function toast(t) { var el = $('apo-toast'); el.textContent = t; el.classList.add('apo-show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('apo-show'); }, 2800); }
  function msg(id, text, kind) { var el = $(id); if (!el) return; el.className = 'apo-msg' + (text ? ' apo-show apo-' + (kind || 'err') : ''); el.textContent = text || ''; }

  // ---- sign in --------------------------------------------------------------------------------
  function kajabiEmail() {
    var u = window.Kajabi && window.Kajabi.currentSiteUser;
    if (u && u.type && u.type !== 'Guest' && String(u.id) !== '-1' && u.email) return String(u.email);
    return '';
  }

  function renderSignIn(note) {
    $('apo-who').hidden = true;
    var kEmail = kajabiEmail();
    if (!S.email) S.email = kEmail;
    var h = '<div class="apo-card apo-narrow">';
    if (S.step === 'email') {
      h += '<div class="apo-eyebrow">Welcome back</div><h2 style="font-size:34px;margin-bottom:8px">Sign in to your Agent Portal</h2>' +
        '<p class="apo-muted">Update your wishlist and bio, change your Pitch Day hours, and see your schedule and writer packets. We’ll email you a 6-digit code, and this device stays signed in for 30 days.</p>' +
        (note ? '<div class="apo-msg apo-show apo-warn">' + esc(note) + '</div>' : '') +
        '<form id="apo-f-email" novalidate><div class="apo-f"><label for="apo-email">Email you signed up with</label>' +
        '<input class="apo-in" id="apo-email" type="email" autocomplete="email" value="' + esc(S.email) + '" required></div>' +
        (kEmail && S.email === kEmail ? '<p class="apo-help" style="margin-top:-8px">From your StoryCraft account.</p>' : '') +
        '<div class="apo-msg" id="apo-m1" role="alert"></div>' +
        '<button class="apo-btn apo-gold" type="submit" id="apo-send">Email me a code</button></form>' +
        '<p class="apo-small apo-muted" style="margin-top:18px">Not signed up for StoryCraft Pitch Days yet? <a href="/pitch-days-agents">Sign up to take pitches</a>.</p>';
    } else {
      h += '<div class="apo-eyebrow">Check your email</div><h2 style="font-size:34px;margin-bottom:8px">Enter your code</h2>' +
        '<p class="apo-muted">If <b>' + esc(S.email) + '</b> is signed up for StoryCraft Pitch Days, a 6-digit code is on its way. It works for 10 minutes. Check spam if it doesn’t show up.</p>' +
        '<form id="apo-f-code" novalidate><div class="apo-f"><label for="apo-code">6-digit code</label>' +
        '<input class="apo-in apo-code" id="apo-code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" required></div>' +
        '<div class="apo-msg" id="apo-m1" role="alert"></div>' +
        '<button class="apo-btn apo-gold" type="submit" id="apo-verify">Sign in</button></form>' +
        '<p class="apo-small" style="margin-top:16px"><button type="button" class="apo-link" data-apo="resend">Send a new code</button> &nbsp;·&nbsp; <button type="button" class="apo-link" data-apo="other-email">Use a different email</button></p>' +
        '<p class="apo-small apo-muted">No code after a few minutes? The email may not match your sign-up. Write to <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a> and we’ll sort it out.</p>';
    }
    h += '</div>';
    $('apo-main').innerHTML = h;
    var f = S.step === 'email' ? $('apo-email') : $('apo-code');
    if (f) setTimeout(function () { f.focus(); }, 30);
  }

  function sendCode() {
    var email = ($('apo-email') ? $('apo-email').value : S.email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg('apo-m1', ERR.bad_email);
    S.email = email;
    var b = $('apo-send'); if (b) { b.disabled = true; b.textContent = 'Sending…'; }
    return api('request_code', { email: email }).then(function (d) {
      if (!d.ok) { if (b) { b.disabled = false; b.textContent = 'Email me a code'; } return msg('apo-m1', errText(d)); }
      S.step = 'code'; renderSignIn();
    });
  }

  function verify() {
    var code = $('apo-code').value.replace(/\D/g, '');
    if (code.length !== 6) return msg('apo-m1', 'Enter the 6 digits from the email.');
    if (S.busy) return;
    S.busy = true;
    var b = $('apo-verify'); b.disabled = true; b.textContent = 'Signing in…';
    api('verify_code', { email: S.email, code: code }).then(function (d) {
      S.busy = false;
      if (!d.ok) { b.disabled = false; b.textContent = 'Sign in'; return msg('apo-m1', errText(d)); }
      S.session = { token: d.token, exp: d.expires_at, email: S.email };
      saveSession(S.session);
      S.step = 'email';
      load();
    });
  }

  // ---- portal ---------------------------------------------------------------------------------
  function load() {
    $('apo-main').innerHTML = '<p class="apo-muted"><span class="apo-spin"></span>Loading your portal…</p>';
    api('me').then(function (d) {
      if (!d.ok) { if (S.session) $('apo-main').innerHTML = '<div class="apo-card"><div class="apo-msg apo-show apo-err">' + esc(errText(d)) + '</div><button class="apo-btn apo-line" type="button" data-apo="reload">Try again</button></div>'; return; }
      setData(d);
      render();
    });
  }

  function setData(d) {
    S.data = d;
    var tz = d.agent && d.agent.profile && d.agent.profile.tz;
    if (!S.tz) S.tz = validTz(tz) ? tz : (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ET; } catch (e) { return ET; } })();
    if (!validTz(S.tz)) S.tz = ET;
  }

  function renderWho() {
    var a = S.data.agent, w = $('apo-who');
    w.innerHTML = (a.photo ? '<img src="' + esc(a.photo) + '" alt="">' : '<span class="apo-ini">' + esc(initials(a.name)) + '</span>') +
      '<span><b>' + esc(a.name) + '</b>' + (a.agency ? '<br>' + esc(a.agency) : '') + '</span>' +
      '<button type="button" class="apo-btn apo-ghost" data-apo="signout">Sign out</button>';
    w.hidden = false;
  }

  function render() {
    renderWho();
    var h = '<div class="apo-tabs" role="tablist">' +
      '<button type="button" class="apo-tab" role="tab" data-apo-tab="days" aria-selected="' + (S.tab === 'days') + '">Pitch Days</button>' +
      '<button type="button" class="apo-tab" role="tab" data-apo-tab="profile" aria-selected="' + (S.tab === 'profile') + '">Profile & wishlist</button></div>' +
      '<div id="apo-tabbody"></div>';
    $('apo-main').innerHTML = h;
    if (S.tab === 'days') renderDays(); else renderProfile();
  }

  // -- Pitch Days tab --
  function tzSelect(id) {
    var list = TZS.slice();
    if (!list.some(function (z) { return z[0] === S.tz; })) list.unshift([S.tz, S.tz.replace(/_/g, ' ')]);
    var now = new Date();
    return '<select class="apo-in" id="' + id + '">' + list.map(function (z) {
      return '<option value="' + esc(z[0]) + '"' + (z[0] === S.tz ? ' selected' : '') + '>' + esc(z[1]) + ' (' + esc(tzName(now, z[0])) + ')</option>';
    }).join('') + '</select>';
  }

  function slotsOf(ev) { return (ev.signup && ev.signup.slots || []).map(function (s) { s.ms = Date.parse(s.t); return s; }); }

  function dayInfo(ev, day) {
    var sl = slotsOf(ev).filter(function (s) { return dayOfPT(s.ms) === day && s.s !== 'blocked'; });
    var hours = {};
    sl.forEach(function (s) { hours[hourOfPT(s.ms)] = 1; });
    return {
      slots: sl,
      hours: Object.keys(hours).map(Number).sort(function (a, b) { return a - b; }),
      booked: sl.filter(function (s) { return s.s === 'booked'; }),
      pitches: sl.filter(function (s) { return s.s !== 'break'; }).length,
      cap: ev.signup && ev.signup.caps ? ev.signup.caps[day] : null
    };
  }

  function statusPill(ev) {
    if (!ev.signup) return '<span class="apo-pill apo-p-none">Not signed up</span>';
    var st = ev.signup.status;
    if (st === 'cancelled') return '<span class="apo-pill apo-p-cancelled">Cancelled</span>';
    var p = st === 'confirmed' ? '<span class="apo-pill apo-p-confirmed">Confirmed</span>' : '<span class="apo-pill apo-p-pending">Awaiting confirmation</span>';
    if (!ev.editable) p += ' <span class="apo-pill apo-p-locked">Schedule locked</span>';
    return p;
  }

  function renderDays() {
    var evs = S.data.events || [];
    var tz = S.tz;
    var h = '<div class="apo-tzbar"><label for="apo-tz"><b>Times shown in</b></label>' + tzSelect('apo-tz') + '</div>';
    if (!evs.length) h += '<div class="apo-card"><p>No Pitch Days are open for agent sign-ups right now. We’ll email you when the next dates are announced.</p></div>';
    evs.forEach(function (ev) {
      var su = ev.signup, rates = S.data.rates || { pitch: 18, preread: 15 };
      h += '<div class="apo-card" id="apo-ev-' + esc(ev.id) + '"><div class="apo-ev-h"><div><div class="apo-eyebrow">' + esc(ev.name) + '</div><h2>' + esc(evTitle(ev)) + '</h2></div><div>' + statusPill(ev) + '</div></div>';
      if (!su) {
        h += '<p class="apo-muted">You’re not taking pitches at this Pitch Day yet. Pick your hours on Friday, Saturday or both.</p>' +
          (ev.editable ? '<div class="apo-actions"><button type="button" class="apo-btn apo-gold apo-sm" data-apo-edit="' + esc(ev.id) + '">Sign up for this Pitch Day</button></div>' : '');
      } else {
        var booked = 0, pre = 0;
        h += '<div class="apo-days">' + [ev.day1, ev.day2].map(function (day) {
          var di = dayInfo(ev, day);
          booked += di.booked.length;
          pre += di.booked.filter(function (s) { return s.b && s.b.preread; }).length;
          if (!di.slots.length) return '<div class="apo-day"><b>' + esc(dayLabel(day, { weekday: 'long', month: 'short', day: 'numeric' })) + '</b><span class="apo-muted">Not taking pitches</span></div>';
          var rs = ranges(di.slots.map(function (s) { return s.ms; }));
          return '<div class="apo-day"><b>' + esc(dayLabel(day, { weekday: 'long', month: 'short', day: 'numeric' })) + '</b>' +
            esc(rangeText(rs, tz)) + ' ' + esc(tzName(new Date(rs[0][0]), tz)) +
            '<br><span class="apo-muted">Up to ' + plural(Math.min(di.cap || di.pitches, di.pitches), 'pitch', 'pitches') + ' · ' + di.booked.length + ' booked</span></div>';
        }).join('') + '</div>';
        var p = su.pay, pay = p ? p.cents / 100 : booked * rates.pitch + pre * rates.preread;
        h += '<div class="apo-stats"><span><b>' + plural(booked, 'pitch', 'pitches') + '</b> booked</span>' +
          (pre ? '<span><b>' + plural(pre, 'Live Pre-Read') + '</b></span>' : '') +
          (p && p.slam ? '<span><b>First Pages Slam panel</b></span>' : '') + (p && p.written ? '<span><b>' + plural(p.written, 'set of written notes', 'sets of written notes') + '</b></span>' : '') + (p && p.donated ? '<span><b>' + plural(p.donated, 'scholarship fee') + '</b> donated, thank you</span>' : '') +
          '<span>Pay so far: <b>$' + pay + '</b>' + (p && p.paid ? ' ($' + p.paid / 100 + ' paid)' : '') + '</span>' +
          '<span class="apo-muted">Writer packets: ' + (ev.packets_open ? '<b>open</b>' : esc(longDate(ev.packets_at, tz))) + '</span></div>';
        var zl = (ev.rooms || []).filter(function (r) { return r.url; }).map(function (r) {
          return { url: r.url, info: r.info, t: r.from, head: dayLabel(dayOfPT(Date.parse(r.from)), { weekday: 'long', month: 'short', day: 'numeric' }) + ', ' + tm(new Date(r.from), tz) + ' to ' + tm(new Date(r.to), tz) + ' ' + tzName(new Date(r.from), tz), sub: 'Your producer is ' + r.producer + '.' };
        });
        if (ev.zoom) zl.push({ url: ev.zoom.url, info: ev.zoom.info, t: ev.slam_block_start, head: 'First Pages Slam panel', sub: 'Join at ' + tm(new Date(ev.slam_block_start), tz) + ' ' + tzName(new Date(ev.slam_block_start), tz) + ' on ' + dayLabel(ev.day2, { weekday: 'long' }) + ', 15 minutes before it starts.' });
        zl.sort(function (a, b) { return Date.parse(a.t) - Date.parse(b.t); });
        if (zl.length) h += '<div class="apo-pkt" style="margin-bottom:12px"><p class="apo-small" style="margin:0 0 8px"><b>Your Zoom links.</b> Join 15 minutes before your first time. A producer brings each writer to you.' + (zl.length > 1 ? ' Check the time on each link, because the room can change.' : '') + '</p>' + zl.map(function (z) {
          return '<div style="border-top:1px solid var(--line);padding:10px 0"><b>' + esc(z.head) + '</b><div class="apo-small apo-muted">' + esc(z.sub) + (z.info ? ' ' + esc(z.info) : '') + '</div><a class="apo-btn apo-gold apo-sm" style="margin-top:8px" href="' + esc(z.url) + '" target="_blank" rel="noopener">Join on Zoom</a></div>';
        }).join('') + '</div>';
        if (su.status === 'pending') h += '<p class="apo-small apo-muted">We’ll confirm your spot after your contract is signed. Writers see your card and times once you’re confirmed and the Pitch Day opens.</p>';
        h += '<div class="apo-actions">' +
          (ev.editable && su.status !== 'cancelled' ? '<button type="button" class="apo-btn apo-gold apo-sm" data-apo-edit="' + esc(ev.id) + '">Change hours & options</button>' : '') +
          '<button type="button" class="apo-btn apo-line apo-sm" data-apo-sched="' + esc(ev.id) + '">' + (S.sched[ev.id] ? 'Hide schedule' : (ev.packets_open ? 'Schedule & writer packets' : 'See schedule')) + '</button></div>';
      }
      if (S.edit && S.edit.ev === ev.id) h += editorHtml(ev);
      else if (S.sched[ev.id] && su) h += schedHtml(ev);
      h += '</div>';
    });
    $('apo-tabbody').innerHTML = feedbackHtml() + h;
    if (!S.jumped && location.hash === '#feedback' && $('feedback')) { S.jumped = true; $('feedback').scrollIntoView(); }
  }

  // -- written feedback --
  function feedbackHtml() {
    var l = S.data.feedback || [], todo = l.filter(function (x) { return !x.sent; }), done = l.filter(function (x) { return x.sent; });
    if (!l.length) return '';
    var name = function (x) { return x.kind === 'written_query' ? 'Query letter' : 'First 5 pages'; };
    var line = function (x) { return [x.genre, x.words ? Number(x.words).toLocaleString('en-US') + ' words' : '', x.status === 'in_progress' ? 'manuscript in progress' : ''].filter(Boolean).join(' · '); };
    return '<div class="apo-card" id="feedback"><div class="apo-eyebrow">Written feedback</div><h2 style="font-size:30px">' + (todo.length ? plural(todo.length, 'writer') + ' waiting for your notes' : 'All your notes are in') + '</h2>' + todo.map(function (x) {
      return '<div class="apo-pkt" style="margin-top:12px"><h4>' + name(x) + ': ' + esc(x.name || 'Writer') + (x.title ? ' · <i>' + esc(x.title) + '</i>' : '') + '</h4>' + (line(x) ? '<p>' + esc(line(x)) + '</p>' : '') + (x.logline ? '<p><span class="apo-k">Logline</span>' + esc(x.logline) + '</p>' : '') + (x.comps ? '<p><span class="apo-k">Comps</span>' + esc(x.comps) + '</p>' : '') +
        '<p><button type="button" class="apo-link" data-apo-fbfile="' + esc(x.id) + '">Open ' + esc(x.file || 'the file') + '</button> <span class="apo-small apo-muted">Notes due ' + esc(longDate(x.due_at, S.tz)) + '</span></p>' +
        '<label class="apo-lbl" for="apo-fb-' + esc(x.id) + '">Your notes <small>what’s working, what to change, and where you’d stop reading</small></label><textarea class="apo-in" style="min-height:220px" id="apo-fb-' + esc(x.id) + '" maxlength="20000">' + esc(S.fb && S.fb[x.id] != null ? S.fb[x.id] : x.notes) + '</textarea>' +
        '<div class="apo-actions" style="margin-top:10px"><button type="button" class="apo-btn apo-gold apo-sm" data-apo-fbsend="' + esc(x.id) + '">Send to the writer</button><button type="button" class="apo-btn apo-line apo-sm" data-apo-fbsave="' + esc(x.id) + '">Save and finish later</button></div></div>';
    }).join('') + (done.length ? '<div class="apo-sub" style="margin-top:16px">Sent</div>' + done.map(function (x) { return '<details><summary>' + name(x) + ': ' + esc(x.name || 'Writer') + (x.title ? ', ' + esc(x.title) : '') + ' · ' + esc(longDate(x.done_at, S.tz)) + '</summary><p style="white-space:pre-wrap">' + esc(x.notes) + '</p></details>'; }).join('') : '') + '</div>';
  }
  function saveFeedback(btn, id, done) {
    var el = $('apo-fb-' + id), text = el ? el.value : '';
    if (done && !window.confirm('Send these notes to the writer now? You can’t change them after that.')) return;
    btn.disabled = true;
    api('save_feedback', { id: id, notes: text, done: done }, 'scorecards').then(function (d) {
      if (!d.ok) { btn.disabled = false; return toast(errText(d)); }
      if (S.fb) delete S.fb[id];
      return api('me').then(function (m) { if (m.ok) { setData(m); } toast(done ? 'Sent. We’ve emailed the writer.' : 'Saved. The writer can’t see it yet.'); });
    });
  }

  // -- hours editor --
  function startEdit(id) {
    var ev = S.data.events.filter(function (e) { return e.id === id; })[0];
    if (!ev) return;
    var su = ev.signup || {};
    var days = {};
    [ev.day1, ev.day2].forEach(function (day) {
      var di = dayInfo(ev, day);
      days[day] = { hours: di.hours.slice(), cap: di.slots.length && di.cap ? di.cap : 12, auto: !(di.slots.length && di.cap), booked: {} };
      di.booked.forEach(function (s) { var hh = hourOfPT(s.ms); days[day].booked[hh] = (days[day].booked[hh] || 0) + 1; });
    });
    var ex = su.extras || {};
    S.edit = {
      ev: id, cur: ev.day1, days: days,
      opts: { beginners: !!su.beginners, preread: su.preread !== false, donate: !!su.donate, break_every: su.break_every || 6, extras: { slam: !!ex.slam, written_query: !!ex.written_query, written_pages: !!ex.written_pages } },
      signedUp: !!ev.signup
    };
    S.sched[id] = false;
    renderDays();
    var c = $('apo-ev-' + id); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function slamState(ev, day, h) { // 0 no clash, 1 whole hour is in the Slam break, 2 partly
    if (!ev.slam_block_start) return 0;
    var bs = Date.parse(ev.slam_block_start), be = Date.parse(ev.slam_block_end);
    var s = ptHour(day, h), e = s + 36e5, n = 0;
    for (var t = s; t < e; t += 9e5) if (t < be && t + 9e5 > bs) n++;
    return n === 4 ? 1 : n ? 2 : 0;
  }

  function fits(ev, day, hours, brk) { // pitches the hours hold, after breaks
    var times = [];
    hours.forEach(function (h) { for (var t = ptHour(day, h); t < ptHour(day, h) + 36e5; t += 9e5) {
      var bs = ev.slam_block_start ? Date.parse(ev.slam_block_start) : 0, be = ev.slam_block_end ? Date.parse(ev.slam_block_end) : 0;
      if (!(t < be && t + 9e5 > bs)) times.push(t);
    } });
    times.sort(function (a, b) { return a - b; });
    var n = 0, run = 0, prev = null;
    times.forEach(function (t) { run = prev !== null && t === prev + 9e5 ? run + 1 : 1; prev = t; if (run % (brk + 1) !== 0) n++; });
    return n;
  }

  function editorHtml(ev) {
    var E = S.edit, tz = S.tz, d = E.days[E.cur];
    var h = '<div class="apo-panel"><h3 style="font-size:24px;margin-bottom:10px">' + (E.signedUp ? 'Change your hours and options' : 'Pick your hours') + '</h3>';
    h += '<div class="apo-dtabs" role="tablist">' + [ev.day1, ev.day2].map(function (day) {
      var dd = E.days[day];
      return '<button type="button" class="apo-dtab" role="tab" data-apo-day="' + day + '" aria-selected="' + (day === E.cur) + '">' + esc(dayLabel(day, { weekday: 'long', month: 'short', day: 'numeric' })) +
        '<small>' + (dd.hours.length ? plural(dd.hours.length, 'hour') + ' · up to ' + dd.cap + ' pitches' : 'Not taking pitches') + '</small></button>';
    }).join('') + '</div>';
    h += '<p class="apo-small apo-muted">Tap the hours you can take pitches on ' + esc(dayLabel(E.cur, { weekday: 'long' })) + '. Each hour fits 4 fifteen-minute meetings. Hours with booked writers can’t be removed.</p>';
    h += '<div class="apo-hours">' + HOURS.map(function (hr) {
      var s = new Date(ptHour(E.cur, hr)), e = new Date(ptHour(E.cur, hr) + 36e5), sl = slamState(ev, E.cur, hr);
      var on = d.hours.indexOf(hr) >= 0, bk = d.booked[hr] || 0;
      var lbl = tm(s, tz) + '–' + tm(e, tz);
      if (sl === 1) return '<button type="button" class="apo-hr apo-slam" disabled><b>First Pages Slam</b><small>' + esc(lbl) + '</small></button>';
      return '<button type="button" class="apo-hr" data-apo-hr="' + hr + '" aria-pressed="' + on + '"' + (bk ? ' data-locked="1"' : '') + '><b>' + esc(lbl) + '</b><small>' + (tz === ET ? 'Eastern' : esc(tm(s, ET) + ' ET')) + (sl === 2 ? ' · 3 pitches' : '') + '</small>' + (bk ? '<span class="apo-bk">' + bk + ' booked</span>' : '') + '</button>';
    }).join('') + '</div>';
    var fit = fits(ev, E.cur, d.hours, E.opts.break_every);
    h += '<div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center"><span class="apo-lbl" style="margin:0">Most pitches on ' + esc(dayLabel(E.cur, { weekday: 'long' })) + '</span>' +
      '<span class="apo-step"><button type="button" data-apo-cap="-1" aria-label="Fewer">−</button><output>' + d.cap + '</output><button type="button" data-apo-cap="1" aria-label="More">+</button></span>' +
      '<span class="apo-lbl" style="margin:0 0 0 8px">15-minute break after every</span><span class="apo-brk" role="group" aria-label="Break after every">' +
      [4, 6, 8].map(function (n) { return '<button type="button" class="apo-chip" data-apo-brk="' + n + '" data-s="' + (E.opts.break_every === n ? 1 : 0) + '" aria-pressed="' + (E.opts.break_every === n) + '">' + n + ' pitches</button>'; }).join(' ') + '</span>' +
      '<span class="apo-small apo-muted" style="flex-basis:100%">' + (d.hours.length ? 'Your hours fit ' + plural(fit, 'pitch', 'pitches') + ' with breaks.' + (d.cap > fit ? ' <span style="color:var(--amber);font-weight:700">Add an hour or lower your cap to fill it.</span>' : '') : 'Pick hours first.') + '</span></div>';
    h += '<div class="apo-opts">' +
      '<label class="apo-opt"><input type="checkbox" data-apo-opt="beginners"' + (E.opts.beginners ? ' checked' : '') + '><span><b>Open to true beginners</b><span>Writers new to pitching, or with a manuscript not yet finished, can book a conversation with you.</span></span></label>' +
      '<label class="apo-opt"><input type="checkbox" data-apo-opt="preread"' + (E.opts.preread ? ' checked' : '') + '><span><b>Live Pre-Read sessions (+$' + ((S.data.rates || {}).preread || 15) + ' each)</b><span>Writers send their query and first 5 pages ahead; you give feedback live.</span></span></label>' +
      '<label class="apo-opt"><input type="checkbox" data-apo-opt="donate"' + (E.opts.donate ? ' checked' : '') + '><span><b>Donate my fee if I have a scholarship pitch</b><span>You might have a scholarship writer on your schedule, and never more than 2 each Pitch Day. We pay $18 for each one, the same as any other pitch, unless you tick this to give that fee to the scholarship fund.</span></span></label>' +
      '</div>' +
      '<div class="apo-sub" style="margin-top:16px">Also interested in (paid extras)</div><div class="apo-opts" style="margin-top:0">' +
      '<label class="apo-opt"><input type="checkbox" data-apo-ex="slam"' + (E.opts.extras.slam ? ' checked' : '') + '><span><b>First Pages Slam panel</b><span>Saturday, 9:00 AM Pacific</span></span></label>' +
      '<label class="apo-opt"><input type="checkbox" data-apo-ex="written_query"' + (E.opts.extras.written_query ? ' checked' : '') + '><span><b>Written query letter feedback</b></span></label>' +
      '<label class="apo-opt"><input type="checkbox" data-apo-ex="written_pages"' + (E.opts.extras.written_pages ? ' checked' : '') + '><span><b>Written first pages feedback</b></span></label></div>';
    h += '<div class="apo-msg" id="apo-m-edit" role="alert"></div><div class="apo-actions" style="margin-top:16px">' +
      '<button type="button" class="apo-btn apo-gold" data-apo="save-event">' + (E.signedUp ? 'Save changes' : 'Sign up for this Pitch Day') + '</button>' +
      '<button type="button" class="apo-btn apo-line" data-apo="cancel-edit">Cancel</button>';
    var anyBooked = Object.keys(E.days).some(function (k) { return Object.keys(E.days[k].booked).length; });
    if (E.signedUp && !anyBooked) h += '<button type="button" class="apo-link apo-danger" data-apo="withdraw" style="margin-left:auto">Withdraw from this Pitch Day</button>';
    h += '</div>';
    if (!E.signedUp) h += '<p class="apo-small apo-muted" style="margin-top:12px">You’ve already agreed to the StoryCraft Pitch Days agreements and Code of Conduct when you first signed up. These hours are added to the same agreement.</p>';
    return h + '</div>';
  }

  function saveEvent(withdraw) {
    var E = S.edit;
    var days = Object.keys(E.days).map(function (day) {
      return { day: day, hours: withdraw ? [] : E.days[day].hours, cap: E.days[day].cap };
    });
    if (!withdraw && !days.some(function (d) { return d.hours.length; })) return msg('apo-m-edit', 'Pick at least one hour, or use Cancel.');
    var btn = root.querySelector('[data-apo="save-event"]'); if (btn) { btn.disabled = true; btn.textContent = 'Saving…'; }
    var tz = S.tz;
    api('save_event', { event: E.ev, days: days, opts: E.opts }).then(function (d) {
      if (!d.ok) { if (btn) { btn.disabled = false; btn.textContent = E.signedUp ? 'Save changes' : 'Sign up for this Pitch Day'; } return msg('apo-m-edit', errText(d)); }
      var wasNew = !E.signedUp;
      S.edit = null; setData(d); S.tz = tz; render();
      toast(withdraw ? 'You’ve withdrawn from this Pitch Day' : wasNew ? (d.result && d.result.status === 'confirmed' ? 'You’re signed up and confirmed. Writers see your times once this Pitch Day opens.' : 'You’re signed up. We’ll confirm your spot.') : 'Saved');
    });
  }

  // -- schedule and packets --
  function preFiles(f) { // Live Pre-Read files: signed links that work for 2 hours after the page loads
    f = f || {};
    var out = [['query', 'Query letter'], ['pages', 'First 5 pages']].map(function (k) {
      var x = f[k[0]];
      if (!x) return '<span class="apo-muted">' + k[1] + ': not uploaded yet</span>';
      return x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + k[1] + '</a>' : '<span class="apo-muted">' + k[1] + ' (reload to open)</span>';
    });
    return out.join(' &nbsp;·&nbsp; ');
  }

  // -- scorecards --
  var Q = [
    ['hook', 'Hook', 'Could you tell what the book is and what makes it different?', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], '1 = I couldn’t tell what the book is · 4 = I could pitch it to an editor'],
    ['stakes', 'Stakes and conflict', '', [['clear', 'Clear'], ['partly', 'Partly clear'], ['unclear', 'Unclear']]],
    ['comps', 'Comps', '', [['on_target', 'On target'], ['dated', 'Dated'], ['too_big', 'Too big'], ['missing', 'Missing']]],
    ['category', 'Category, genre and word count', 'Tap any that apply, or Fine', [['fine', 'Fine'], ['words', 'Word count out of range'], ['genre', 'Genre unclear'], ['age', 'Age category unclear']]],
    ['fit', 'Fit for my list', '', [['fits', 'Fits my list'], ['strong', 'Strong, not for my list'], ['not_ready', 'Not ready yet']]],
    ['next', 'Next step', 'If you ask for pages, the writer sees your submission instructions from your profile', [['full', 'Send the full'], ['partial', 'Send a partial'], ['query', 'Query me with pages'], ['none', 'No request']]]
  ];
  function lab(k, v) { var q = Q.filter(function (x) { return x[0] === k; })[0]; return v === 'na' ? 'N/A' : (q[3].filter(function (o) { return o[0] === v; })[0] || ['', v])[1]; }
  function cardOf(ev, wk, n) { return (ev.cards || []).filter(function (c) { return c.wk === wk && c.n === n; })[0]; }

  function scoreHtml(ev, t, b, n, asksTitle) {
    var id = ev.id + '|' + b.wk + '|' + n, c = cardOf(ev, b.wk, n), open = S.card && S.card.id === id;
    if (open) return cardForm(b, n, asksTitle, c);
    if (c) return '<div class="apo-scd"><b>✓ Scored' + (n === 2 ? ': ' + esc(c.title || 'second book') : '') + '</b> <span class="apo-muted">Hook ' + esc(lab('hook', c.a.hook)) + ' · ' + esc(lab('next', c.a.next)) + '</span>' +
      (c.sent ? '<span class="apo-muted"> · in the writer’s Pitch Report</span>' : ' <button type="button" class="apo-link apo-noprint" data-apo-score="' + esc(id) + '" data-t="' + esc(t) + '">Change</button>') + '</div>';
    if (!b.score) return '';
    return '<div class="apo-actions apo-noprint" style="margin-top:8px"><button type="button" class="apo-btn ' + (n === 1 ? 'apo-gold' : 'apo-line') + ' apo-sm" data-apo-score="' + esc(id) + '" data-t="' + esc(t) + '">' + (n === 1 ? 'Score this pitch' : 'Score a second book') + '</button></div>';
  }

  function cardForm(b, n, asksTitle, c) {
    var a = S.card.a, h = '<div class="apo-form" id="apo-card"><h4>' + (c ? 'Change this scorecard' : n === 2 ? 'Second book' : 'Your scorecard') + '</h4>' +
      (asksTitle ? '<div class="apo-f"><label for="apo-sc-title">Title of the second book</label><input class="apo-in" id="apo-sc-title" maxlength="200" value="' + esc(a.title || '') + '"></div>' : '');
    Q.forEach(function (q) {
      var v = a[q[0]], opts = q[3].concat(S.card.beginner && q[0] !== 'next' ? [['na', 'N/A']] : []);
      h += '<div class="apo-q"><div class="apo-lbl" id="apo-q-' + q[0] + '">' + q[1] + '</div>' + (q[2] ? '<p class="apo-help" style="margin:0 0 6px">' + q[2] + '</p>' : '') + '<div class="apo-os" role="group" aria-labelledby="apo-q-' + q[0] + '">' +
        opts.map(function (o) { return '<button type="button" class="apo-o" data-apo-ans="' + q[0] + '" data-v="' + o[0] + '" aria-pressed="' + (q[0] === 'category' ? (v || []).indexOf(o[0]) >= 0 : v === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>' + (q[4] ? '<p class="apo-help" style="margin:6px 0 0">' + q[4] + '</p>' : '') + '</div>';
    });
    h += '<div class="apo-f"><label for="apo-sc-work">One thing that’s working</label><input class="apo-in" id="apo-sc-work" maxlength="600" value="' + esc(a.work || '') + '"></div>' +
      '<div class="apo-f"><label for="apo-sc-fix">One thing to change before querying</label><input class="apo-in" id="apo-sc-fix" maxlength="600" value="' + esc(a.fix || '') + '"></div>' +
      (S.card.beginner ? '<p class="apo-help">This writer is a true beginner. Use N/A for anything you didn’t cover.</p>' : '');
    return h + '<div class="apo-msg" id="apo-m-card" role="alert"></div><div class="apo-actions" style="margin-top:12px"><button type="button" class="apo-btn apo-gold" data-apo="save-card">Save scorecard</button><button type="button" class="apo-btn apo-line" data-apo="cancel-card">Cancel</button></div></div>';
  }

  function keepCard() { ['title', 'work', 'fix'].forEach(function (k) { var el = $('apo-sc-' + k); if (el) S.card.a[k] = el.value; }); }
  function openCard(id, t) {
    var p = id.split('|'), ev = S.data.events.filter(function (e) { return e.id === p[0]; })[0], c = cardOf(ev, p[1], +p[2]);
    var mine = slotsOf(ev).filter(function (s) { return s.b && s.b.wk === p[1]; });
    S.card = { id: id, ev: p[0], n: +p[2], t: t, beginner: mine.some(function (s) { return s.b.beginner; }), a: c ? JSON.parse(JSON.stringify(c.a)) : {} };
    if (c && c.title) S.card.a.title = c.title;
    renderDays();
    var el = $('apo-card'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function saveCard(btn) {
    keepCard();
    var a = S.card.a, miss = Q.filter(function (q) { return q[0] === 'category' ? !(a.category || []).length : !a[q[0]]; })[0];
    if (miss) return msg('apo-m-card', 'Still to answer: ' + miss[1] + '.');
    btn.disabled = true; btn.textContent = 'Saving…';
    api('save_score', { event: S.card.ev, t: S.card.t, n: S.card.n, answers: a }, 'scorecards').then(function (d) { return d.ok ? api('me') : d; }).then(function (d) {
      if (!d.ok) { btn.disabled = false; btn.textContent = 'Save scorecard'; return msg('apo-m-card', errText(d)); }
      S.card = null; var y = window.scrollY; setData(d); renderDays(); window.scrollTo(0, y); toast('Scorecard saved');
    });
  }

  // -- Pitch Day Report: who the agent asked for pages --
  function reportHtml(ev) {
    var cs = ev.cards || []; if (!cs.length) return '';
    var yes = cs.filter(function (c) { return /full|partial|query/.test(c.a.next); }), no = cs.filter(function (c) { return yes.indexOf(c) < 0; });
    var line = function (c) { return [c.genre, c.words ? Number(c.words).toLocaleString('en-US') + ' words' : ''].filter(Boolean).join(' · '); };
    return '<div class="apo-panel"><h3 style="font-size:24px;margin-bottom:4px">Your Pitch Day Report</h3><p class="apo-small apo-muted">Built from your scorecards. We email you a copy when your last one is in.</p>' +
      (yes.length ? yes.map(function (c) {
        return '<div class="apo-pkt"><span class="apo-tag">' + esc({ full: 'Full requested', partial: 'Partial requested', query: 'Query with pages' }[c.a.next]) + '</span><h4>' + esc(c.title || 'Untitled') + '</h4><p>' + esc(c.name || 'Writer') + ' · <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' + (line(c) ? '<br>' + esc(line(c)) : '') + '</p>' + (c.logline ? '<p>' + esc(c.logline) + '</p>' : '') +
          (c.a.work || c.a.fix ? '<p><span class="apo-k">Your note</span>' + esc([c.a.work, c.a.fix].filter(Boolean).join(' / ')) + '</p>' : '') + '</div>';
      }).join('') : '<p>No requests so far.</p>') +
      (no.length ? '<div class="apo-sub" style="margin-top:16px">No request this time</div><p class="apo-small">' + no.map(function (c) { return esc((c.title || 'Untitled') + ', ' + (c.name || 'writer')); }).join('<br>') + '</p>' : '') + '</div>';
  }

  function schedHtml(ev) {
    var tz = S.tz, h = '<div class="apo-panel apo-sched">', times = {}, books = {}, seen = {};
    slotsOf(ev).forEach(function (s) { if (s.b && s.b.wk) { times[s.b.wk] = (times[s.b.wk] || 0) + 1; var k = s.b.w && s.b.w.title; if (k) { books[s.b.wk] = books[s.b.wk] || []; if (books[s.b.wk].indexOf(k) < 0) books[s.b.wk].push(k); } } });
    if (!ev.packets_open) h += '<p class="apo-small apo-muted">Writer packets (name, book, logline, comps, bio) open here on ' + esc(longDate(ev.packets_at, tz)) + ', five days before Pitch Day. Until then you can see which times are booked.</p>';
    else h += '<div class="apo-actions apo-noprint" style="margin-bottom:8px"><button type="button" class="apo-btn apo-line apo-sm" data-apo="print">Print packets</button></div>';
    [ev.day1, ev.day2].forEach(function (day) {
      var di = dayInfo(ev, day);
      var sl = slotsOf(ev).filter(function (s) { return dayOfPT(s.ms) === day; });
      if (!sl.length) return;
      h += '<h3 style="font-size:22px;margin:14px 0 4px">' + esc(dayLabel(day, { weekday: 'long', month: 'long', day: 'numeric' })) + ' <span class="apo-small apo-muted" style="font-family:Lato,sans-serif">' + esc(tzName(new Date(sl[0].ms), tz)) + '</span></h3>';
      var prevKey = null;
      sl.forEach(function (s) {
        var row = '<div class="apo-srow"><div class="apo-t">' + esc(tm(new Date(s.ms), tz)) + '</div><div>';
        if (s.s === 'booked') {
          var b = s.b || {}, w = b.w, cont = w && prevKey === w.key;
          row += '<span class="apo-tag">Booked</span>' + (b.preread ? '<span class="apo-tag apo-g">Live Pre-Read</span>' : '') + (b.beginner ? '<span class="apo-tag apo-g">True beginner</span>' : '') +
            (b.no_show ? '<span class="apo-tag apo-g">Didn’t join</span>' : '') + (b.purpose === 'book2' ? '<span class="apo-tag">Second book</span>' : b.purpose === 'talk' ? '<span class="apo-tag">More time to talk</span>' : '');
          if (cont) row += '<div class="apo-small apo-muted">Continues with ' + esc(w.name || 'the same writer') + '</div>';
          else if (w) {
            row += '<div class="apo-pkt"><h4>' + esc(w.name || 'Writer') + (w.title ? ' · <i>' + esc(w.title) + '</i>' : '') + '</h4>' +
              ((w.genre || w.words || w.status === 'in_progress') ? '<p><span class="apo-k">Book</span>' + esc([w.genre, w.words ? Number(w.words).toLocaleString('en-US') + ' words' : '', w.status === 'in_progress' ? 'manuscript in progress' : ''].filter(Boolean).join(' · ')) + '</p>' : '') +
              (w.logline ? '<p><span class="apo-k">Logline</span>' + esc(w.logline) + '</p>' : '') +
              (w.comps ? '<p><span class="apo-k">Comps</span>' + esc(w.comps) + '</p>' : '') +
              (w.bio ? '<p><span class="apo-k">Bio</span>' + esc(w.bio) + '</p>' : '') +
              (b.preread ? '<p><span class="apo-k">Pre-Read</span>' + preFiles(w.files) + '</p>' : '') +
              (!w.title && !w.logline ? '<p class="apo-muted">This writer hasn’t added their book details yet.</p>' : '') + '</div>';
          }
          prevKey = w ? w.key : null;
          if (w && !b.no_show) { // one scorecard per writer; a second one when they had more than one time
            var k = seen[b.wk] = (seen[b.wk] || 0) + 1;
            if (k === 1) row += scoreHtml(ev, s.t, b, 1);
            if (k === times[b.wk] && k > 1 && (cardOf(ev, b.wk, 1) || (books[b.wk] || []).length > 1)) row += scoreHtml(ev, s.t, b, 2, (books[b.wk] || []).length < 2);
          }
        } else {
          prevKey = null;
          row += s.s === 'break' ? '<span class="apo-st-break">Break</span>' : s.s === 'blocked' ? '<span class="apo-st-blocked">Not open to writers</span>' : '<span class="apo-st-open">Open</span>';
        }
        h += row + '</div></div>';
      });
      if (di.cap && di.cap < di.pitches) h += '<p class="apo-small apo-muted" style="margin-top:6px">Your cap is ' + di.cap + ' pitches, so once ' + di.cap + ' are booked the rest of the day closes.</p>';
    });
    h += '<p class="apo-small apo-muted" style="margin-top:14px">Each writer gets a <b>Score this pitch</b> button when their time starts. It takes about a minute, and your answers go into their Pitch Report. Each day’s scorecards are due within 24 hours of your last pitch that day.</p>';
    return h + '</div>' + reportHtml(ev);
  }

  // -- Profile tab --
  function renderProfile() {
    var a = S.data.agent, p = a.profile || {}, w = a.wishlist || {};
    var g = p.genres || { y: w.tags || [], n: [] };
    S.prof = { g: {}, sections: (w.sections || []).map(function (s) { return [s[0], (s[1] || []).join('\n')]; }) };
    (g.y || []).forEach(function (x) { S.prof.g[x] = 1; });
    (g.n || []).forEach(function (x) { S.prof.g[x] = 2; });
    if (!S.prof.sections.length) S.prof.sections.push(["What I'm looking for", '']);
    var f = function (id, label, val, o) {
      o = o || {};
      return '<div class="apo-f"><label for="apo-p-' + id + '">' + label + (o.opt ? ' <small>(optional)</small>' : '') + '</label>' +
        (o.area ? '<textarea class="apo-in" id="apo-p-' + id + '" rows="' + (o.rows || 4) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '>' + esc(val || '') + '</textarea>'
          : '<input class="apo-in" id="apo-p-' + id + '" value="' + esc(val || '') + '"' + (o.type ? ' type="' + o.type + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '>') +
        (o.help ? '<div class="apo-help">' + o.help + '</div>' : '') + '</div>';
    };
    var h = '<div class="apo-card"><h2 style="font-size:28px;margin-bottom:4px">About you</h2><p class="apo-muted apo-small">Your name, agency, photo and bio show on your card on the writer booking page.</p>' +
      '<div class="apo-photo">' + (a.photo ? '<img src="' + esc(a.photo) + '" alt="Your photo">' : '<span class="apo-ini">' + esc(initials(a.name)) + '</span>') +
      '<div><label class="apo-btn apo-line apo-sm" for="apo-photo-in" style="cursor:pointer">Upload a new photo</label><input type="file" id="apo-photo-in" accept="image/*" class="apo-sr"><div class="apo-help">A square-ish headshot works best. We resize it for you.</div><div class="apo-msg" id="apo-m-photo" role="alert"></div></div></div>' +
      '<div class="apo-row">' + f('name', 'Full name', a.name) + f('agency', 'Agency', a.agency) + '</div>' +
      '<div class="apo-row">' + f('title', 'Title', p.title, { opt: 1, ph: 'Literary Agent' }) + f('pronouns', 'Pronouns', p.pronouns, { opt: 1, ph: 'she/her' }) + '</div>' +
      '<div class="apo-row">' + f('phone', 'Phone', p.phone, { opt: 1, type: 'tel', help: 'Only for StoryCraft to reach you on Pitch Day.' }) + f('cc', 'Assistant to copy on emails', p.cc, { opt: 1, type: 'email' }) + '</div>' +
      '<div class="apo-row">' + f('email', 'Sign-in email', a.email, {}) .replace('<input', '<input disabled') + '<div class="apo-f"><label for="apo-p-open">Currently</label><select class="apo-in" id="apo-p-open">' +
      ['Open to queries', 'Closed except for requests'].map(function (o) { return '<option' + (p.open === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></div></div>' +
      f('bio', 'Bio', p.bio, { area: 1, rows: 5, ph: 'Third person, 75 to 150 words: your agency, a few clients or sales, and what you’re known for.' }) +
      f('requests', 'How writers send pages you request', p.requests, { area: 1, rows: 2, help: 'Shown to writers you request pages from.' }) +
      f('mswl_url', 'MSWL or submissions page link', p.mswl_url, { opt: 1, ph: 'https://' }) +
      '<div class="apo-lbl">Website and social links <small>(optional)</small></div><p class="apo-help" style="margin:0">Fill in only the ones you’re active on. Just type your handle: the first part of each link is already there. Writers see these on your profile.</p><div class="sc-socs">' +
      SCSocials.list.map(function (s) {
        return '<div class="apo-f"><label for="apo-p-s_' + s.k + '">' + s.n + '</label><div class="sc-soc"><span>' + s.pre + '</span><input class="apo-in" id="apo-p-s_' + s.k + '" data-apo-soc="' + s.k + '" value="' + esc((p.socials || {})[s.k] || '') + '" placeholder="' + s.ph + '" autocapitalize="none" autocorrect="off" spellcheck="false"></div></div>';
      }).join('') + '</div>' +
      '<p class="apo-help" style="margin-top:-4px">To change your sign-in email, write to <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a>.</p></div>';

    h += '<div class="apo-card"><h2 style="font-size:28px;margin-bottom:4px">Your wishlist</h2><p class="apo-muted apo-small">What writers see on your card when they choose who to book. Tap once for “yes please,” twice for “no.”</p>' +
      ['age', 'fic', 'nf'].map(function (k) {
        return '<div class="apo-sub">' + { age: 'Age category', fic: 'Fiction', nf: 'Nonfiction' }[k] + '</div><div class="apo-chips">' + GENRES[k].map(function (x) {
          return '<button type="button" class="apo-chip" data-apo-g="' + esc(x) + '" data-s="' + (S.prof.g[x] || 0) + '">' + esc(x) + '</button>';
        }).join('') + '</div>';
      }).join('') +
      f('genre_note', 'Genre notes', p.genre_note, { opt: 1, ph: 'e.g. Romantasy only if the romance leads' }) +
      f('short', 'One-line wishlist', w.short, { help: 'The line under your name on your card. Up to 200 characters.' }) +
      '<div class="apo-lbl" style="margin-top:6px">Full wishlist</div><p class="apo-help" style="margin:-2px 0 10px">Writers see this when they tap “Read full wishlist.” One point per line.</p><div id="apo-secs"></div>' +
      '<button type="button" class="apo-btn apo-line apo-sm" data-apo="add-sec">Add a section</button>' +
      '<div style="margin-top:18px">' + f('likes', 'What you love in a pitch', p.likes, { area: 1, rows: 3, opt: 1 }) + '</div>' +
      '<label class="apo-opt" style="margin-bottom:10px"><input type="checkbox" id="apo-p-teach"' + (p.teach ? ' checked' : '') + '><span><b>I’d like to teach a StoryCraft workshop</b><span>$150 plus commission</span></span></label>' +
      f('topics', 'Workshop topics', p.topics, { opt: 1 }) +
      '<div class="apo-sub" style="margin-top:18px">Preview</div><div class="apo-prev" id="apo-prev"></div></div>' +
      '<div class="apo-save"><button type="button" class="apo-btn apo-gold" data-apo="save-profile">Save profile</button><span class="apo-small apo-muted">Changes show on the writer booking page right away once you’re confirmed.</span><div class="apo-msg" id="apo-m-prof" role="alert" style="flex-basis:100%;margin:0"></div></div>';
    $('apo-tabbody').innerHTML = h;
    renderSecs();
    renderPreview();
  }

  function renderSecs() {
    $('apo-secs').innerHTML = S.prof.sections.map(function (s, i) {
      return '<div class="apo-sec"><div class="apo-sec-h"><input class="apo-in" data-apo-sh="' + i + '" value="' + esc(s[0]) + '" placeholder="Section heading" aria-label="Section heading">' +
        '<button type="button" class="apo-link apo-danger" data-apo-rmsec="' + i + '">Remove</button></div>' +
        '<textarea class="apo-in" data-apo-sb="' + i + '" rows="4" aria-label="Points, one per line" placeholder="One point per line">' + esc(s[1]) + '</textarea></div>';
    }).join('');
    var add = root.querySelector('[data-apo="add-sec"]'); if (add) add.hidden = S.prof.sections.length >= 6;
  }

  function readProfile() {
    var v = function (id) { var el = $('apo-p-' + id); return el ? el.value.trim() : ''; };
    var y = [], n = [];
    Object.keys(S.prof.g).forEach(function (k) { if (S.prof.g[k] === 1) y.push(k); else if (S.prof.g[k] === 2) n.push(k); });
    var sections = S.prof.sections.map(function (s) {
      return [s[0].trim(), s[1].split('\n').map(function (l) { return l.replace(/^[\s•\-*]+/, '').trim(); }).filter(Boolean)];
    }).filter(function (s) { return s[0] && s[1].length; });
    var w0 = S.data.agent.wishlist || {}, socials = {};
    SCSocials.list.forEach(function (s) { var x = SCSocials.clean(s.k, v('s_' + s.k)); if (x) socials[s.k] = x; });
    return {
      name: v('name'), agency: v('agency'),
      profile: { title: v('title'), pronouns: v('pronouns'), phone: v('phone'), cc: v('cc'), bio: v('bio'), requests: v('requests'), socials: socials, mswl_url: v('mswl_url'), open: v('open'), genre_note: v('genre_note'), likes: v('likes'), topics: v('topics'), teach: !!($('apo-p-teach') && $('apo-p-teach').checked), genres: { y: y, n: n }, tz: S.tz },
      wishlist: { tags: y.slice(0, 12), short: v('short'), sections: sections, src: w0.src || (v('mswl_url') ? 'MSWL: ' + v('mswl_url') : '') }
    };
  }

  function renderPreview() {
    var el = $('apo-prev'); if (!el) return;
    var r = readProfile(), w = r.wishlist;
    el.innerHTML = '<h3>' + esc(r.name) + '</h3><p class="apo-muted apo-small" style="margin:0 0 8px">' + esc(r.agency) + '</p>' +
      '<div>' + w.tags.map(function (t) { return '<span class="apo-tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      (w.short ? '<p style="margin-top:6px">' + esc(w.short) + '</p>' : '<p class="apo-muted">Add a one-line wishlist.</p>') +
      w.sections.map(function (s) { return '<h4>' + esc(s[0]) + '</h4><ul>' + s[1].map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>'; }).join('') +
      (SCSocials.links(r.profile.socials).length ? '<h4>Find ' + esc(first(r.name)) + ' online</h4><p>' + SCSocials.links(r.profile.socials).map(function (x) { return '<a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.l) + '</a>'; }).join(' · ') + '</p>' : '');
  }

  function saveProfile() {
    var r = readProfile();
    var badSoc = SCSocials.list.filter(function (s) { return !SCSocials.ok(s.k, r.profile.socials[s.k]); })[0];
    if (badSoc) { $('apo-p-s_' + badSoc.k).focus(); return msg('apo-m-prof', 'Check your ' + badSoc.n + (badSoc.k === 'website' ? ' address. Try something like youragency.com.' : ' handle. Type just the handle, with no spaces.')); }
    if (r.name.length < 2) return msg('apo-m-prof', ERR.name_required);
    if (!r.agency) return msg('apo-m-prof', 'Add your agency.');
    var btn = root.querySelector('[data-apo="save-profile"]'); btn.disabled = true; btn.textContent = 'Saving…';
    api('save_profile', r).then(function (d) {
      btn.disabled = false; btn.textContent = 'Save profile';
      if (!d.ok) return msg('apo-m-prof', errText(d));
      setData(d); renderWho(); msg('apo-m-prof', ''); toast('Profile saved');
    });
  }

  function uploadPhoto(file) {
    if (!file || !/^image\//.test(file.type)) return msg('apo-m-photo', ERR.bad_image);
    msg('apo-m-photo', 'Uploading…', 'ok');
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      var max = 800, sc = Math.min(1, max / Math.max(img.width, img.height));
      var c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      api('upload_photo', { data: c.toDataURL('image/jpeg', 0.86) }).then(function (d) {
        if (!d.ok) return msg('apo-m-photo', errText(d));
        setData(d); renderWho();
        var img2 = root.querySelector('.apo-photo img, .apo-photo .apo-ini');
        if (img2) img2.outerHTML = '<img src="' + esc(d.agent.photo) + '" alt="Your photo">';
        msg('apo-m-photo', 'Photo updated.', 'ok');
      });
    };
    img.onerror = function () { URL.revokeObjectURL(url); msg('apo-m-photo', ERR.bad_image); };
    img.src = url;
  }

  // ---- events ---------------------------------------------------------------------------------
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'apo-f-email') sendCode();
    else if (e.target.id === 'apo-f-code') verify();
  });

  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-apo],[data-apo-tab],[data-apo-edit],[data-apo-sched],[data-apo-day],[data-apo-hr],[data-apo-cap],[data-apo-brk],[data-apo-g],[data-apo-rmsec],[data-apo-score],[data-apo-ans],[data-apo-fbfile],[data-apo-fbsend],[data-apo-fbsave]');
    if (!t) return;
    if (t.hasAttribute('data-apo-fbsend')) return saveFeedback(t, t.getAttribute('data-apo-fbsend'), true);
    if (t.hasAttribute('data-apo-fbsave')) return saveFeedback(t, t.getAttribute('data-apo-fbsave'), false);
    if (t.hasAttribute('data-apo-fbfile')) {
      var w = window.open('', '_blank');
      api('feedback_file', { id: t.getAttribute('data-apo-fbfile') }, 'scorecards').then(function (d) { if (!d.ok) { if (w) w.close(); return toast(errText(d)); } if (w) w.location = d.url; else location.href = d.url; });
      return;
    }
    var a = t.getAttribute('data-apo');
    if (a === 'resend') { S.step = 'email'; renderSignIn(); sendCode(); return; }
    if (a === 'other-email') { S.step = 'email'; S.email = ''; renderSignIn(); return; }
    if (a === 'reload') { load(); return; }
    if (a === 'signout') { api('sign_out'); saveSession(null); S.session = null; S.data = null; S.edit = null; S.step = 'email'; renderSignIn('You’re signed out on this device.'); return; }
    if (a === 'print') { window.print(); return; }
    if (a === 'save-card') { saveCard(t); return; }
    if (a === 'cancel-card') { S.card = null; renderDays(); return; }
    if (t.hasAttribute('data-apo-score')) { openCard(t.getAttribute('data-apo-score'), t.getAttribute('data-t')); return; }
    if (t.hasAttribute('data-apo-ans')) {
      var qk = t.getAttribute('data-apo-ans'), qv = t.getAttribute('data-v'), ca = S.card.a;
      if (qk === 'category') {
        var cur = ca.category || [], at = cur.indexOf(qv);
        ca.category = qv === 'fine' || qv === 'na' ? [qv] : at >= 0 ? cur.filter(function (x) { return x !== qv; }) : cur.filter(function (x) { return x !== 'fine' && x !== 'na'; }).concat(qv);
      } else ca[qk] = qv;
      [].forEach.call(t.parentNode.children, function (o) { var v = o.getAttribute('data-v'); o.setAttribute('aria-pressed', String(qk === 'category' ? ca.category.indexOf(v) >= 0 : ca[qk] === v)); });
      msg('apo-m-card', ''); return;
    }
    if (a === 'cancel-edit') { S.edit = null; renderDays(); return; }
    if (a === 'save-event') { saveEvent(false); return; }
    if (a === 'withdraw') { if (window.confirm('Withdraw from this Pitch Day? Your hours will be removed. You can sign up again until the schedule locks.')) saveEvent(true); return; }
    if (a === 'save-profile') { saveProfile(); return; }
    if (a === 'add-sec') { syncSecs(); if (S.prof.sections.length < 6) S.prof.sections.push(['', '']); renderSecs(); return; }
    if (t.hasAttribute('data-apo-rmsec')) { syncSecs(); S.prof.sections.splice(+t.getAttribute('data-apo-rmsec'), 1); renderSecs(); renderPreview(); return; }
    if (t.hasAttribute('data-apo-tab')) { S.tab = t.getAttribute('data-apo-tab'); S.edit = null; render(); return; }
    if (t.hasAttribute('data-apo-edit')) { startEdit(t.getAttribute('data-apo-edit')); return; }
    if (t.hasAttribute('data-apo-sched')) { var id = t.getAttribute('data-apo-sched'); S.sched[id] = !S.sched[id]; if (S.edit && S.edit.ev === id) S.edit = null; renderDays(); return; }
    if (t.hasAttribute('data-apo-day')) { S.edit.cur = t.getAttribute('data-apo-day'); renderDays(); return; }
    if (t.hasAttribute('data-apo-hr')) {
      var d = S.edit.days[S.edit.cur], hr = +t.getAttribute('data-apo-hr'), i = d.hours.indexOf(hr);
      if (i >= 0) {
        if (t.getAttribute('data-locked')) { msg('apo-m-edit', 'A writer has booked this hour, so it has to stay. Email pitch@storycraftacademy.org if you need to move them.'); return; }
        d.hours.splice(i, 1);
      } else { d.hours.push(hr); d.hours.sort(function (x, y) { return x - y; }); }
      if (d.auto) { var evA = S.data.events.filter(function (x) { return x.id === S.edit.ev; })[0]; d.cap = Math.max(1, Math.min(12, fits(evA, S.edit.cur, d.hours, S.edit.opts.break_every))); }
      renderDays(); return;
    }
    if (t.hasAttribute('data-apo-brk')) { S.edit.opts.break_every = +t.getAttribute('data-apo-brk'); renderDays(); return; }
    if (t.hasAttribute('data-apo-cap')) {
      var dc = S.edit.days[S.edit.cur], nb = 0;
      dc.auto = false;
      Object.keys(dc.booked).forEach(function (k) { nb += dc.booked[k]; });
      dc.cap = Math.max(Math.max(1, nb), Math.min(30, dc.cap + +t.getAttribute('data-apo-cap')));
      renderDays(); return;
    }
    if (t.hasAttribute('data-apo-g')) {
      var k = t.getAttribute('data-apo-g'), s = ((S.prof.g[k] || 0) + 1) % 3;
      if (s) S.prof.g[k] = s; else delete S.prof.g[k];
      t.setAttribute('data-s', s); renderPreview(); return;
    }
  });

  function syncSecs() {
    root.querySelectorAll('[data-apo-sh]').forEach(function (el) { S.prof.sections[+el.getAttribute('data-apo-sh')][0] = el.value; });
    root.querySelectorAll('[data-apo-sb]').forEach(function (el) { S.prof.sections[+el.getAttribute('data-apo-sb')][1] = el.value; });
  }

  root.addEventListener('change', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-apo-soc')) { t.value = SCSocials.clean(t.getAttribute('data-apo-soc'), t.value); renderPreview(); return; }
    if (t.id === 'apo-tz') { if (S.card) keepCard(); S.tz = t.value; renderDays(); return; }
    if (t.id === 'apo-photo-in') { uploadPhoto(t.files && t.files[0]); t.value = ''; return; }
    if (t.hasAttribute('data-apo-opt')) { S.edit.opts[t.getAttribute('data-apo-opt')] = t.checked; return; }
    if (t.hasAttribute('data-apo-ex')) { S.edit.opts.extras[t.getAttribute('data-apo-ex')] = t.checked; return; }
  });

  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-apo-sh') || t.hasAttribute('data-apo-sb')) { syncSecs(); renderPreview(); return; }
    if (/^apo-fb-/.test(t.id || '')) { S.fb = S.fb || {}; S.fb[t.id.slice(7)] = t.value; return; }
    if (/^apo-p-/.test(t.id || '')) renderPreview();
    if (t.id === 'apo-code' && t.value.replace(/\D/g, '').length === 6) verify();
  });

  // ---- start ----------------------------------------------------------------------------------
  S.session = loadSession();
  try { // just signed up on /pitch-days-agents: sign in as that agent, not one left over on this device
    var fresh = (sessionStorage.getItem('apo-email') || '').toLowerCase();
    sessionStorage.removeItem('apo-email');
    if (fresh) { S.email = fresh; if (S.session && String(S.session.email).toLowerCase() !== fresh) { saveSession(null); S.session = null; } }
  } catch (e) {}
  if (S.session) { S.email = S.session.email; load(); } else renderSignIn();
})();
