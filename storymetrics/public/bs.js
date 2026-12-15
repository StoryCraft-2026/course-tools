/* Public Storymetrics Beat Sheet: icons, the four-act timeline, hover definitions, search, fixed nav,
   locked-beat panels, Story Clock lightbox and glossary filter.
   The page text is already in the HTML; this only adds behaviour. Requires SMX + SMXUI. */
(function (SM, UI) {
  var roots = [].slice.call(document.querySelectorAll('.smx.bs'));
  if (!roots.length || window.__smxbs) return; window.__smxbs = 1;
  var esc = SM.esc;
  var PDF = 'https://storycraft-2026.github.io/course-tools/storymetrics/storymetrics-beat-sheet.pdf';
  var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>';
  var LOCK = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/></svg>';
  function $(sel) { return document.querySelector('.bs ' + sel) || document.querySelector(sel); }
  function $$(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* icons (drawn here to keep the page HTML small) */
  $$('.bs [data-ico]').forEach(function (el) { el.outerHTML = UI.icon(el.getAttribute('data-ico')); });

  /* the four-act timeline: sequences, acts, posture bands, Major Beats */
  $$('.bs [data-track]').forEach(function (el) {
    var seq = '<div class="bs-tr__seq">' + SM.sequences.map(function (s) {
      return '<span style="left:' + s.from + '%;width:' + (s.to - s.from) + '%" title="' + esc(s.name) + ': taught in the Novel Lab"><b>' + LOCK + esc(s.name) + '</b></span>';
    }).join('') + '</div>';
    var h = '<div class="bs-tr"><div class="bs-tr__acts">' + SM.acts.map(function (a) {
      return '<span style="left:' + ((a.n - 1) * 25) + '%">Act ' + a.roman + ' <em>' + esc(a.name) + '</em></span>';
    }).join('') + '</div>' + seq + '<div class="bs-tr__band">' + SM.postures.map(function (p) {
      var w = p.to - p.from + 1;
      return '<a class="bs-tr__p' + (w < 6 ? ' is-thin' : '') + '" href="#p-' + p.id + '" data-posture="' + p.id + '" style="--pc:' + p.color + ';flex:' + w + '" title="' + esc(p.name + ' · ' + p.range) + '"><span>' + esc(w < 6 ? p.num : p.short) + '</span></a>';
    }).join('') + [25, 50, 75].map(function (x) { return '<i class="bs-tr__div" style="left:' + x + '%"></i>'; }).join('') +
      '</div><div class="bs-tr__mb">' + SM.beats.filter(function (b) { return b.type === 'MB'; }).map(function (b, i) {
        return '<a class="bs-tr__star' + (i % 2 ? ' is-low' : '') + '" href="#b-' + b.id + '" style="left:' + Math.max(1.5, b.pct) + '%" aria-label="' + esc(b.name + ', ' + b.pos) + '">' + STAR + '<b>' + esc(b.pos.replace('Story start', '0%')) + '</b><span>' + esc(b.name) + '</span></a>';
      }).join('') + '</div><div class="bs-tr__ends"><span>Story start</span><span>The end</span></div></div>';
    el.innerHTML = h;
  });

  /* hover definitions */
  roots.forEach(function (r) { UI.linkify(r); });
  UI.initTips(document.body, { refHref: '' });

  /* hero entrance */
  var hero = $('.bs-hero');
  if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('is-in'); }, 60); });

  /* reveal on scroll */
  var rv = $$('.bs .bs-steps li, .bs .bs-sector, .bs .bs-deep__list li, .bs .bs-cmp, .bs .bs-flow__acts li, .bs .bs-track, .bs .bs-clock__fig, .bs .bs-key, .bs .bs-form__art');
  if ('IntersectionObserver' in window && !reduce) {
    rv.forEach(function (el, i) { el.classList.add('bs-rv'); el.style.transitionDelay = ((el.style.getPropertyValue('--i') || 0) % 4) * 80 + 'ms'; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* smooth jumps that clear the fixed nav; a beat opens its locked panel first */
  function go(hash, flash) {
    var el = document.getElementById(hash.replace(/^#/, ''));
    if (!el) return false;
    var lk = el.closest && el.closest('details.bs-lk');
    if (lk && !lk.open) lk.open = true;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 96;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', '#' + el.id);
    var target = el.classList.contains('bs-lb') || el.classList.contains('bs-sector') ? el : null;
    if (flash && target) { target.classList.remove('is-hit'); void target.offsetWidth; target.classList.add('is-hit'); }
    return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !a.closest('.bs, .bs-search')) return;
    var h = a.getAttribute('href');
    if (h.length > 1 && document.getElementById(h.slice(1))) { e.preventDefault(); closeSearch(); go(h, true); }
  });

  /* fixed nav + scroll spy */
  var nav = $('.bs-nav'), acts = $$('.bs .bs-act, .bs .bs-clock'), bands = $$('.bs .bs-nav__bar i, .bs .bs-tr__p'), links = $$('.bs .bs-nav__links a[data-act]');
  var secEls = $$('.bs .bs-sector');
  function spy() {
    var hb = hero ? hero.getBoundingClientRect().bottom : 0;
    if (nav) nav.classList.toggle('is-on', hb < 0);
    var y = window.innerHeight * .3, act = null, pos = null;
    acts.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) act = s.getAttribute('data-act') || 'clock'; });
    secEls.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) pos = s.getAttribute('data-posture'); });
    links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-act') === act); });
    bands.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === pos); });
  }
  var spyT = 0;
  window.addEventListener('scroll', function () { if (!spyT) spyT = requestAnimationFrame(function () { spyT = 0; spy(); }); }, { passive: true });
  spy();

  /* Story Clock lightbox */
  var ov = null;
  document.addEventListener('click', function (e) {
    var z = e.target.closest && e.target.closest('[data-zoom]');
    if (!z) return;
    var img = z.querySelector('img');
    if (!ov) {
      ov = document.createElement('div'); ov.className = 'bs-lb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'The Story Clock, enlarged');
      ov.innerHTML = '<img alt=""><button type="button" aria-label="Close">×</button>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function () { ov.classList.remove('is-on'); z.focus(); });
    }
    var big = ov.querySelector('img'); big.src = img.currentSrc || img.src; big.alt = img.alt;
    ov.classList.add('is-on'); ov.querySelector('button').focus();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov) ov.classList.remove('is-on'); });

  /* glossary filter */
  var gIn = $('[data-gfilter]');
  if (gIn) gIn.addEventListener('input', function () {
    var q = gIn.value.trim().toLowerCase(), any = false;
    $$('.bs [data-ggroup]').forEach(function (g) {
      var n = 0;
      [].forEach.call(g.querySelectorAll('[data-gitem]'), function (it) {
        var ok = !q || it.textContent.toLowerCase().indexOf(q) > -1; it.hidden = !ok; if (ok) n++;
      });
      g.hidden = !n; if (n) any = true;
    });
    var none = $('.bs-gloss__none'); if (none) none.hidden = any;
  });

  /* search palette */
  var idx = [];
  SM.acts.forEach(function (a) { idx.push({ t: 'Act ' + a.roman + ': ' + a.name, k: a.range + ' · ' + a.movement, h: '#act-' + a.n, dot: a.roman, c: '#b11f24', top: 1 }); });
  idx.push({ t: 'The Story Clock', k: 'Acts, Sectors and key beats in a single view', h: '#story-clock', dot: '◷', c: '#1f2a5c', top: 1 });
  SM.postures.forEach(function (p) { idx.push({ t: p.name, k: p.label + ' · ' + p.range + ' · ' + p.summary, h: '#p-' + p.id, ico: p.id, c: p.color }); });
  SM.beats.forEach(function (b) {
    var p = SM.postureById(b.posture);
    idx.push({ t: b.name, k: b.pos + (SM.typeNames[b.type] ? ' · ' + SM.typeNames[b.type] : '') + ' · ' + p.name + ' · Taught in the Novel Lab', h: '#b-' + b.id, lk: b.type !== 'MB', mb: b.type === 'MB', c: p.color, top: b.type === 'MB' });
  });
  SM.glossary.forEach(function (g) {
    if (g.posture) return;
    idx.push({ t: g.t, k: g.k + ' · ' + g.d, h: '#g-' + SM.slug(g.t), dot: 'Aa', c: '#636a86', alt: (g.a || []).join(' ') });
  });
  var alias = { midpoint: 'point of no return', 'dark night': 'all is lost', 'dark night of the soul': 'all is lost', finale: 'climax', 'inciting incident': 'inciting event', 'opening image': 'opening', 'final image': 'the end', 'catalyst': 'inciting event', 'break into two': 'crossing the threshold', 'three act': 'act i', 'four act': 'act i', 'character arc': 'the sleeper' };
  idx.forEach(function (it) { it.s = (it.t + ' ' + (it.alt || '') + ' ' + it.k).toLowerCase(); });
  idx.forEach(function (it) { Object.keys(alias).forEach(function (k) { if (it.t.toLowerCase().indexOf(alias[k]) === 0 || it.t.toLowerCase().indexOf(alias[k]) === 5) it.s += ' ' + k; }); });

  var pal = document.createElement('div');
  pal.className = 'bs-search'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-modal', 'true'); pal.setAttribute('aria-label', 'Search the beat sheet');
  pal.innerHTML = '<div class="bs-search__box"><label class="bs-search__bar"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>' +
    '<input type="search" placeholder="Search acts, postures, beats and terms" aria-label="Search acts, postures, beats and terms" autocomplete="off"><kbd>Esc</kbd></label>' +
    '<ul class="bs-search__list" role="listbox"></ul><div class="bs-search__foot"><span>↑ ↓ to move</span><span>Enter to jump</span></div></div>';
  document.body.appendChild(pal);
  var pIn = pal.querySelector('input'), pList = pal.querySelector('ul'), sel = 0, shown = [], lastFocus = null;
  function score(it, q) {
    var t = it.t.toLowerCase();
    if (t === q) return 0; if (t.indexOf(q) === 0) return 1; if (t.indexOf(q) > -1) return 2;
    return it.s.indexOf(q) > -1 ? 3 : 9;
  }
  function render() {
    var q = pIn.value.trim().toLowerCase();
    shown = q ? idx.map(function (it) { return { it: it, s: score(it, q) }; }).filter(function (x) { return x.s < 9; })
      .sort(function (a, b) { return a.s - b.s; }).slice(0, 12).map(function (x) { return x.it; })
      : idx.filter(function (it) { return it.top; });
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    pList.innerHTML = shown.length ? shown.map(function (it, i) {
      return '<li><a href="' + it.h + '" role="option" class="' + (i === sel ? 'is-sel' : '') + '" data-i="' + i + '"><span class="bs-search__dot' + (it.mb ? ' is-mb' : '') + (it.lk ? ' is-lk' : '') + '" style="--pc:' + it.c + '">' +
        (it.ico ? UI.icon(it.ico) : it.mb ? STAR : it.lk ? LOCK : esc(it.dot)) + '</span><span><span class="bs-search__t">' + esc(it.t) + '</span><span class="bs-search__k">' + esc(it.k) + '</span></span></a></li>';
    }).join('') : '<li class="bs-search__empty">Nothing matches. Try a beat like “midpoint” or a term like “Ghost Narrative”.</li>';
  }
  function openSearch() { lastFocus = document.activeElement; pal.classList.add('is-on'); pIn.value = ''; sel = 0; render(); pIn.focus(); }
  function closeSearch() { if (!pal.classList.contains('is-on')) return; pal.classList.remove('is-on'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  pIn.addEventListener('input', function () { sel = 0; render(); });
  pIn.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (shown[sel]) { closeSearch(); go(shown[sel].h, true); } }
  });
  pList.addEventListener('mousemove', function (e) {
    var a = e.target.closest('a[data-i]'); if (!a) return; var i = +a.getAttribute('data-i');
    if (i !== sel) { sel = i; [].forEach.call(pList.querySelectorAll('a'), function (x, j) { x.classList.toggle('is-sel', j === sel); }); }
  });
  pal.addEventListener('click', function (e) { if (e.target === pal) closeSearch(); });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-search]')) { e.preventDefault(); openSearch(); } });
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (document.activeElement && document.activeElement.isContentEditable);
    if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
    else if (e.key === 'Escape') closeSearch();
  });

  /* after the sign-up form: thank-you state with a direct download */
  if (/[?&]sent=1/.test(location.search)) {
    document.documentElement.classList.add('bs-sent');
    var fc = $('.bs-form__copy');
    if (fc) {
      fc.innerHTML = '<p class="smx-eyebrow">Sent</p><h2>It’s on its way to your inbox</h2>' +
        '<p>Check your email for the Story Clock primer and the four acts guide. Want them right now? Download the PDF here.</p>' +
        '<div class="bs-form__ok"><a class="bs-btn bs-btn--gold" href="' + PDF + '" target="_blank" rel="noopener">Download the PDF</a>' +
        '<a class="bs-btn bs-btn--ghost" href="/novel-lab">See the Novel Lab</a></div>';
      setTimeout(function () { go('#get-the-guide'); }, 300);
    }
  }

  /* arriving with a hash (old #b- and #get-the-beat-sheet links still land) */
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { go(location.hash, true); }, 400);
})(SMX, SMXUI);
