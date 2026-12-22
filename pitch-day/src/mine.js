// StoryCraft My Pitch Days (/my-pitch-days): the writer portal.
// Writers sign in with an emailed code, keep their books, choose a book for each pitch, place
// unplaced credits, move a pitch or save it as a credit until the schedule locks 7 days before,
// see their scholarship application and book scholarship times, upload Live Pre-Read files and First Pages Slam pages, and answer when an agent cancels.
// Open the page with ?test=KEY (app_settings.test_key) to see Pitch Days in private test mode.
(function () {
  'use strict';
  var root = document.getElementById('mpd-root');
  if (!root) return;

  var API = 'https://npvnnwusawhymxxznvrw.supabase.co/functions/v1/my-pitch-days';
  var KEY = 'mpd-session-v1', TZKEY = 'mpd-tz';
  var PT = 'America/Los_Angeles', ET = 'America/New_York';
  var MAX_FILE = 5 * 1024 * 1024;
  var BASE = ((document.currentScript && document.currentScript.src) || 'https://storycraft-2026.github.io/course-tools/pitch-day/mine.js').replace(/[^\/]*$/, '');
  var TZS = [['America/New_York', 'Eastern'], ['America/Chicago', 'Central'], ['America/Denver', 'Mountain'], ['America/Phoenix', 'Arizona'], ['America/Los_Angeles', 'Pacific'], ['America/Anchorage', 'Alaska'], ['Pacific/Honolulu', 'Hawaii'], ['America/Toronto', 'Toronto'], ['Europe/London', 'London'], ['Europe/Dublin', 'Dublin'], ['Europe/Paris', 'Central Europe'], ['Australia/Sydney', 'Sydney']];
  var KIND = { pitch: ['pitch', 'pitches'], preread: ['Live Pre-Read', 'Live Pre-Reads'], slam_page: ['First Pages Slam page', 'First Pages Slam pages'], written_query: ['written query letter feedback', 'written query letter feedback'], written_pages: ['written first pages feedback', 'written first pages feedback'] };

  var S = { session: null, data: null, email: '', step: 'email', busy: false, tz: null, test: '', book: null, pick: null, boards: {} };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plural(n, w, ws) { return n + ' ' + (n === 1 ? w : (ws || w + 's')); }
  function initials(name) { return String(name || '?').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
  function byId(list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; }

  // ---- storage --------------------------------------------------------------------------------
  function ls(k, v) {
    try {
      if (arguments.length === 1) return localStorage.getItem(k);
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function loadSession() {
    try { var s = JSON.parse(ls(KEY) || 'null'); if (s && s.token && new Date(s.exp) > new Date()) return s; } catch (e) {}
    return null;
  }
  function saveSession(s) { ls(KEY, s ? JSON.stringify(s) : null); }
  S.test = (function () {
    var m = /[?&]test=([\w-]{8,64})/.exec(location.search), v = '';
    try { if (m) (sessionStorage.setItem('mpd-test', m[1]), sessionStorage.setItem('spd-test', m[1])); else v = sessionStorage.getItem('mpd-test') || ''; } catch (e) {}
    return m ? m[1] : v;
  })();

  // ---- time -----------------------------------------------------------------------------------
  function validTz(z) { try { new Intl.DateTimeFormat('en-US', { timeZone: z }); return true; } catch (e) { return false; } }
  function fmt(d, tz, o) { var x = { timeZone: tz }; for (var k in o) x[k] = o[k]; return new Intl.DateTimeFormat('en-US', x).format(d); }
  function tm(d, tz) { return fmt(d, tz, { hour: 'numeric', minute: '2-digit' }); }
  function tzName(d, tz) {
    try { var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(d); for (var i = 0; i < p.length; i++) if (p[i].type === 'timeZoneName') return p[i].value; } catch (e) {}
    return '';
  }
  function dayKey(ms, tz) { return new Date(ms).toLocaleDateString('en-CA', { timeZone: tz }); }
  function dayLabel(day, o) { var a = day.split('-'); return fmt(new Date(Date.UTC(+a[0], +a[1] - 1, +a[2], 18)), 'UTC', o || { weekday: 'short', month: 'short', day: 'numeric' }); }
  function evTitle(ev) {
    var a = ev.day1.split('-'), b = ev.day2.split('-');
    return dayLabel(ev.day1, { month: 'long' }) + ' ' + (+a[2]) + '–' + (+b[2]) + ', ' + a[0];
  }
  function when(iso, mins) {
    var d = new Date(iso), e = new Date(d.getTime() + (mins || 15) * 6e4), tz = S.tz;
    return fmt(d, tz, { weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' + tm(d, tz) + '–' + tm(e, tz) + ' ' + tzName(d, tz);
  }
  function longDate(iso) { return fmt(new Date(iso), S.tz, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); }
  function shortDate(iso) { return fmt(new Date(iso), S.tz, { month: 'short', day: 'numeric', year: 'numeric' }); }

  // ---- api ------------------------------------------------------------------------------------
  function api(action, body) {
    body = body || {};
    body.action = action;
    if (S.session && !body.email) body.token = S.session.token;
    if (S.test) body.test = S.test;
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'server' }; }); })
      .catch(function () { return { ok: false, error: 'network' }; })
      .then(function (d) {
        if (d && d.error === 'signed_out' && S.session) { saveSession(null); S.session = null; S.data = null; closeModal(); renderSignIn('Your sign-in ran out. Sign in again to keep going.'); }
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
    name_required: 'Add your name.',
    title_required: 'Add the book’s title.',
    no_ai_required: 'Tick the box to confirm this is your own writing.',
    too_many: 'That’s more books than we can keep. Archive one you’re not pitching.',
    not_found: 'We couldn’t find that. Reload the page and try again.',
    packets_open: 'Your agent already has your packet for this Pitch Day, so the book can’t change now. Email pitch@storycraftacademy.org if something is wrong.',
    locked: 'This Pitch Day’s schedule is locked (7 days before). Email pitch@storycraftacademy.org if something has to change.',
    not_bookable: 'That time isn’t open anymore. Pick another.',
    taken: 'Someone just took that time. Pick another.',
    agent_full: 'That agent just filled their last pitch for the day. Pick another agent or day.',
    beginner_not_offered: 'This agent isn’t taking true beginners. Untick “I’m a true beginner” or pick another agent.',
    preread_not_offered: 'This agent isn’t taking Live Pre-Reads. Untick the Pre-Read or pick another agent.',
    overlap: 'You already have a pitch at that time with another agent.',
    not_back_to_back: 'More time with the same agent has to be back-to-back. Pick a time right before or after your other time with them.',
    middle_of_block: 'This time is in the middle of back-to-back times with this agent. Move or save the first or last of them instead.',
    no_credit: 'You don’t have an unused credit for this. Credits can’t be placed after they expire.',
    no_scholarship: 'You don’t have a scholarship pitch to use here. It may have gone to the next writer after its book-by date. Reload the page, or email pitch@storycraftacademy.org.',
    kept_for_beginner: 'That time is being kept for a true beginner’s scholarship. Pick a different agent.',
    scholarship_event: 'A scholarship pitch stays in the Pitch Day it was awarded for. Pick another time in the same Pitch Day.',
    agent_scholarship_full: 'That agent has no scholarship openings left. Pick a different agent.',
    refund_waiting: 'You asked for a refund on this pitch, so it can’t be booked. To use it instead, choose “Keep it as a credit” at the top of the page.',
    no_preread_credit: 'You don’t have a Live Pre-Read credit to use. Untick the Pre-Read, or add one on the Pitch Days page.',
    same_time: 'That’s the time you already have.',
    slam_full: 'That First Pages Slam is full. Pick another Pitch Day’s Slam.',
    slam_already: 'You already have a page in that First Pages Slam.',
    slam_closed: 'That First Pages Slam isn’t taking pages anymore.',
    feedback_started: 'An agent already has this, so it can’t change now. Email pitch@storycraftacademy.org if something is wrong.',
    preread_closed: 'The deadline for Live Pre-Read files has passed, so we can’t take this one. Your pitch time hasn’t changed.',
    old_word: 'That’s an older Word file (.doc), which we can’t open. In Word, choose Save As and pick .docx or PDF, then upload that.',
    upload_closed: 'Uploads for this have closed. Email pitch@storycraftacademy.org if you need to send a new version.',
    bad_file_type: 'Upload a PDF or a Word document (.docx or .doc).',
    file_too_large: 'That file is bigger than 5 MB. Save it smaller (a PDF of a few pages is usually well under 1 MB).',
    too_large: 'That’s more than we can save at once.',
    bad_request: "Something in that change didn't look right. Reload the page and try again."
  };
  function errText(d) {
    if (!d) return ERR.server;
    if (d.error === 'wrong_code') return "That code doesn't match." + (d.tries_left > 0 ? ' ' + plural(d.tries_left, 'try', 'tries') + ' left.' : ' Send yourself a new one.');
    return ERR[d.error] || ERR.server;
  }

  var toastT;
  function toast(t) { var el = $('mpd-toast'); el.textContent = t; el.classList.add('mpd-show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('mpd-show'); }, 3200); }
  function msg(id, text, kind) { var el = $(id); if (!el) return; el.className = 'mpd-msg' + (text ? ' mpd-show mpd-' + (kind || 'err') : ''); el.textContent = text || ''; }

  // ---- sign in --------------------------------------------------------------------------------
  function kajabiEmail() {
    var u = window.Kajabi && window.Kajabi.currentSiteUser;
    if (u && u.type && u.type !== 'Guest' && String(u.id) !== '-1' && u.email) return String(u.email);
    return '';
  }

  function renderSignIn(note) {
    $('mpd-who').hidden = true;
    var kEmail = kajabiEmail();
    if (!S.email) S.email = kEmail;
    var h = '<div class="mpd-card mpd-narrow">';
    if (S.step === 'email') {
      h += '<div class="mpd-eyebrow">StoryCraft Pitch Days</div><h2 style="font-size:34px;margin-bottom:8px">Sign in to My Pitch Days</h2>' +
        '<p class="mpd-muted">See your pitch times, add your book details for your agents, move a time, and upload your Live Pre-Read and Slam pages. We’ll email you a 6-digit code, and this device stays signed in for 30 days.</p>' +
        (note ? '<div class="mpd-msg mpd-show mpd-warn">' + esc(note) + '</div>' : '') +
        '<form id="mpd-f-email" novalidate><div class="mpd-f"><label for="mpd-email">Email you checked out or applied with</label>' +
        '<input class="mpd-in" id="mpd-email" type="email" autocomplete="email" value="' + esc(S.email) + '" required></div>' +
        (kEmail && S.email === kEmail ? '<p class="mpd-help" style="margin-top:-8px">From your StoryCraft account.</p>' : '') +
        '<div class="mpd-msg" id="mpd-m1" role="alert"></div>' +
        '<button class="mpd-btn mpd-gold" type="submit" id="mpd-send">Email me a code</button></form>' +
        '<p class="mpd-small mpd-muted" style="margin-top:18px">Haven’t booked yet? <a href="/pitch-days">See the agents and open times</a>.</p>';
    } else {
      h += '<div class="mpd-eyebrow">Check your email</div><h2 style="font-size:34px;margin-bottom:8px">Enter your code</h2>' +
        '<p class="mpd-muted">If <b>' + esc(S.email) + '</b> has StoryCraft Pitch Days bookings or a scholarship application, a 6-digit code is on its way. It works for 10 minutes. Check spam if it doesn’t show up.</p>' +
        '<form id="mpd-f-code" novalidate><div class="mpd-f"><label for="mpd-code">6-digit code</label>' +
        '<input class="mpd-in mpd-code" id="mpd-code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" required></div>' +
        '<div class="mpd-msg" id="mpd-m1" role="alert"></div>' +
        '<button class="mpd-btn mpd-gold" type="submit" id="mpd-verify">Sign in</button></form>' +
        '<p class="mpd-small" style="margin-top:16px"><button type="button" class="mpd-link" data-mpd="resend">Send a new code</button> &nbsp;·&nbsp; <button type="button" class="mpd-link" data-mpd="other-email">Use a different email</button></p>' +
        '<p class="mpd-small mpd-muted">No code after a few minutes? Use the email on your checkout receipt, or write to <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a>.</p>';
    }
    h += '</div>';
    $('mpd-main').innerHTML = h;
    var f = S.step === 'email' ? $('mpd-email') : $('mpd-code');
    if (f) setTimeout(function () { f.focus(); }, 30);
  }

  function sendCode() {
    var email = ($('mpd-email') ? $('mpd-email').value : S.email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return msg('mpd-m1', ERR.bad_email);
    S.email = email;
    var b = $('mpd-send'); if (b) { b.disabled = true; b.textContent = 'Sending…'; }
    return api('request_code', { email: email }).then(function (d) {
      if (!d.ok) { if (b) { b.disabled = false; b.textContent = 'Email me a code'; } return msg('mpd-m1', errText(d)); }
      S.step = 'code'; renderSignIn();
    });
  }

  function verify() {
    var code = $('mpd-code').value.replace(/\D/g, '');
    if (code.length !== 6) return msg('mpd-m1', 'Enter the 6 digits from the email.');
    if (S.busy) return;
    S.busy = true;
    var b = $('mpd-verify'); b.disabled = true; b.textContent = 'Signing in…';
    api('verify_code', { email: S.email, code: code }).then(function (d) {
      S.busy = false;
      if (!d.ok) { b.disabled = false; b.textContent = 'Sign in'; return msg('mpd-m1', errText(d)); }
      S.session = { token: d.token, exp: d.expires_at, email: S.email };
      saveSession(S.session);
      S.step = 'email';
      load();
    });
  }

  // ---- data -----------------------------------------------------------------------------------
  function load() {
    $('mpd-main').innerHTML = '<p class="mpd-muted"><span class="mpd-spin"></span>Loading My Pitch Days…</p>';
    api('me').then(function (d) {
      if (!d.ok) { if (S.session) $('mpd-main').innerHTML = '<div class="mpd-card"><div class="mpd-msg mpd-show mpd-err">' + esc(errText(d)) + '</div><button class="mpd-btn mpd-line" type="button" data-mpd="reload">Try again</button></div>'; return; }
      setData(d); render();
    });
  }

  function setData(d) {
    S.data = d;
    if (!S.tz) {
      var saved = ls(TZKEY);
      S.tz = validTz(saved) ? saved : (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ET; } catch (e) { return ET; } })();
      if (!validTz(S.tz)) S.tz = ET;
    }
    S.boards = {};
  }

  function credits(kind, all) {
    return (S.data.credits || []).filter(function (c) { return c.kind === kind && (all || !c.expired); });
  }
  function books(all) { return (S.data.books || []).filter(function (b) { return all || !b.archived; }); }
  function ev(id) { return byId(S.data.events, id); }
  function mine() { return (S.data.bookings || []).filter(function (b) { return b.status === 'confirmed'; }); }

  // ---- render ---------------------------------------------------------------------------------
  function renderWho() {
    var w = S.data.writer, el = $('mpd-who');
    el.innerHTML = '<span class="mpd-ini">' + esc(initials(w.name || w.email)) + '</span><span><b>' + esc(w.name || 'Welcome') + '</b><br>' + esc(w.email) + '</span>' +
      '<button type="button" class="mpd-btn mpd-ghost" data-mpd="signout">Sign out</button>';
    el.hidden = false;
    $('mpd-test').hidden = !(S.data.test && (S.data.events || []).some(function (e) { return e.test; }));
  }

  function render() {
    renderWho();
    var h = tzBar() + noticesHtml() + reportsHtml() + scholarshipHtml() + creditsHtml() + scheduleHtml() + feedbackHtml() + booksHtml() + aboutHtml();
    $('mpd-main').innerHTML = h;
    var jump = /^#(reports|feedback)$/.test(location.hash) && $(location.hash.slice(1));
    if (!S.jumped && jump) { S.jumped = true; jump.scrollIntoView(); }
  }

  // ---- Pitch Reports --------------------------------------------------------------------------
  var ANS = {
    stakes: { clear: ['Clear', 'g'], partly: ['Partly clear', 'y'], unclear: ['Unclear', 'r'] },
    comps: { on_target: ['On target', 'g'], dated: ['Dated', 'y'], too_big: ['Too big', 'y'], missing: ['Missing', 'r'] },
    category: { fine: ['Fine', 'g'], words: ['Word count out of range', 'y'], genre: ['Genre unclear', 'y'], age: ['Age category unclear', 'y'] },
    fit: { fits: ['Fits their list', 'g'], strong: ['Strong, not for their list', 'y'], not_ready: ['Not ready yet', 'y'] },
    next: { full: ['Send the full', 'g'], partial: ['Send a partial', 'g'], query: ['Query with pages', 'g'], none: ['No request this time', 'n'] }
  };
  var SEND = { full: 'Your full manuscript.', partial: 'A partial.', query: 'A query letter with your pages.' };
  function pill(k, v) { var x = ANS[k][v] || ['Not covered', 'n']; return '<span class="mpd-rp mpd-rp-' + x[1] + '">' + esc(x[0]) + '</span>'; }
  function dots(n) { if (n === 'na') return '<span class="mpd-rp mpd-rp-n">Not covered</span>'; var h = '<span class="mpd-dots" role="img" aria-label="' + n + ' of 4">'; for (var i = 1; i <= 4; i++) h += '<i' + (i <= +n ? ' class="on"' : '') + '></i>'; return h + '</span>'; }
  function nextStep(r) {
    var x = {
      novel_lab: ['Your next step: the Storymetrics Six-Month Novel Lab', 'The Novel Lab is a diagnostic program for writers who want to rewrite their draft so it’s stronger than ever. Find out what the story needs, then revise it with a small group and a story coach before you pitch again.', 'https://www.storycraftacademy.org/novel-lab', 'See the Novel Lab'],
      practice: ['Your next step: a 30-minute practice session', 'The book is coming through, and the pitch needs work. Take these notes to a StoryCraft story coach and practice for 30 minutes before you try again next time.', '/pitch-days#spd-addons', 'See practice sessions'],
      next_day: ['Your next step: book your next Pitch Day', 'The book and the pitch are both ready. Meet more agents who are looking for what you write.', '/pitch-days', 'See agents and open times']
    }[r.next];
    return x ? '<div class="mpd-next"><h3>' + x[0] + '</h3><p>' + x[1] + '</p><a class="mpd-btn mpd-gold" href="' + x[2] + '">' + x[3] + '</a></div>' : '';
  }
  function reportsHtml() {
    var rs = S.data.reports || []; if (!rs.length) return '';
    return '<div id="reports">' + rs.map(function (r) {
      var cs = r.cards, n = cs.length, of = function (f) { return cs.filter(f).length; };
      var hooked = cs.filter(function (c) { return c.a.hook !== 'na'; }), req = of(function (c) { return /full|partial|query/.test(c.a.next); });
      var stat = function (b, t) { return '<div class="mpd-stat"><b>' + b + '</b><span>' + t + '</span></div>'; };
      var comps = of(function (c) { return /dated|too_big|missing/.test(c.a.comps); }), cat = of(function (c) { return /words|genre|age/.test(c.a.category.join()); });
      return '<div class="mpd-card"><div class="mpd-eyebrow">Pitch Report</div><h2 style="font-size:30px;margin-bottom:6px">Pitch Day · ' + esc(evTitle(r)) + '</h2>' +
        (r.pending ? '<p class="mpd-muted">' + plural(r.pending, 'agent’s notes are', 'agents’ notes are') + ' still to come. We’ll add them here and email you.</p>' : '') +
        '<div class="mpd-stats">' + stat(req, req === 1 ? 'request for pages' : 'requests for pages') + (hooked.length ? stat(hooked.filter(function (c) { return +c.a.hook >= 3; }).length + ' of ' + hooked.length, 'rated your hook 3 or higher') : '') + stat(comps + ' of ' + n, 'flagged your comps') + stat(cat + ' of ' + n, 'flagged category or length') + '</div>' +
        '<div class="mpd-rcs">' + cs.map(function (c) {
          var row = function (l, v) { return '<div class="mpd-rl"><span>' + l + '</span><span>' + v + '</span></div>'; };
          return '<div class="mpd-rc"><h3>' + esc(c.agent) + '</h3><div class="mpd-small mpd-muted">' + esc([c.agency, c.title].filter(Boolean).join(' · ')) + '</div>' + row('Hook', dots(c.a.hook)) + row('Stakes', pill('stakes', c.a.stakes)) + row('Comps', pill('comps', c.a.comps)) + row('Category and length', c.a.category.map(function (x) { return pill('category', x); }).join(' ')) + row('Fit', pill('fit', c.a.fit)) +
            (c.a.work ? '<div class="mpd-rq"><b>Working</b>' + esc(c.a.work) + '</div>' : '') + (c.a.fix ? '<div class="mpd-rq"><b>Change before querying</b>' + esc(c.a.fix) + '</div>' : '') + row('Next step', pill('next', c.a.next)) +
            (SEND[c.a.next] ? '<div class="mpd-rs"><b>What to send:</b> ' + SEND[c.a.next] + (c.send ? '<br><b>How:</b> ' + esc(c.send) : ' Email <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a> if you need the agent’s submission details.') + '<br>Mention StoryCraft Pitch Days in your first line.</div>' : '') + '</div>';
        }).join('') + '</div>' + nextStep(r) +
        (req < n ? '<p class="mpd-small" style="margin-top:14px"><b>If an agent passed:</b> agents’ decisions are final. Please don’t email an agent asking them to reconsider. Take their notes into your next draft.</p>' : '') +
        '<p class="mpd-small mpd-muted" style="margin-top:8px">Hook scores run from 1 (“I couldn’t tell what the book is”) to 4 (“I could pitch it to an editor”). Look for patterns: a note from one agent can be personal taste.</p></div>';
    }).join('') + '</div>';
  }

  function tzBar() {
    var list = TZS.slice(), now = new Date();
    if (!list.some(function (z) { return z[0] === S.tz; })) list.unshift([S.tz, S.tz.replace(/_/g, ' ')]);
    return '<div class="mpd-tzbar"><label for="mpd-tz"><b>Times shown in</b></label><select class="mpd-in" id="mpd-tz">' + list.map(function (z) {
      return '<option value="' + esc(z[0]) + '"' + (z[0] === S.tz ? ' selected' : '') + '>' + esc(z[1]) + ' (' + esc(tzName(now, z[0])) + ')</option>';
    }).join('') + '</select></div>';
  }

  // cancelled after schedules locked: writers can't rebook this weekend themselves, so StoryCraft looks for a time
  function stuck(b) { var e = ev(b.event) || {}; return !!e.locks_at && new Date(e.locks_at) <= new Date() && Date.parse(e.day2 + 'T23:59:59Z') + 288e5 > Date.now(); }
  function looking(b) { return stuck(b) ? 'We’re looking for another open time for you this weekend. If we find one, we’ll email you and it will show in your schedule. If you’d prefer a certain time or agent, write to <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a>. ' : ''; }
  function cancelHead(b) { return b.missed ? 'Your pitch with ' + esc(b.agent.name) + ' didn’t go ahead' : esc(b.agent.name) + ' had to cancel your pitch'; }

  function noticesHtml() {
    var h = '';
    (S.data.bookings || []).forEach(function (b) {
      if (b.status !== 'agent_cancelled') return;
      if (b.scholarship) { if (b.notice) h += scholarshipCancelled(b); return; }
      if (b.notice) {
        h += '<div class="mpd-notice"><h3>' + cancelHead(b) + '</h3>' +
          '<p>Your time on ' + esc(when(b.t)) + (b.missed ? ' didn’t go ahead' : ' is cancelled') + '. We’re sorry. ' + looking(b) + 'Your pitch' + (b.preread ? ' and Live Pre-Read are' : ' is') + ' back as a credit, good for 12 more months. Choose what you’d like:</p>' +
          '<div class="mpd-actions">' +
          (credits('pitch').length && openEvents().length ? '<button type="button" class="mpd-btn mpd-gold mpd-sm" data-mpd-rebook="' + esc(b.id) + '">' + (stuck(b) ? 'Book a later Pitch Day' : 'Pick another agent or time') + '</button>' : '') +
          '<button type="button" class="mpd-btn mpd-line mpd-sm" data-mpd-choice="keep" data-id="' + esc(b.id) + '">Keep it as a credit</button>' +
          '<button type="button" class="mpd-link" data-mpd-choice="refund" data-id="' + esc(b.id) + '">Ask for a refund</button></div></div>';
      } else if (b.refund_requested) {
        h += '<div class="mpd-card mpd-small"><b>Refund requested</b> for your time with ' + esc(b.agent.name) + ' (' + esc(when(b.t)) + '). StoryCraft refunds it to your card within a few business days. <button type="button" class="mpd-link" data-mpd-choice="keep" data-id="' + esc(b.id) + '">Changed your mind? Keep it as a credit</button></div>';
      }
    });
    return h;
  }

  // ---- scholarships ---------------------------------------------------------------------------
  function sch() { return S.data.scholarship || { credits: [], apps: [] }; }
  function schCredits(evId, regular) {
    return sch().credits.filter(function (c) { return (!evId || c.event === evId) && (regular == null || !!c.regular === regular); });
  }
  function untilTime(iso) { var d = new Date(iso); return longDate(iso) + ' at ' + tm(d, S.tz) + ' ' + tzName(d, S.tz); }

  function scholarshipCancelled(b) {
    var c = schCredits(b.event)[0];
    return '<div class="mpd-notice"><h3>' + cancelHead(b) + '</h3>' +
      '<p>Your scholarship time on ' + esc(when(b.t)) + (b.missed ? ' didn’t go ahead' : ' is cancelled') + '. We’re sorry. ' +
      (stuck(b) ? looking(b) + 'Your scholarship pitch is still yours while we look.' : c ? 'Your scholarship pitch is yours to use at another open time. Book it by ' + esc(untilTime(c.expires_at)) + '.' + (b.preread ? ' Your Live Pre-Read is back as a credit.' : '')
        : 'Email <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a> and we’ll work out what comes next.') + '</p><div class="mpd-actions">' +
      (c && (ev(c.event) || {}).booking_open ? '<button type="button" class="mpd-btn mpd-gold mpd-sm" data-mpd-sch="' + esc(c.id) + '">Pick another agent</button>' : '') +
      '<button type="button" class="mpd-link" data-mpd-choice="keep" data-id="' + esc(b.id) + '">Close this notice</button></div></div>';
  }

  function scholarshipHtml() {
    var apps = sch().apps || [];
    if (!apps.length) return '';
    var h = '<div class="mpd-card"><div class="mpd-eyebrow">Scholarship pitches</div>';
    apps.forEach(function (a, i) {
      var e = ev(a.event) || {}, cs = schCredits(a.event), booked = mine().filter(function (b) { return b.scholarship && b.event === a.event; }).length;
      var name = e.day1 ? 'Pitch Day · ' + evTitle(e) : a.event, t = '', btn = '';
      if (a.status === 'submitted') t = 'We have your application, sent ' + esc(shortDate(a.at)) + '. Our team reads every one and emails you either way.';
      else if (a.status === 'declined') t = 'We weren’t able to offer you a scholarship pitch for this Pitch Day. You’re welcome to apply again for a later one. If you want to rewrite your draft so it’s stronger than ever, the <a href="https://www.storycraftacademy.org/novel-lab">Storymetrics Six-Month Novel Lab</a> shows you what the story needs. If the book is done and the pitch needs work, try a <a href="/pitch-days#spd-addons">practice session with a story coach</a>.';
      else if (cs.length) {
        t = '<b>You have a free pitch credit.</b> Use it with any open agent, on either day, first come, first served. Book by ' + esc(untilTime(cs[0].expires_at)) + ', or it goes to the next writer waiting.';
        if (e.booking_open) btn = '<button type="button" class="mpd-btn mpd-gold" data-mpd-sch="' + esc(cs[0].id) + '">Choose my time</button>';
      } else if (booked) t = 'You’re booked. Your time is in your schedule below.';
      else if (a.waiting && a.status === 'approved') t = '<b>You have a free pitch credit for this Pitch Day.</b> We’ll email you when booking opens, and you’ll have up to 7 days to choose your agent and time.';
      else if (a.waiting) t = 'You’re on the waitlist. Every scholarship spot this weekend is spoken for right now. If one opens before schedules lock, we’ll email you.';
      else t = 'Your scholarship pitch wasn’t booked by its date, so it went to another writer. Email <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a> if something got in the way.';
      h += '<div' + (i ? ' style="border-top:1px solid #eee9dc;margin-top:16px;padding-top:16px"' : '') + '><h2 style="font-size:28px;margin-bottom:6px">' + esc(name) + (e.test ? ' <span class="mpd-pill mpd-p-pending">Test</span>' : '') + '</h2><p>' + t + '</p>' +
        (btn || a.can_withdraw ? '<div class="mpd-actions">' + btn + (a.can_withdraw ? '<button type="button" class="mpd-link" data-mpd-schwd="' + esc(a.event) + '">Withdraw my application</button>' : '') + '</div>' : '') + '</div>';
    });
    return h + '</div>';
  }

  function openEvents() { return (S.data.events || []).filter(function (e) { return e.booking_open; }); }

  function creditsHtml() {
    var all = S.data.credits || [];
    var h = '<div class="mpd-card"><div class="mpd-eyebrow">Your credits</div><h2 style="font-size:30px;margin-bottom:6px">Ready to place</h2>';
    if (!all.length) return h + '<p class="mpd-muted">' + (mine().some(function (b) { return !b.scholarship; }) ? 'Every pitch you’ve bought is on your schedule. Want another?' : 'No paid credits right now. Want to book a pitch?') + ' <a href="/pitch-days">See the agents and open times</a>.</p></div>';
    var kinds = ['pitch', 'preread', 'slam_page', 'written_query', 'written_pages'];
    h += '<div class="mpd-cr">' + kinds.map(function (k) {
      var live = credits(k), dead = credits(k, true).length - live.length;
      if (!live.length && !dead) return '';
      return '<div class="mpd-crk"><b>' + live.length + '</b>' + esc(live.length === 1 ? KIND[k][0] : KIND[k][1]) +
        '<br><span>' + (live.length ? 'Use by ' + esc(shortDate(live[0].expires_at)) : '') + (dead ? (live.length ? ' · ' : '') + plural(dead, 'expired') : '') + '</span></div>';
    }).join('') + '</div>';
    var pitches = credits('pitch').length, pre = credits('preread').length, slam = credits('slam_page').length;
    var open = openEvents().length;
    h += '<div class="mpd-actions">' +
      (pitches ? (open ? '<button type="button" class="mpd-btn mpd-gold" data-mpd="place">Place a pitch</button>' : '<span class="mpd-muted mpd-small">Pitch times open here when the next Pitch Day’s agents are announced.</span>') : '') +
      (slam ? (open ? '<button type="button" class="mpd-btn mpd-line" data-mpd="slam">Add my page to a First Pages Slam</button>' : '') : '') + '</div>';
    if (pre && !pitches) h += '<p class="mpd-small mpd-muted" style="margin-top:10px">To use a Live Pre-Read credit on a pitch you’ve already booked, choose <b>Add my Live Pre-Read</b> on that pitch below. It shows when the agent takes Live Pre-Reads.</p>';
    if (credits('written_query', true).length || credits('written_pages', true).length) h += '<p class="mpd-small mpd-muted" style="margin-top:10px">Written feedback: upload your query letter or pages <a href="#feedback">below</a> whenever you’re ready.</p>';
    h += '<p class="mpd-small mpd-muted" style="margin-top:10px">Credits are good for 12 months from purchase and belong to the email that paid.</p>';
    return h + '</div>';
  }

  function bookOpts(sel, allowNone) {
    var list = books();
    var h = (allowNone || !sel ? '<option value="">' + (list.length ? 'Choose a book…' : 'Add a book first') + '</option>' : '');
    list.forEach(function (b) { h += '<option value="' + esc(b.id) + '"' + (b.id === sel ? ' selected' : '') + '>' + esc(b.title) + '</option>'; });
    var cur = sel && byId(S.data.books, sel);
    if (cur && cur.archived) h += '<option value="' + esc(cur.id) + '" selected>' + esc(cur.title) + ' (archived)</option>';
    return h + '<option value="__new">+ Add a new book</option>';
  }

  function tags(b) {
    return (b.scholarship ? '<span class="mpd-tag" title="Only you can see this. Your agent can’t.">Scholarship · only you see this</span>' : '') + (b.preread && !b.pre_missed ? '<span class="mpd-tag mpd-g">Live Pre-Read</span>' : '') + (b.beginner ? '<span class="mpd-tag mpd-g">True beginner</span>' : '') +
      (b.purpose === 'book2' ? '<span class="mpd-tag">Second book</span>' : b.purpose === 'talk' ? '<span class="mpd-tag">More time to talk</span>' : '');
  }

  // Live Pre-Read files close when schedules lock, so the last minute is 11:59 PM Pacific the night before.
  function preDue(e) { return '11:59 PM Pacific on ' + fmt(new Date(Date.parse(e.locks_at) - 6e4), 'America/Los_Angeles', { weekday: 'long', month: 'long', day: 'numeric' }); }
  function preHtml(b) {
    var e = ev(b.event) || {}, f = b.files || {}, n = (f.query ? 1 : 0) + (f.pages ? 1 : 0), rows;
    if (b.pre_missed) return '<div class="mpd-msg mpd-show mpd-warn" style="margin:10px 0"><b>Your Live Pre-Read was dropped.</b> We didn’t have your query letter or first 5 pages by the deadline. Your pitch is still on at the same time, as a regular pitch. The $25 for the pre-read isn’t refunded or credited.</div>';
    rows = fileRow('query', 'Query letter', b.id, f.query, b.can_upload) + fileRow('pages', 'First 5 pages', b.id, f.pages, b.can_upload);
    if (!b.can_upload) return '<div class="mpd-files"><div class="mpd-small mpd-muted" style="margin-bottom:4px">Live Pre-Read: ' + (n === 2 ? 'both files are in, and your agent reads them before your time.' : 'one file is in, and your agent reads it before your time. The deadline for the other has passed.') + '</div>' + rows + '</div>';
    return '<div class="mpd-files">' + (n < 2 ? '<div class="mpd-msg mpd-show mpd-warn" style="margin:0 0 8px"><b>Due by ' + esc(preDue(e)) + '.</b> Getting these in is your responsibility. If neither file is in by then, you keep your pitch, but the Live Pre-Read is dropped and the $25 isn’t refunded or credited. We can’t take late files.</div>'
      : '<div class="mpd-small mpd-muted" style="margin-bottom:4px"><b>Both files are in.</b> You can replace them until ' + esc(preDue(e)) + '.</div>') +
      '<div class="mpd-small mpd-muted" style="margin-bottom:4px">Your agent reads these before your time. PDF or Word (.docx). Files that are too long won’t upload.</div>' + guide('query') + guide('pages') + rows + '</div>';
  }

  function fileRow(kind, label, target, f, canUp) {
    return '<div class="mpd-file"><b>' + esc(label) + '</b>' +
      (f ? '<span class="mpd-ok">✓ ' + esc(f.name) + '</span><button type="button" class="mpd-link" data-mpd-view="' + kind + '" data-id="' + esc(target) + '">View</button>' : '<span class="mpd-miss">Not uploaded yet</span>') +
      (canUp ? '<label class="mpd-link" style="cursor:pointer">' + (f ? 'Replace' : 'Upload') + '<input type="file" class="mpd-sr" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" data-mpd-up="' + kind + '" data-id="' + esc(target) + '"></label>' : '') +
      '</div>' + (S.upErr && S.upErr.key === kind + target ? '<div class="mpd-msg mpd-show mpd-err" role="alert" style="margin:4px 0 10px"><b>Not uploaded.</b> ' + esc(S.upErr.text) + '</div>' : '');
  }

  function scheduleHtml() {
    var bs = mine(), slam = S.data.slam || [];
    var h = '<div class="mpd-card"><div class="mpd-eyebrow">Your schedule</div><h2 style="font-size:30px;margin-bottom:6px">Pitch times</h2>';
    if (!bs.length && !slam.length) return h + '<p class="mpd-muted">No pitches booked yet.' + (credits('pitch').length && openEvents().length ? ' Use <b>Place a pitch</b> above to pick an agent and time.' : ' <a href="/pitch-days">See the agents and open times</a>.') + '</p></div>';
    var evIds = [];
    bs.concat(slam).forEach(function (x) { if (evIds.indexOf(x.event) < 0) evIds.push(x.event); });
    evIds.sort(function (a, b) { return (ev(a) || {}).day1 > (ev(b) || {}).day1 ? 1 : -1; });
    evIds.forEach(function (id) {
      var e = ev(id) || { id: id, name: id };
      h += '<h3 style="font-size:24px;margin:18px 0 2px">' + esc(e.day1 ? 'Pitch Day · ' + evTitle(e) : e.name) + (e.test ? ' <span class="mpd-pill mpd-p-pending">Test</span>' : '') + '</h3>';
      if (e.locks_at) h += '<p class="mpd-small mpd-muted" style="margin:0 0 4px">' + (new Date(e.locks_at) > new Date() ? 'You can move times and change books until ' + esc(longDate(e.locks_at)) + '. Your agents get your book details on ' + esc(longDate(e.packets_at)) + '.' : new Date(e.packets_at) > new Date() ? 'Schedule locked, so times can’t change now. You can still edit your book details until ' + esc(longDate(e.packets_at)) + ', when your agents get them.' : 'Schedule locked. Your agents have your book details.') + '</p>';
      if (e.zoom) h += '<div class="mpd-files" style="margin:8px 0"><a class="mpd-btn mpd-gold mpd-sm" href="' + esc(e.zoom.url) + '" target="_blank" rel="noopener">Join the First Pages Slam on Zoom</a>' + (e.zoom.info ? '<div class="mpd-small" style="margin-top:8px">' + esc(e.zoom.info) + '</div>' : '') + '<div class="mpd-small mpd-muted" style="margin-top:6px">' + (e.slam_start ? esc(new Date(e.slam_start).toLocaleString('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })) + '. ' : '') + 'Your pitch times each have their own link below.</div></div>';
      bs.filter(function (b) { return b.event === id; }).forEach(function (b) { h += bookingHtml(b); });
      slam.filter(function (x) { return x.event === id; }).forEach(function (x) { h += slamHtml(x); });
    });
    return h + '</div>';
  }

  // ---- written feedback -----------------------------------------------------------------------
  function feedbackHtml() {
    var l = S.data.feedback || [];
    if (!l.length) return '';
    return '<div class="mpd-card" id="feedback"><div class="mpd-eyebrow">Written feedback</div><h2 style="font-size:30px;margin-bottom:6px">Notes from an agent</h2>' +
      '<p class="mpd-muted">Upload your file when it’s ready. Many writers revise after their pitches first. Then we match you with an agent and email you when their notes are in.</p>' + l.map(function (x) {
      var q = x.kind === 'written_query', name = q ? 'Query letter' : 'First 5 pages', bk = x.book && byId(S.data.books, x.book), h = '<div class="mpd-book"><h3>' + name + '</h3>';
      if (x.status === 'done') return h + '<p><b>' + esc(x.agent || 'Your agent') + '</b>' + (x.agency ? ', ' + esc(x.agency) : '') + (bk ? ' on <i>' + esc(bk.title) + '</i>' : '') + '</p><p style="white-space:pre-wrap;overflow-wrap:anywhere">' + esc(x.notes) + '</p><div class="mpd-files">' + fileRow('feedback', 'What you sent', x.credit, x.file, false) + '</div></div>';
      h += '<div class="mpd-files"><div class="mpd-small mpd-muted" style="margin-bottom:4px">PDF or Word (.docx). Files that are too long won’t upload.' + (x.status === 'collect' ? ' Use this by ' + esc(shortDate(x.expires_at)) + '.' : '') + '</div>' + (x.status === 'assigned' ? '' : guide(q ? 'query' : 'pages')) + fileRow('feedback', name, x.credit, x.file, x.status !== 'assigned') + '</div>';
      if (x.status === 'submitted') h += '<div class="mpd-sel"><label class="mpd-k" for="mpd-fb-' + esc(x.credit) + '">Book</label><select class="mpd-in" id="mpd-fb-' + esc(x.credit) + '" data-mpd-fbbook="' + esc(x.credit) + '">' + bookOpts(x.book, true) + '</select></div><p class="mpd-small mpd-muted">We have it, and we’re choosing an agent. You can replace the file until we do.</p>';
      if (x.status === 'assigned') h += '<p class="mpd-small mpd-muted">' + (bk ? 'For <i>' + esc(bk.title) + '</i>. ' : '') + 'An agent is reading it. We’ll email you when their notes are ready.</p>';
      return h + '</div>';
    }).join('') + '</div>';
  }

  function bookingHtml(b) {
    var a = b.agent, bk = b.book && byId(S.data.books, b.book);
    var h = '<div class="mpd-bk">' + (a.photo ? '<img class="mpd-av" src="' + esc(a.photo) + '" alt="">' : '<span class="mpd-av">' + esc(initials(a.name)) + '</span>') +
      '<div><div class="mpd-when">' + esc(when(b.t)) + '</div><h3>' + esc(a.name) + '</h3><div class="mpd-small mpd-muted">' + esc(a.agency || '') + '</div><div style="margin-top:4px">' + tags(b) + '</div>';
    if (b.zoom && b.zoom.url) h += '<div class="mpd-files" style="margin:8px 0"><a class="mpd-btn mpd-gold mpd-sm" href="' + esc(b.zoom.url) + '" target="_blank" rel="noopener">Join on Zoom</a><div class="mpd-small" style="margin-top:8px">Your producer is ' + esc(b.zoom.producer) + '.' + (b.zoom.info ? ' ' + esc(b.zoom.info) : '') + '</div><div class="mpd-small mpd-muted" style="margin-top:4px">This link is for this time only. Join at your start time. Your producer checks your camera and mic, then moves you into your agent’s room.</div></div>';
    if (b.packets_open) {
      h += '<div class="mpd-sel"><span class="mpd-k">Book</span>' + (bk ? '<b>' + esc(bk.title) + '</b>' : '<span class="mpd-muted">No book chosen</span>') + '<span class="mpd-small mpd-muted">Your agent has your packet.</span></div>';
    } else {
      h += '<div class="mpd-sel"><label class="mpd-k" for="mpd-bs-' + esc(b.id) + '">Book</label><select class="mpd-in" id="mpd-bs-' + esc(b.id) + '" data-mpd-setbook="' + esc(b.id) + '">' + bookOpts(b.book, true) + '</select>' +
        (!bk ? '<span class="mpd-miss mpd-small">Your agent sees this book’s details</span>' : '') + '</div>';
    }
    if (b.preread) {
      h += preHtml(b);
    }
    if (b.can_change) h += '<div class="mpd-actions" style="margin-top:10px">' + (!b.preread && b.agent_preread && credits('preread').length ? '<button type="button" class="mpd-btn mpd-gold mpd-sm" data-mpd-addpre="' + esc(b.id) + '">Add my Live Pre-Read</button>' : '') + '<button type="button" class="mpd-btn mpd-line mpd-sm" data-mpd-move="' + esc(b.id) + '">Move</button><button type="button" class="mpd-link" data-mpd-release="' + esc(b.id) + '">' + (b.scholarship ? 'Give back this time' : 'Save as a credit') + '</button></div>';
    return h + '</div></div>';
  }

  function slamHtml(x) {
    var e = ev(x.event) || {}, bk = x.book && byId(S.data.books, x.book);
    var h = '<div class="mpd-bk"><span class="mpd-av" aria-hidden="true">✎</span><div><div class="mpd-when">' + esc(x.t ? when(x.t, 75) : '') + '</div><h3>First Pages Slam</h3>' +
      '<div class="mpd-small mpd-muted">A moderator reads up to ' + esc(e.slam_limit || 10) + ' first pages to a panel of three agents. Your page is one of them.</div>';
    h += '<div class="mpd-sel"><label class="mpd-k" for="mpd-ss-' + esc(x.id) + '">Book</label>' +
      (x.can_upload && (!e.packets_at || new Date(e.packets_at) > new Date()) ? '<select class="mpd-in" id="mpd-ss-' + esc(x.id) + '" data-mpd-slambook="' + esc(x.id) + '">' + bookOpts(x.book, true) + '</select>' : (bk ? '<b>' + esc(bk.title) + '</b>' : '<span class="mpd-muted">No book chosen</span>')) + '</div>';
    h += '<div class="mpd-files"><div class="mpd-small mpd-muted" style="margin-bottom:4px">PDF or Word (.docx). Files that are too long won’t upload.</div>' + (x.can_upload ? guide('slam') : '') +
      fileRow('slam', 'First page', x.id, x.file, x.can_upload) + '</div>';
    if (x.can_change) h += '<div class="mpd-actions" style="margin-top:10px"><button type="button" class="mpd-link" data-mpd-slamrel="' + esc(x.id) + '">Give back my Slam spot (keeps the credit)</button></div>';
    return h + '</div></div>';
  }

  function booksHtml() {
    var list = S.data.books || [];
    var h = '<div class="mpd-card" id="mpd-books"><div class="mpd-eyebrow">Your books</div><h2 style="font-size:30px;margin-bottom:6px">What your agents see</h2>' +
      '<p class="mpd-muted mpd-small">Each pitch points to one book. Your agents see its title, genre, word count, logline, and comps, with your bio, five days before Pitch Day. You can edit a book until then.</p>';
    if (S.book === 'new') h += bookForm({});
    list.filter(function (b) { return !b.archived; }).concat(list.filter(function (b) { return b.archived; })).forEach(function (b) {
      if (S.book === b.id) { h += bookForm(b); return; }
      h += '<div class="mpd-book"' + (b.archived ? ' style="opacity:.65"' : '') + '><h3>' + esc(b.title) + (b.archived ? ' <span class="mpd-pill mpd-p-none">Archived</span>' : '') + '</h3>' +
        '<p><span class="mpd-k">Book</span>' + esc([b.genre, b.words ? Number(b.words).toLocaleString('en-US') + ' words' : '', b.status === 'in_progress' ? 'manuscript in progress' : 'manuscript complete'].filter(Boolean).join(' · ')) + '</p>' +
        (b.logline ? '<p><span class="mpd-k">Logline</span>' + esc(b.logline) + '</p>' : '<p class="mpd-miss mpd-small">Add a logline so your agent comes in prepared.</p>') +
        (b.comps ? '<p><span class="mpd-k">Comps</span>' + esc(b.comps) + '</p>' : '') +
        '<div class="mpd-actions" style="margin-top:8px"><button type="button" class="mpd-btn mpd-line mpd-sm" data-mpd-editbook="' + esc(b.id) + '">Edit</button>' +
        '<button type="button" class="mpd-link" data-mpd-archive="' + esc(b.id) + '">' + (b.archived ? 'Bring back' : 'Archive') + '</button>' +
        (b.uses ? '<span class="mpd-small mpd-muted">On ' + plural(b.uses, 'pitch', 'pitches') + '</span>' : '') + '</div></div>';
    });
    if (S.book !== 'new') h += '<button type="button" class="mpd-btn ' + (list.length ? 'mpd-line' : 'mpd-gold') + '" data-mpd="newbook">Add a book</button>';
    return h + '</div>';
  }

  function bookForm(b) {
    var f = function (id, label, val, o) {
      o = o || {};
      return '<div class="mpd-f"><label for="mpd-b-' + id + '">' + label + (o.opt ? ' <small>(optional)</small>' : '') + '</label>' +
        (o.area ? '<textarea class="mpd-in" id="mpd-b-' + id + '" rows="' + (o.rows || 3) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '>' + esc(val || '') + '</textarea>'
          : '<input class="mpd-in" id="mpd-b-' + id + '" value="' + esc(val || '') + '"' + (o.mode ? ' inputmode="' + o.mode + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '>') +
        (o.help ? '<div class="mpd-help">' + o.help + '</div>' : '') + '</div>';
    };
    return '<div class="mpd-book" style="background:#F8F6F0;border-color:var(--teal)"><h3 style="margin-bottom:10px">' + (b.id ? 'Edit ' + esc(b.title) : 'Add a book') + '</h3>' +
      f('title', 'Title', b.title) +
      '<div class="mpd-row">' + f('genre', 'Age category and genre', b.genre, { ph: 'Adult romantic fantasy' }) + f('words', 'Word count', b.words ? String(b.words) : '', { mode: 'numeric', ph: '98000' }) + '</div>' +
      f('logline', 'Logline', b.logline, { area: 1, rows: 3, help: 'One or two sentences: who wants what, what stands in the way, and what happens if they fail.' }) +
      f('comps', 'Comps', b.comps, { opt: 1, ph: 'Two recent books, e.g. Fourth Wing meets The Night Circus' }) +
      '<div class="mpd-f"><span class="mpd-lbl">The manuscript is</span><label class="mpd-opt" style="display:inline-flex;margin-right:8px"><input type="radio" name="mpd-b-status" value="complete"' + (b.status !== 'in_progress' ? ' checked' : '') + '><span><b>Complete</b></span></label>' +
      '<label class="mpd-opt" style="display:inline-flex"><input type="radio" name="mpd-b-status" value="in_progress"' + (b.status === 'in_progress' ? ' checked' : '') + '><span><b>In progress</b></span></label></div>' +
      '<label class="mpd-opt" style="margin-bottom:12px"><input type="checkbox" id="mpd-b-noai"><span><b>This book, my pitch, and my pages are my own writing.</b><span>I won’t share AI-generated work with Pitch Day agents.</span></span></label>' +
      '<div class="mpd-msg" id="mpd-m-book" role="alert"></div><div class="mpd-actions"><button type="button" class="mpd-btn mpd-gold" data-mpd="savebook" data-id="' + esc(b.id || '') + '">Save book</button><button type="button" class="mpd-btn mpd-line" data-mpd="cancelbook">Cancel</button></div></div>';
  }

  function aboutHtml() {
    var w = S.data.writer;
    return '<div class="mpd-card"><div class="mpd-eyebrow">About you</div><h2 style="font-size:30px;margin-bottom:6px">Your name and bio</h2>' +
      '<p class="mpd-muted mpd-small">Shown to every agent you pitch, with your book.</p>' +
      '<div class="mpd-f"><label for="mpd-p-name">Name</label><input class="mpd-in" id="mpd-p-name" value="' + esc(w.name || '') + '" autocomplete="name"></div>' +
      '<div class="mpd-f"><label for="mpd-p-bio">Short bio <small>(optional)</small></label><textarea class="mpd-in" id="mpd-p-bio" rows="4" placeholder="Two or three sentences in the third person: where you are, what you write, anything relevant (awards, background, platform).">' + esc(w.bio || '') + '</textarea></div>' +
      '<div class="mpd-msg" id="mpd-m-prof" role="alert"></div><button type="button" class="mpd-btn mpd-gold" data-mpd="saveprof">Save</button>' +
      '<p class="mpd-small mpd-muted" style="margin-top:16px">Need help? Email <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a>. Read the <a href="/pitch-days#spd-faq">Pitch Days questions</a>.</p></div>';
  }

  // ---- actions --------------------------------------------------------------------------------
  function busyBtn(btn, text) { if (btn) { btn.dataset.t = btn.textContent; btn.disabled = true; btn.textContent = text; } }
  function freeBtn(btn) { if (btn) { btn.disabled = false; if (btn.dataset.t) btn.textContent = btn.dataset.t; } }

  function after(d, ok, btn, msgId) {
    freeBtn(btn);
    if (!d.ok) { if (msgId && $(msgId)) msg(msgId, errText(d)); else toast(errText(d)); return false; }
    var keep = window.scrollY;
    setData(d); render(); window.scrollTo(0, keep);
    if (ok) toast(ok);
    return true;
  }

  function saveBook(id, btn) {
    var v = function (k) { var el = $('mpd-b-' + k); return el ? el.value.trim() : ''; };
    var st = root.querySelector('input[name="mpd-b-status"]:checked');
    if (!v('title')) return msg('mpd-m-book', ERR.title_required);
    if (!$('mpd-b-noai').checked) return msg('mpd-m-book', ERR.no_ai_required);
    busyBtn(btn, 'Saving…');
    var pending = S.pendingBook; S.pendingBook = null;
    api('save_book', { book: { id: id || undefined, title: v('title'), genre: v('genre'), words: v('words'), logline: v('logline'), comps: v('comps'), status: st ? st.value : 'complete', no_ai: true } }).then(function (d) {
      if (!d.ok) { freeBtn(btn); return msg('mpd-m-book', errText(d)); }
      S.book = null;
      var newId = d.result && d.result.id;
      if (pending && newId) {
        var call = pending.slam ? api('slam_book', { spot: pending.slam, book: newId }) : pending.feedback ? api('feedback_book', { credit: pending.feedback, book: newId }) : api('set_book', { bookings: pending.bookings, book: newId });
        return call.then(function (d2) { after(d2.ok ? d2 : d, d2.ok ? 'Book saved' + (pending.bookings ? ' and added to your pitch' : '') : null); if (!d2.ok) toast(errText(d2)); });
      }
      after(d, 'Book saved');
    });
  }

  function blockOf(id) { // back-to-back "more time to talk" times share one book
    var bs = mine().slice().sort(function (a, b) { return Date.parse(a.t) - Date.parse(b.t); });
    var b = byId(bs, id); if (!b || b.purpose === 'book2') return [id];
    var out = [b], i = bs.indexOf(b), x;
    for (x = i - 1; x >= 0 && bs[x].agent.id === b.agent.id && bs[x].event === b.event && Date.parse(out[0].t) - Date.parse(bs[x].t) === 9e5 && bs[x].purpose !== 'book2'; x--) out.unshift(bs[x]);
    for (x = i + 1; x < bs.length && bs[x].agent.id === b.agent.id && bs[x].event === b.event && Date.parse(bs[x].t) - Date.parse(out[out.length - 1].t) === 9e5 && bs[x].purpose !== 'book2'; x++) out.push(bs[x]);
    return out.map(function (y) { return y.id; });
  }

  function setBook(bookingId, bookId, sel) {
    if (bookId === '__new') { S.pendingBook = { bookings: blockOf(bookingId) }; S.book = 'new'; render(); var c = $('mpd-books'); if (c) c.scrollIntoView({ behavior: 'smooth' }); return; }
    if (!bookId) return;
    sel.disabled = true;
    api('set_book', { bookings: blockOf(bookingId), book: bookId }).then(function (d) { sel.disabled = false; after(d, 'Book updated'); });
  }

  // What to send. The same guidelines everywhere, for Live Pre-Reads, the First Pages Slam, and written feedback.
  var STD = 'Standard manuscript format: 12-point Times New Roman or similar, double-spaced, 1-inch margins, left-aligned, half-inch paragraph indents, black text on letter-size pages';
  var GUIDE = {
    query: ['Your query letter should fit on one page', ['Single-spaced, with a blank line between paragraphs', '12-point Times New Roman or similar, 1-inch margins', 'The letter only: no synopsis, pages, or cover sheet']],
    pages: ['Your first 5 pages', [STD, 'Your last name, the title, and a page number at the top of each page', 'Start where the book starts: chapter one, or the prologue if you have one', 'No cover letter, title page, table of contents, or synopsis']],
    slam: ['Your first page', [STD, 'Your last name and the title at the top', 'Start where the book starts: chapter one, or the prologue if you have one', 'One page only. No cover letter, title page, table of contents, or synopsis']]
  };
  function guide(k) { return '<div class="mpd-guide"><b>' + GUIDE[k][0] + '</b><ul>' + GUIDE[k][1].map(function (x) { return '<li>' + x + '.</li>'; }).join('') + '</ul></div>'; }
  // Files can run a little over, since formatting varies. Past these they're turned away. pitchday.js has the same numbers.
  var LIMIT = { query: { pages: 3, words: 1000, fix: 'A query letter should fit on one page. Save the letter on its own and upload it again.' },
    pages: { pages: 7, words: 2200, fix: 'Save only your first 5 pages, double-spaced with no cover letter or title page, and upload them again.' },
    slam: { pages: 2, words: 600, fix: 'Save only your first page, double-spaced with no cover letter or title page, and upload it again.' } };
  function lengthOf(kind, id) { // which limit a file falls under
    if (kind !== 'feedback') return LIMIT[kind];
    var x = (S.data.feedback || []).filter(function (f) { return f.credit === id; })[0];
    return LIMIT[x && x.kind === 'written_query' ? 'query' : 'pages'];
  }
  // A file that's too long is turned away before it uploads. Resolves to what's wrong, or ''.
  function tooLong(file, lim, type) {
    return file.arrayBuffer().then(function (buf) {
      if (type === 'application/pdf') return import(BASE + 'vendor/pdf.min.mjs').then(function (m) {
        m.GlobalWorkerOptions.workerSrc = BASE + 'vendor/pdf.worker.min.mjs';
        return m.getDocument({ data: buf, isEvalSupported: false, enableXfa: false }).promise;
      }).then(function (pdf) { return pdf.numPages > lim.pages ? 'That file is ' + pdf.numPages + ' pages. ' + lim.fix : ''; }, function (e) { if (e && e.name === 'PasswordException') return 'That PDF is locked with a password, so we can’t open it. Save a copy without the password and upload that.'; throw e; });
      return new Promise(function (ok, no) { if (window.mammoth) return ok(); var s = document.createElement('script'); s.src = BASE + 'vendor/mammoth.browser.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); })
        .then(function () { return window.mammoth.extractRawText({ arrayBuffer: buf }); })
        .then(function (r) { var n = (r.value.match(/\S+/g) || []).length; return n > lim.words ? 'That file is about ' + Number(Math.round(n / 50) * 50).toLocaleString('en-US') + ' words. ' + lim.fix : ''; });
    }).catch(function () { return ''; }); // if we can't count it, let it through: the agent's pre-read page stops at the limit anyway
  }

  function upload(input) {
    var file = input.files && input.files[0], kind = input.getAttribute('data-mpd-up'), id = input.getAttribute('data-id');
    input.value = '';
    if (!file) return;
    if (/\.doc$/i.test(file.name)) return toast(ERR.old_word);
    if (!/\.(pdf|docx)$/i.test(file.name)) return toast(ERR.bad_file_type);
    var type = /\.pdf$/i.test(file.name) ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    toast('Uploading ' + file.name + '…');
    tooLong(file, lengthOf(kind, id), type).then(function (why) {
      if (!why && file.size > MAX_FILE) why = ERR.file_too_large;
      if (why) { S.upErr = { key: kind + id, text: why }; toast('That file wasn’t uploaded'); return render(); }
      S.upErr = null;
      var r = new FileReader();
      r.onload = function () {
        var data = String(r.result).replace(/^data:[^;]*;/, 'data:' + type + ';');
        api('upload', { kind: kind, target: id, name: file.name, data: data }).then(function (d) { after(d, 'Uploaded ' + file.name); });
      };
      r.onerror = function () { toast("We couldn't read that file. Try saving it again."); };
      r.readAsDataURL(file);
    });
  }

  function viewFile(kind, id) {
    var w = window.open('', '_blank');
    api('file_link', { kind: kind, target: id }).then(function (d) {
      if (!d.ok) { if (w) w.close(); return toast(errText(d)); }
      if (w) w.location = d.url; else location.href = d.url;
    });
  }

  // ---- picker (place / move / rebook) ----------------------------------------------------------
  function openModal(html) { $('mpd-modal-body').innerHTML = html; $('mpd-modal').classList.add('mpd-open'); document.body.style.overflow = 'hidden'; }
  function closeModal() { var m = $('mpd-modal'); if (m) m.classList.remove('mpd-open'); document.body.style.overflow = ''; S.pick = null; }

  function startPick(mode, bookingId, credit, award) {
    // award: a scholarship credit. Scholarship pitches can take any open time in the weekend they were awarded for.
    var mv = mode === 'move' && byId(S.data.bookings, bookingId), only = award ? award.event : mv && mv.scholarship ? mv.event : null;
    var evs = openEvents().filter(function (e) { return !only || e.id === only; });
    if (!evs.length) return toast('No Pitch Day is open for booking right now.');
    var b = bookingId ? byId(S.data.bookings, bookingId) : null;
    var first = b && b.status === 'confirmed' && ev(b.event) && ev(b.event).booking_open ? b.event : evs[0].id;
    S.pick = { sch: !!only, regular: award ? !!award.regular : !!(mv && mv.regular), beginnerOnly: award ? !!award.beginner : !!(mv && mv.beginner_only), only: only, mode: mode, booking: mode === 'move' ? bookingId : null, credit: credit || null, event: first, slot: null, q: '', beg: false,
               opts: { preread: false, beginner: mode === 'move' && b ? !!b.beginner : !!(award && award.beginner), book: (b && b.book) || (books().length === 1 ? books()[0].id : ''), purpose: (b && b.purpose) || 'talk' } };
    renderPick();
    loadBoard(first);
  }

  function boardKey(id) { return id + (S.pick && S.pick.sch && !S.pick.regular ? ':scholarship' : ''); }
  function loadBoard(id) {
    var key = boardKey(id);
    if (S.boards[key]) return renderPick();
    api('board', { event: id, scholarship: key !== id }).then(function (d) {
      if (!S.pick) return;
      S.boards[key] = d.ok ? d : { error: errText(d) };
      renderPick();
    });
  }

  function pickTitle() {
    var p = S.pick;
    if (p.mode === 'move') { var b = byId(S.data.bookings, p.booking); return 'Move your time with ' + (b ? b.agent.name : 'your agent'); }
    return p.sch ? 'Choose your scholarship time' : 'Place a pitch';
  }

  function myAt(ms) { return mine().filter(function (b) { return Date.parse(b.t) === ms && b.id !== (S.pick && S.pick.booking); })[0]; }

  function adjacent(agentSlug, evId, ms) {
    return mine().some(function (b) { return b.id !== S.pick.booking && b.agent.id === agentSlug && b.event === evId && Math.abs(Date.parse(b.t) - ms) === 9e5; });
  }

  function renderPick() {
    var p = S.pick; if (!p) return;
    var tz = S.tz, evs = openEvents().filter(function (e) { return !p.only || e.id === p.only; }), bd = S.boards[boardKey(p.event)];
    var h = '<h3 id="mpd-modal-title" style="font-size:28px;margin:0 30px 6px 0">' + esc(pickTitle()) + '</h3>' +
      '<p class="mpd-small mpd-muted" style="margin:0 0 10px">Times in ' + esc(tzName(new Date(ev(p.event) ? ev(p.event).day1 + 'T19:00:00Z' : Date.now()), tz)) + '. Each time is 15 minutes: 5 in the green room, then 10 with the agent.' + (p.mode !== 'place' ? '' : p.sch ? ' Your scholarship covers this pitch, and your agent won’t be told it’s a scholarship.' : ' No payment: this uses one of your pitch credits.') + (p.beginnerOnly ? ' These agents enjoy talking with true beginners.' : '') + '</p>';
    h += '<div class="mpd-dtabs" role="tablist">' + evs.map(function (e) {
      return '<button type="button" class="mpd-dtab" role="tab" data-mpd-pev="' + esc(e.id) + '" aria-selected="' + (e.id === p.event) + '">' + esc(evTitle(e)) + (e.test ? '<small>Test</small>' : '<small>' + esc(e.name || '') + '</small>') + '</button>';
    }).join('') + '</div>';
    h += '<div class="mpd-filter"><input class="mpd-in" id="mpd-q" placeholder="Search agents or genres" value="' + esc(p.q) + '" style="max-width:320px">' + (p.beginnerOnly ? '' : '<label class="mpd-opt" style="padding:8px 12px"><input type="checkbox" id="mpd-onlybeg"' + (p.beg ? ' checked' : '') + '><span><b>Open to true beginners</b></span></label>') + '</div>';
    if (!bd) h += '<p class="mpd-muted"><span class="mpd-spin"></span>Loading open times…</p>';
    else if (bd.error) h += '<div class="mpd-msg mpd-show mpd-err">' + esc(bd.error) + '</div>';
    else {
      var q = p.q.toLowerCase(), agents = (bd.agents || []).filter(function (a) {
        if ((p.beg || p.beginnerOnly) && !a.beginner) return false;
        if (!q) return true;
        var w = a.wishlist || {};
        return (a.name + ' ' + (a.agency || '') + ' ' + (w.tags || []).join(' ') + ' ' + (w.short || '')).toLowerCase().indexOf(q) >= 0;
      });
      if (p.sch) { // the agents they asked for come first
        var want = (sch().apps.filter(function (x) { return x.event === p.event; })[0] || {}).agents || [];
        agents = agents.map(function (a, i) { var w = want.indexOf(a.id); return { a: a, k: w < 0 ? 100 + i : w }; }).sort(function (x, y) { return x.k - y.k; }).map(function (x) { return x.a; });
      }
      if (!agents.length && p.sch && !q) h += '<p class="mpd-muted">No scholarship times are open right now. One may come back, so check again, or email pitch@storycraftacademy.org.</p>';
      else if (!agents.length) h += '<p class="mpd-muted">' + ((bd.agents || []).length ? 'No agents match.' : 'Agents for this Pitch Day haven’t been announced yet.') + '</p>';
      agents.forEach(function (a) {
        var w = a.wishlist || {}, slots = a.slots || [], open = slots.filter(function (s) { return s.s === 'open'; });
        var days = {};
        slots.forEach(function (s) { var ms = Date.parse(s.t), k = dayKey(ms, tz); (days[k] = days[k] || []).push(s); });
        h += '<div class="mpd-ag"><div class="mpd-agh">' + (a.photo ? '<img class="mpd-av" style="width:48px;height:48px" src="' + esc(a.photo) + '" alt="">' : '<span class="mpd-av" style="width:48px;height:48px">' + esc(initials(a.name)) + '</span>') +
          '<div><h4>' + esc(a.name) + '</h4><div class="mpd-small mpd-muted">' + esc(a.agency || '') + '</div></div></div>' +
          '<div style="margin-top:6px">' + (w.tags || []).slice(0, 8).map(function (t) { return '<span class="mpd-tag">' + esc(t) + '</span>'; }).join('') +
          (p.sch && want.indexOf(a.id) >= 0 ? '<span class="mpd-tag mpd-g">On your list</span>' : '') + (a.beginner ? '<span class="mpd-tag mpd-g">Open to true beginners</span>' : '') + (a.preread ? '<span class="mpd-tag mpd-g">Live Pre-Reads</span>' : '') + '</div>' +
          (w.short ? '<p class="mpd-small" style="margin:6px 0 0">' + esc(w.short) + '</p>' : '') +
          ((w.links || []).length ? '<p class="mpd-small" style="margin:6px 0 0">' + w.links.filter(function (x) { return x && /^https:\/\//.test(x.u); }).map(function (x) { return '<a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.l) + '</a>'; }).join(' · ') + '</p>' : '') +
          '<div class="mpd-times">' + (open.length ? Object.keys(days).sort().map(function (k) {
            return '<div class="mpd-daylbl">' + esc(dayLabel(k, { weekday: 'long', month: 'short', day: 'numeric' })) + '</div>' + days[k].sort(function (x, y) { return Date.parse(x.t) - Date.parse(y.t); }).map(function (s) {
              var ms = Date.parse(s.t), clash = myAt(ms), sel = p.slot && p.slot.id === s.id;
              var off = s.s !== 'open' || !!clash;
              return '<button type="button" class="mpd-t" data-mpd-slot="' + esc(s.id) + '" data-agent="' + esc(a.id) + '" data-t="' + esc(s.t) + '" aria-pressed="' + !!sel + '"' + (off ? ' disabled title="' + (clash ? 'You have a pitch at this time' : 'Taken') + '"' : '') + '>' + esc(tm(new Date(ms), tz)) + '</button>';
            }).join('');
          }).join('') : '<span class="mpd-muted mpd-small">No open times left.</span>') + '</div></div>';
      });
    }
    h += '<div id="mpd-pconf"></div>';
    if ($('mpd-modal').classList.contains('mpd-open')) $('mpd-modal-body').innerHTML = h; else openModal(h);
    renderConfirm();
  }

  function renderConfirm() {
    var p = S.pick, el = $('mpd-pconf'); if (!el) return;
    if (!p.slot) { el.innerHTML = ''; return; }
    var a = p.slot.agent, ms = Date.parse(p.slot.t), cur = p.booking && byId(S.data.bookings, p.booking);
    var adj = adjacent(a.id, p.event, ms);
    var h = '<div class="mpd-confirm"><p style="margin:0 0 8px"><b>' + esc(a.name) + '</b> · ' + esc(when(p.slot.t)) + '</p><div class="mpd-opts" style="margin-top:0">';
    if (p.mode !== 'move' && a.preread && credits('preread').length) h += '<label class="mpd-opt"><input type="checkbox" data-mpd-po="preread"' + (p.opts.preread ? ' checked' : '') + '><span><b>Make it a Live Pre-Read</b><span>Uses one of your Pre-Read credits. Upload your query letter and first 5 pages by ' + esc(preDue(ev(p.event) || {})) + '. That’s your responsibility: if neither is in by then, the pre-read is dropped with no refund or credit.</span></span></label>';
    if (a.beginner && !p.beginnerOnly) h += '<label class="mpd-opt"><input type="checkbox" data-mpd-po="beginner"' + (p.opts.beginner ? ' checked' : '') + '><span><b>I’m a true beginner</b><span>New to pitching, or the manuscript isn’t finished yet.</span></span></label>';
    if (adj) h += '<div class="mpd-opt" style="display:block"><b>Next to your other time with ' + esc(a.name.split(' ')[0]) + '</b><br><label style="margin-right:14px"><input type="radio" name="mpd-pur" value="talk"' + (p.opts.purpose !== 'book2' ? ' checked' : '') + '> More time to talk</label><label><input type="radio" name="mpd-pur" value="book2"' + (p.opts.purpose === 'book2' ? ' checked' : '') + '> A second book</label></div>';
    h += '</div>';
    if (p.mode !== 'move') h += '<div class="mpd-sel"><label class="mpd-k" for="mpd-pbook">Book</label><select class="mpd-in" id="mpd-pbook">' + bookOpts(p.opts.book, true).replace('<option value="__new">+ Add a new book</option>', '') + '</select><span class="mpd-small mpd-muted">You can add or change it later.</span></div>';
    if (p.mode === 'move' && cur && cur.preread && !a.preread) h += '<div class="mpd-msg mpd-show mpd-warn">' + esc(a.name) + ' isn’t taking Live Pre-Reads, so this becomes a live pitch and your Pre-Read comes back as a credit.</div>';
    if (p.mode === 'move' && cur && cur.beginner && !a.beginner) h += '<div class="mpd-msg mpd-show mpd-warn">' + esc(a.name) + ' isn’t taking true beginners, so this becomes a regular pitch.</div>';
    h += '<div class="mpd-msg" id="mpd-m-pick" role="alert"></div><div class="mpd-actions" style="margin-top:10px"><button type="button" class="mpd-btn mpd-gold" data-mpd="confirm-pick">' + (p.mode === 'move' ? 'Move to this time' : 'Book this time') + '</button><button type="button" class="mpd-btn mpd-line" data-mpd="close">Cancel</button></div></div>';
    el.innerHTML = h;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function confirmPick(btn) {
    var p = S.pick, a = p.slot.agent;
    var pur = root.querySelector('input[name="mpd-pur"]:checked');
    var book = $('mpd-pbook') ? $('mpd-pbook').value : '';
    var opts = { purpose: pur ? pur.value : null };
    if (p.mode === 'move') {
      var cur = byId(S.data.bookings, p.booking);
      opts.beginner = !!(p.opts.beginner && a.beginner);
      if (cur && cur.beginner && !a.beginner) opts.beginner = false;
    } else {
      opts.preread = !!(p.opts.preread && a.preread);
      opts.beginner = !!(p.opts.beginner && a.beginner);
      if (book) opts.book = book;
      if (p.sch) opts.scholarship = true;
      else if (p.credit) opts.credit = p.credit;
    }
    busyBtn(btn, p.mode === 'move' ? 'Moving…' : 'Booking…');
    var call = p.mode === 'move' ? api('move', { booking: p.booking, slot: p.slot.id, opts: opts }) : api('place', { slot: p.slot.id, opts: opts });
    call.then(function (d) {
      if (!d.ok) {
        freeBtn(btn); msg('mpd-m-pick', errText(d));
        if (/taken|agent_full|agent_scholarship|not_bookable|kept_for/.test(d.error)) { delete S.boards[boardKey(p.event)]; S.pick.slot = null; loadBoard(p.event); }
        return;
      }
      var moved = p.mode === 'move', back = d.result && d.result.preread_returned;
      closeModal(); setData(d); render();
      toast(moved ? (back ? 'Moved. Your Live Pre-Read is back as a credit.' : 'Moved to your new time') : 'Booked. Add your book details below if you haven’t.');
    });
  }

  function slamPick() {
    var evs = openEvents(), taken = (S.data.slam || []).map(function (x) { return x.event; });
    var h = '<h3 id="mpd-modal-title" style="font-size:28px;margin:0 30px 6px 0">Add your page to a First Pages Slam</h3>' +
      '<p class="mpd-small mpd-muted">Saturdays at 9:00 AM Pacific. A moderator reads first pages aloud to three agents, and each says where they’d stop reading and why. Uses one Slam credit.</p><div class="mpd-sess" style="display:grid;gap:10px;margin-top:12px">';
    evs.forEach(function (e) {
      var mineHere = taken.indexOf(e.id) >= 0, full = e.slam_left < 1;
      h += '<button type="button" class="mpd-btn mpd-line" data-mpd-slamev="' + esc(e.id) + '"' + (mineHere || full ? ' disabled' : '') + '>' + esc(e.slam_start ? when(e.slam_start, 75) : evTitle(e)) + ' · ' + (mineHere ? 'Your page is in' : full ? 'Full' : plural(e.slam_left, 'spot') + ' left') + '</button>';
    });
    openModal(h + '</div><div class="mpd-msg" id="mpd-m-pick" role="alert"></div>');
  }

  // ---- events ---------------------------------------------------------------------------------
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'mpd-f-email') sendCode();
    else if (e.target.id === 'mpd-f-code') verify();
  });

  root.addEventListener('click', function (e) {
    if (e.target.id === 'mpd-modal') { closeModal(); return; }
    var t = e.target.closest('[data-mpd],[data-mpd-move],[data-mpd-release],[data-mpd-addpre],[data-mpd-editbook],[data-mpd-archive],[data-mpd-view],[data-mpd-pev],[data-mpd-slot],[data-mpd-choice],[data-mpd-rebook],[data-mpd-slamev],[data-mpd-slamrel],[data-mpd-sch],[data-mpd-schwd]');
    if (!t) return;
    var a = t.getAttribute('data-mpd'), id;
    if (a === 'resend') { S.step = 'email'; renderSignIn(); sendCode(); return; }
    if (a === 'other-email') { S.step = 'email'; S.email = ''; renderSignIn(); return; }
    if (a === 'reload') { load(); return; }
    if (a === 'signout') { api('sign_out'); saveSession(null); S.session = null; S.data = null; S.step = 'email'; renderSignIn('You’re signed out on this device.'); return; }
    if (a === 'close') { closeModal(); return; }
    if (a === 'place') { startPick('place'); return; }
    if (a === 'slam') { slamPick(); return; }
    if (a === 'newbook') { S.book = 'new'; render(); $('mpd-b-title') && $('mpd-b-title').focus(); return; }
    if (a === 'cancelbook') { S.book = null; S.pendingBook = null; render(); return; }
    if (a === 'savebook') { saveBook(t.getAttribute('data-id'), t); return; }
    if (a === 'saveprof') {
      var name = $('mpd-p-name').value.trim();
      if (name.length < 2) return msg('mpd-m-prof', ERR.name_required);
      busyBtn(t, 'Saving…');
      api('save_profile', { name: name, bio: $('mpd-p-bio').value }).then(function (d) { after(d, 'Saved', t, 'mpd-m-prof'); });
      return;
    }
    if (a === 'confirm-pick') { confirmPick(t); return; }
    if ((id = t.getAttribute('data-mpd-move'))) { startPick('move', id); return; }
    if ((id = t.getAttribute('data-mpd-addpre'))) {
      var ap = byId(S.data.bookings, id);
      if (!window.confirm('Add your Live Pre-Read to your pitch with ' + ap.agent.name + '?\n\nUpload your query letter and first 5 pages by ' + preDue(ev(ap.event) || {}) + '. That’s your responsibility: if neither is in by then, the pre-read is dropped with no refund or credit.')) return;
      busyBtn(t, 'Adding…');
      api('add_preread', { booking: id }).then(function (d) { after(d, 'Added. Upload your files below.', t); });
      return;
    }
    if ((id = t.getAttribute('data-mpd-rebook'))) { var rb = byId(S.data.bookings, id); startPick('place', id, rb && rb.credit); return; }
    if ((id = t.getAttribute('data-mpd-sch'))) { startPick('place', null, null, byId(sch().credits, id)); return; }
    if ((id = t.getAttribute('data-mpd-schwd'))) {
      if (!window.confirm('Withdraw your scholarship application for this Pitch Day? We’ll delete your answers about how you identify. If applications are still open, you can apply again, with a new place in line.')) return;
      busyBtn(t, 'Withdrawing…');
      api('scholarship_withdraw', { event: id }).then(function (d) { after(d, 'Application withdrawn', t); });
      return;
    }
    if ((id = t.getAttribute('data-mpd-release'))) {
      var rel = byId(S.data.bookings, id);
      if (rel && rel.scholarship) {
        if (!window.confirm('Give back your scholarship time with ' + rel.agent.name + '? It goes to the next writer waiting, and you won’t get it back. To keep your pitch and change the agent or time, use Move.')) return;
        busyBtn(t, 'Saving…');
        api('release', { booking: id }).then(function (d) { after(d, 'Given back. Thank you for letting another writer have it.', t); });
        return;
      }
      if (!window.confirm('Give back your time with ' + (rel ? rel.agent.name : 'this agent') + ' and keep it as a credit? Someone else can book the time. Your credit keeps its original expiry date.')) return;
      busyBtn(t, 'Saving…');
      api('release', { booking: id }).then(function (d) { after(d, 'Saved as a credit', t); });
      return;
    }
    if ((id = t.getAttribute('data-mpd-choice'))) {
      var ch = id, bid = t.getAttribute('data-id');
      if (ch === 'refund' && !window.confirm('Ask StoryCraft to refund this pitch? Your credit for it is removed once the refund goes through.')) return;
      busyBtn(t, 'Saving…');
      api('cancel_choice', { booking: bid, choice: ch }).then(function (d) { after(d, ch === 'refund' ? 'Refund requested. We’ll email you when it’s done.' : 'Kept as a credit', t); });
      return;
    }
    if ((id = t.getAttribute('data-mpd-editbook'))) { S.book = id; render(); var c = $('mpd-books'); if (c) c.scrollIntoView({ behavior: 'smooth' }); return; }
    if ((id = t.getAttribute('data-mpd-archive'))) {
      var bk = byId(S.data.books, id);
      busyBtn(t, '…');
      api('save_book', { book: { id: id, title: bk.title, genre: bk.genre, words: bk.words, logline: bk.logline, comps: bk.comps, status: bk.status, archived: !bk.archived, no_ai: true } }).then(function (d) { after(d, bk.archived ? 'Book brought back' : 'Book archived', t); });
      return;
    }
    if ((id = t.getAttribute('data-mpd-view'))) { viewFile(id, t.getAttribute('data-id')); return; }
    if ((id = t.getAttribute('data-mpd-pev'))) { S.pick.event = id; S.pick.slot = null; renderPick(); loadBoard(id); return; }
    if ((id = t.getAttribute('data-mpd-slot'))) {
      var bd = S.boards[boardKey(S.pick.event)], ag = byId(bd && bd.agents, t.getAttribute('data-agent'));
      S.pick.slot = { id: id, t: t.getAttribute('data-t'), agent: ag };
      root.querySelectorAll('.mpd-t[aria-pressed=true]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      t.setAttribute('aria-pressed', 'true');
      renderConfirm(); return;
    }
    if ((id = t.getAttribute('data-mpd-slamev'))) {
      busyBtn(t, 'Adding…');
      api('slam_place', { event: id }).then(function (d) {
        if (!d.ok) { freeBtn(t); return msg('mpd-m-pick', errText(d)); }
        closeModal(); setData(d); render(); toast('You’re in the First Pages Slam. Upload your first page below.');
      });
      return;
    }
    if ((id = t.getAttribute('data-mpd-slamrel'))) {
      if (!window.confirm('Give back your First Pages Slam spot? Your Slam credit comes back, and any page you uploaded is deleted.')) return;
      busyBtn(t, 'Saving…');
      api('slam_release', { spot: id }).then(function (d) { after(d, 'Slam spot given back. Your credit is ready to use again.', t); });
    }
  });

  root.addEventListener('change', function (e) {
    var t = e.target, id;
    if (t.id === 'mpd-tz') { S.tz = t.value; ls(TZKEY, t.value); render(); return; }
    if (t.hasAttribute('data-mpd-up')) { upload(t); return; }
    if ((id = t.getAttribute('data-mpd-setbook'))) { setBook(id, t.value, t); return; }
    if ((id = t.getAttribute('data-mpd-slambook'))) {
      if (t.value === '__new') { S.pendingBook = { slam: id }; S.book = 'new'; render(); var c = $('mpd-books'); if (c) c.scrollIntoView({ behavior: 'smooth' }); return; }
      if (!t.value) return;
      t.disabled = true;
      api('slam_book', { spot: id, book: t.value }).then(function (d) { after(d, 'Book updated'); });
      return;
    }
    if ((id = t.getAttribute('data-mpd-fbbook'))) {
      if (t.value === '__new') { S.pendingBook = { feedback: id }; S.book = 'new'; render(); var c2 = $('mpd-books'); if (c2) c2.scrollIntoView({ behavior: 'smooth' }); return; }
      if (!t.value) return;
      t.disabled = true;
      api('feedback_book', { credit: id, book: t.value }).then(function (d) { after(d, 'Book updated'); });
      return;
    }
    if (t.hasAttribute('data-mpd-po')) { S.pick.opts[t.getAttribute('data-mpd-po')] = t.checked; return; }
    if (t.name === 'mpd-pur') { S.pick.opts.purpose = t.value; return; }
    if (t.id === 'mpd-pbook') { S.pick.opts.book = t.value; return; }
    if (t.id === 'mpd-onlybeg') { S.pick.beg = t.checked; S.pick.slot = null; renderPick(); return; }
  });

  var qT;
  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'mpd-code' && t.value.replace(/\D/g, '').length === 6) verify();
    if (t.id === 'mpd-q') {
      clearTimeout(qT);
      qT = setTimeout(function () { S.pick.q = t.value; S.pick.slot = null; renderPick(); var q = $('mpd-q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250);
    }
  });

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('mpd-modal').classList.contains('mpd-open')) closeModal(); });

  // ---- start ----------------------------------------------------------------------------------
  S.session = loadSession();
  if (S.session) { S.email = S.session.email; load(); } else renderSignIn();
})();
