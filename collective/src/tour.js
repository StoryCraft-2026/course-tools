(function () {
  var root = document.getElementById('schRoot');
  if (!root || root.getAttribute('data-sch') === '1') return;
  root.setAttribute('data-sch', '1');

  /* ---------- SETTINGS ---------- */
  var SPRITE = 'https://storycraft-2026.github.io/course-tools/collective/app-tour-2026-12.jpg';
  var COMMUNITY = 'https://www.storycraftacademy.org/products/communities/v2/writerscollective';
  var LINKS = {
    intro: COMMUNITY + '/channel/ac8367a1-5068-4d56-8a83-0c7d108fec1e?type=forum',
    challenges: COMMUNITY + '/challenges',
    meetups: COMMUNITY + '/access-group/9011e36d-50ea-4e8f-b245-e3bea2859827/meetups',
    critique: 'https://www.storycraftacademy.org/read-and-critique',
    tracker: 'https://www.storycraftacademy.org/tracker',
    courses: 'https://www.storycraftacademy.org/courses',
    workshops: 'https://www.storycraftacademy.org/writing-workshops',
    tools: 'https://www.storycraftacademy.org/free-tools'
  };
  /* screens, left to right in the sprite (each 540 x 1092) */
  var SC = { menu: 0, feed: 1, challenges: 2, courses: 3, workshops: 4, tools: 5, tracker: 6, critique: 7 };
  var SCREENS = 8;

  var STOPS = [
    { id: 'tabs', label: 'Bottom bar', screen: SC.feed,
      title: 'Five tabs, always at the bottom',
      body: ['Everything in the app sits behind these tabs: Community, Course Library, Workshops, Free Tools, and Your Products, where everything you have access to lives.', 'This phone works, by the way. Tap a tab to jump to that part of the tour.'],
      mark: { x: 50, y: 95.6, w: 96, h: 8, tag: 'your five doors', side: 'top', align: 'center', still: true, box: true } },
    { id: 'feed', label: 'General Chat', screen: SC.feed,
      title: 'General Chat is where we talk',
      body: ['Share a win, ask the question you’ve been stuck on, or answer someone else’s. Tap “What’s new?” to post.', 'A good first move: comment on someone else’s post before you write your own.'],
      link: ['Open the community', COMMUNITY],
      mark: { x: 50, y: 32.8, w: 94, h: 5.6, tag: 'say hello', side: 'bottom', align: 'start', box: true } },
    { id: 'menu', label: 'Menu', screen: SC.menu,
      title: 'The menu is your map',
      body: ['Tap the three lines at the top left of the Community tab and this opens.', 'Meetups, Writing Challenges, Read & Critique, and the Writing Tracker all live here, along with channels like Introductions and Publishing Path. Those four are the next four stops.'],
      mark: { x: 28, y: 50.85, w: 48, h: 22, tag: 'four to know', side: 'bottom', align: 'start', box: true } },
    { id: 'meetups', label: 'Meetups', screen: SC.menu,
      title: 'Meetups get you writing with company',
      body: ['Tap Meetup in the menu to see what’s coming up, like Write Together Wednesday and Thursday Writing Sprints. Cameras are optional.', 'Tap Sign Up to save your seat, then add it to your calendar so it doesn’t slip past you.'],
      link: ['See upcoming meetups', LINKS.meetups],
      mark: { x: 18, y: 42.1, w: 26, h: 4.4, tag: 'tap Meetup', side: 'top', align: 'start' } },
    { id: 'challenges', label: 'Challenges', screen: SC.challenges,
      title: 'Writing Challenges stretch your skills',
      body: ['Short & Sweet challenges are quick sparks. Monthly Prompts ask more of you, and come with feedback from our team and prizes for the winners.', 'Tap Join, post your entry, then read what other writers did with the same prompt.'],
      link: ['See this week’s challenges', LINKS.challenges],
      mark: { x: 85.7, y: 61.1, w: 15.5, h: 5, tag: 'tap Join', side: 'top', align: 'end' } },
    { id: 'critique', label: 'Read & Critique', screen: SC.critique,
      title: 'Read & Critique trades pages for feedback',
      body: ['Read another writer’s pages and leave a critique to earn quills. Quills get your own pages read.', 'New here? The Guide tab explains how it works. Readers marked most helpful top a monthly board.'],
      link: ['Open Read & Critique', LINKS.critique],
      mark: { x: 85, y: 18.2, w: 22, h: 5.8, tag: 'new? start here', side: 'bottom', align: 'end' } },
    { id: 'tracker', label: 'Tracker', screen: SC.tracker,
      title: 'The Writing Tracker keeps your count',
      body: ['Log words, pages edited and minutes, and watch your month fill in. Set a private goal, or join the monthly StoryCraft challenge.', 'Everything you log adds to the StoryCraft total, which has passed a million words since Novel November.'],
      link: ['Open the Tracker', LINKS.tracker],
      mark: { x: 47.8, y: 81.1, w: 90, h: 4.4, tag: 'your month at a glance', side: 'top', align: 'start', box: true } },
    { id: 'courses', label: 'Courses', screen: SC.courses,
      title: 'Course Library: try before you commit',
      body: ['Courses and workshop recordings, sorted by type, topic, and presenter. Open any course to watch a preview and get a feel for the teacher.', 'The full courses and recordings are part of the Academy Membership.'],
      link: ['Browse the courses', LINKS.courses],
      mark: { x: 32, y: 68, w: 56, h: 15.5, tag: 'peek inside', side: 'top', align: 'start', box: true } },
    { id: 'workshops', label: 'Workshops', screen: SC.workshops,
      title: 'Workshops put you in the room with pros',
      body: ['Live sessions with literary agents, editors, and published authors, with time built in for your questions.', 'Swipe to see what’s coming up. Academy members can join every one, or you can buy a ticket for a single workshop.'],
      link: ['See the workshop schedule', LINKS.workshops],
      mark: { x: 50, y: 68.6, w: 24, h: 3, tag: 'swipe for more', side: 'bottom', align: 'center' } },
    { id: 'tools', label: 'Free Tools', screen: SC.tools,
      title: 'Free Tools, whenever you need them',
      body: ['The Writing Room sprint timer, the Prompt Generator, the Care Quotient Quiz, the Guide to Querying, and the Writers Block Quiz. They’re yours to use any time.', 'Want the Storymetrics primer? It’s on the website, just below this tour.'],
      link: ['Open the free tools', LINKS.tools],
      mark: { x: 26.5, y: 47, w: 45, h: 22.2, tag: 'try a sprint', side: 'top', align: 'start', box: true } }
  ];

  /* places on each screenshot that jump somewhere when tapped: [x, y, w, h, stop id, label] in % */
  /* bottom bar: [left %, stop id, label], each 20% wide; Your Products has no stop */
  var TABS = [[0, 'feed', 'Community'], [20, 'courses', 'Course Library'], [40, 'workshops', 'Workshops'], [60, 'tools', 'Free Tools']];
  var HITS = {};
  HITS[SC.feed] = [[1, 2, 12, 6.5, 'menu', 'Open the menu']];
  HITS[SC.tracker] = [[1, 2, 12, 6.5, 'menu', 'Open the menu']];
  HITS[SC.critique] = [[1, 1.5, 12, 6.5, 'menu', 'Open the menu']];
  HITS[SC.menu] = [[3, 40, 85, 4.3, 'meetups', 'Meetup'], [3, 44.3, 85, 4.3, 'challenges', 'Writing Challenges'], [3, 53, 85, 4.3, 'critique', 'Read & Critique'], [3, 57.4, 85, 4.3, 'tracker', 'Writing Tracker'], [3, 61.7, 85, 4.4, 'feed', 'General Chat'], [79, 0.8, 11, 6.5, 'feed', 'Close the menu']];

  /* ---------- BUILD ---------- */
  var trail = root.querySelector('.sch-trail');
  var screenEl = root.querySelector('.sch-screen');
  var film = root.querySelector('.sch-film');
  var note = root.querySelector('.sch-note');
  var head = root.querySelector('.sch-head');
  var ctl = root.querySelector('.sch-ctl');
  var burst = root.querySelector('.sch-burst');
  var phone = root.querySelector('.sch-phonewrap');
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z"/></svg>';
  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5c1.6 4 1.2 8-.3 14"/><path d="M5.2 12.4l4.4 4.6 4.8-4.2"/></svg>';
  /* hand-drawn loops on a 100 x 100 grid: one for roundish things, one for long things like the tab bar */
  var RING = 'M9 55C5 26 30 7 55 6C80 5 97 26 95 52C93 78 70 95 46 94C20 93 5 76 8 50C10 36 19 21 34 13';
  var RING_LONG = 'M3 58C1 24 4 9 16 7L84 5C96 5 99 22 98 50C97 80 95 93 83 94L15 96C4 96 1 82 2 52C3 30 5 16 12 11L30 8';
  function ringPath(w, h, box) {
    var k = 0;
    return (box ? RING_LONG : RING).replace(/-?\d+(\.\d+)?/g, function (n) { return (n / 100 * (k++ % 2 ? h : w)).toFixed(1); });
  }
  var cur = -1, done = false, visited = {};

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function indexOf(id) { for (var i = 0; i < STOPS.length; i++) if (STOPS[i].id === id) return i; return 0; }

  STOPS.forEach(function (s, i) {
    var b = el('button', 'sch-star', STAR + '<span class="sch-star-l">' + esc(s.label) + '</span>');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Stop ' + (i + 1) + ': ' + s.label);
    b.addEventListener('click', function () { go(i, true); });
    trail.appendChild(b);
  });

  var frames = [];
  for (var f = 0; f < SCREENS; f++) {
    var fr = el('div', 'sch-frame');
    fr.style.backgroundPosition = (f / (SCREENS - 1) * 100) + '% 0';
    film.appendChild(fr); frames.push(fr);
  }
  film.appendChild(el('div', 'sch-loading', 'Opening the app…'));
  var layer = el('div', 'sch-layer'); film.appendChild(layer);

  var img = new Image();
  img.onload = function () { frames.forEach(function (x) { x.style.backgroundImage = 'url("' + SPRITE + '")'; }); root.classList.add('sch-ready'); };
  img.onerror = function () { var l = root.querySelector('.sch-loading'); if (l) l.textContent = 'The screenshots didn’t load. Refresh the page to try again.'; };
  img.src = SPRITE;

  function hit(x, y, w, h, id, label) {
    var b = el('button', 'sch-hit'); b.type = 'button'; b.setAttribute('aria-label', label);
    b.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + w + '% !important;height:' + h + '%;';
    b.addEventListener('click', function () { go(indexOf(id), true); });
    return b;
  }

  function drawLayer(s) {
    layer.innerHTML = '';
    TABS.forEach(function (t) { layer.appendChild(hit(t[0], 89, 20, 11, t[1], t[2] + ' tab')); });
    (HITS[s.screen] || []).forEach(function (h) { layer.appendChild(hit(h[0], h[1], h[2], h[3], h[4], h[5])); });
    if (done || !s.mark) return;
    var m = s.mark;
    var mk = el(m.still ? 'div' : 'button', 'sch-mark' + (m.still ? ' is-static' : '') + (m.box ? ' is-long' : ''));
    if (!m.still) { mk.type = 'button'; mk.setAttribute('aria-label', 'Next stop'); mk.addEventListener('click', function () { next(); }); }
    mk.style.cssText = 'left:' + m.x + '%;top:' + m.y + '%;width:' + m.w + '% !important;height:' + m.h + '%;';
    var rw = Math.max(20, film.offsetWidth * m.w / 100 + 18), rh = Math.max(20, film.offsetHeight * m.h / 100 + 18), d = ringPath(rw, rh, m.box);
    mk.innerHTML = '<span class="sch-dim"></span><span class="sch-pulse"></span>' +
      '<svg class="sch-ring" viewBox="0 0 ' + rw.toFixed(1) + ' ' + rh.toFixed(1) + '" aria-hidden="true"><path class="sch-ring-under" pathLength="1" d="' + d + '"/><path class="sch-ring-top" pathLength="1" d="' + d + '"/></svg>' +
      '<span class="sch-tag is-' + m.side + ' is-' + m.align + '">' + ARROW + esc(m.tag) + '</span>';
    layer.appendChild(mk);
  }

  function pan(s) {
    var fh = film.offsetHeight, sh = screenEl.clientHeight, y = 0;
    if (fh > sh + 2) {
      var focus = (done || !s.mark) ? 0 : s.mark.y / 100 * fh;
      y = Math.max(0, Math.min(fh - sh, focus - sh * 0.52));
    }
    film.style.setProperty('--sch-pan', (-y) + 'px');
  }

  function drawNote(s, i, byUser) {
    var top, body, nav;
    if (done) {
      top = '<p class="sch-kicker">Tour complete</p><h3 class="sch-title">You know your way around</h3>';
      body = '<p class="sch-body">Now the good part: say hello. Tell us what you’re writing in Introductions, and somebody will write back.</p>';
      nav = '<button type="button" class="sch-btn is-ghost" data-act="restart">Take it again</button>' +
        '<a class="sch-btn is-gold" href="' + LINKS.intro + '" target="_blank" rel="noopener">Introduce yourself</a>';
    } else {
      var last = i === STOPS.length - 1;
      top = '<p class="sch-kicker">Stop ' + (i + 1) + ' of ' + STOPS.length + '</p><h3 class="sch-title">' + esc(s.title) + '</h3>';
      body = s.body.map(function (p) { return '<p class="sch-body">' + esc(p) + '</p>'; }).join('') +
        (s.link ? '<a class="sch-link" href="' + s.link[1] + '" target="_blank" rel="noopener">' + esc(s.link[0]) + '</a>' : '');
      nav = '<button type="button" class="sch-btn is-ghost" data-act="back"' + (i === 0 ? ' disabled' : '') + '>Back</button>' +
        '<button type="button" class="sch-btn" data-act="next">' + (last ? 'Finish the tour' : 'Next: ' + esc(STOPS[i + 1].label)) + '</button>';
    }
    var ae = document.activeElement;
    var lost = byUser && (!ae || ae === document.body || !root.contains(ae) || note.contains(ae) || ctl.contains(ae) || layer.contains(ae));
    /* the name and the buttons are drawn twice: beside the phone on wide screens, around it on phones */
    head.innerHTML = top;
    ctl.innerHTML = nav;
    note.innerHTML = top + body + '<div class="sch-nav">' + nav + '</div>';
    note.classList.remove('is-swap'); void note.offsetWidth; note.classList.add('is-swap');
    if (lost) {
      var nb = [].filter.call(root.querySelectorAll('[data-act="next"], a.sch-btn'), function (b) { return b.offsetParent !== null; })[0];
      if (nb) { try { nb.focus({ preventScroll: true }); } catch (e) {} }
    }
  }

  function celebrate() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    burst.innerHTML = '';
    for (var k = 0; k < 16; k++) {
      var a = (k / 16) * Math.PI * 2 + Math.random() * 0.4, r = 110 + Math.random() * 110;
      var st = el('i');
      st.style.setProperty('--dx', Math.round(Math.cos(a) * r) + 'px');
      st.style.setProperty('--dy', Math.round(Math.sin(a) * r - 30) + 'px');
      st.style.animationDelay = Math.round(Math.random() * 160) + 'ms';
      burst.appendChild(st);
    }
    setTimeout(function () { burst.innerHTML = ''; }, 1600);
  }

  function go(i, byUser) {
    i = Math.max(0, Math.min(STOPS.length - 1, i));
    done = false; cur = i; visited[i] = true;
    render(byUser);
  }
  function next() { if (cur >= STOPS.length - 1) { done = true; render(true); celebrate(); } else go(cur + 1, true); }

  function render(byUser) {
    var s = STOPS[cur], shown = done ? SC.feed : s.screen;
    frames.forEach(function (x, k) { x.classList.toggle('is-on', k === shown); });
    [].forEach.call(trail.children, function (b, k) {
      var on = !done && k === cur;
      b.classList.toggle('is-on', on); b.classList.toggle('is-done', (done || !on) && !!visited[k]);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    drawNote(s, cur, byUser);
    drawLayer(done ? { screen: SC.feed } : s);
    pan(s);
    /* only move the page when the phone has scrolled out of sight */
    if (byUser && phone.scrollIntoView) {
      var pr = phone.getBoundingClientRect();
      if (pr.bottom < 140 || pr.top > window.innerHeight - 140) {
        var tgt = head.offsetParent !== null ? root : phone;
        try { tgt.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { tgt.scrollIntoView(); }
      }
    }
  }

  root.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-act]') : null; if (!t) return;
    var a = t.getAttribute('data-act');
    if (a === 'next') next(); else if (a === 'back') go(cur - 1, true); else if (a === 'restart') go(0, true);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' && (cur > 0 || done)) { e.preventDefault(); go(done ? cur : cur - 1, true); }
  });
  var rz, lastW = film.offsetWidth;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () {
      if (film.offsetWidth !== lastW) { lastW = film.offsetWidth; drawLayer(done ? { screen: SC.feed } : STOPS[cur]); }
      pan(STOPS[cur]);
    }, 150);
  });

  go(0, false);
})();
