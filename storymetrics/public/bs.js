/* Public Storymetrics Beat Sheet: hover definitions, search, fixed nav, glossary filter.
   The page text is already in the HTML; this only adds behaviour. Requires SMX + SMXUI. */
(function (SM, UI) {
  var roots = [].slice.call(document.querySelectorAll('.smx.bs'));
  if (!roots.length || window.__smxbs) return; window.__smxbs = 1;
  var esc = SM.esc;
  function $(sel) { return document.querySelector('.bs ' + sel) || document.querySelector(sel); }
  function $$(sel) { return [].slice.call(document.querySelectorAll(sel)); }

  /* icons and spine (drawn here to keep the page HTML small) */
  $$('.bs [data-ico]').forEach(function (el) { el.outerHTML = UI.icon(el.getAttribute('data-ico')); });
  $$('.bs [data-spine]').forEach(function (el) { el.innerHTML = UI.spine(); });

  /* hover definitions */
  roots.forEach(function (r) { UI.linkify(r); });
  UI.initTips(document.body, { refHref: '' });

  /* hero entrance */
  var hero = $('.bs-hero');
  if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('is-in'); }, 60); });

  /* reveal on scroll */
  var rv = $$('.bs .bs-steps li, .bs .bs-pos__card, .bs .bs-deep__list li, .bs .bs-cmp, .bs .bs-sheet');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rv.forEach(function (el) { el.classList.add('bs-rv'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* smooth jumps that clear the fixed nav */
  function go(hash, flash) {
    var el = document.getElementById(hash.replace(/^#/, ''));
    if (!el) return false;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 86;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    if (history.replaceState) history.replaceState(null, '', '#' + el.id);
    var target = el.classList.contains('bs-beat') ? el : (el.closest && el.closest('.bs-beat'));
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
  var nav = $('.bs-nav'), acts = $$('.bs .bs-act'), bands = $$('.bs .bs-nav__bar i'), links = $$('.bs .bs-nav__links a[data-act]');
  var posEls = $$('.bs .bs-pos');
  function spy() {
    var hb = hero ? hero.getBoundingClientRect().bottom : 0;
    if (nav) nav.classList.toggle('is-on', hb < 0);
    var y = window.innerHeight * .3, act = null, pos = null;
    acts.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) act = s.getAttribute('data-act'); });
    posEls.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) pos = s.getAttribute('data-posture'); });
    links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-act') === act); });
    bands.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === pos); });
  }
  var spyT = 0;
  window.addEventListener('scroll', function () { if (!spyT) spyT = requestAnimationFrame(function () { spyT = 0; spy(); }); }, { passive: true });
  spy();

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
  SM.acts.forEach(function (a) { idx.push({ t: 'Act ' + a.roman + ': ' + a.name, k: a.range + ' · ' + a.movement, h: '#act-' + a.n, dot: a.roman, c: '#17231e' }); });
  SM.postures.forEach(function (p) { idx.push({ t: p.name, k: p.label + ' · ' + p.range + ' · ' + p.summary, h: '#p-' + p.id, ico: p.id, c: p.color }); });
  SM.beats.forEach(function (b) { var p = SM.postureById(b.posture); idx.push({ t: b.name, k: b.pos + (b.type ? ' · ' + SM.typeNames[b.type] : '') + ' · ' + b.fn, h: '#b-' + b.id, dot: b.pos.replace(/[~%]/g, '').split('–')[0], c: p.color, mb: b.type === 'MB' }); });
  SM.glossary.forEach(function (g) {
    if (g.posture || /^Beat ·/.test(g.k)) return;
    idx.push({ t: g.t, k: g.k + ' · ' + g.d, h: '#g-' + SM.slug(g.t), dot: 'Aa', c: '#6b7a70', alt: (g.a || []).join(' ') });
  });
  idx.forEach(function (it) { it.s = (it.t + ' ' + (it.alt || '') + ' ' + it.k).toLowerCase(); });

  var pal = document.createElement('div');
  pal.className = 'bs-search'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-modal', 'true'); pal.setAttribute('aria-label', 'Search the beat sheet');
  pal.innerHTML = '<div class="bs-search__box"><label class="bs-search__bar"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>' +
    '<input type="search" placeholder="Search beats, postures and terms" aria-label="Search beats, postures and terms" autocomplete="off"><kbd>Esc</kbd></label>' +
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
      : idx.filter(function (it) { return it.mb || /^Act /.test(it.t); });
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    pList.innerHTML = shown.length ? shown.map(function (it, i) {
      return '<li><a href="' + it.h + '" role="option" class="' + (i === sel ? 'is-sel' : '') + '" data-i="' + i + '"><span class="bs-search__dot' + (it.mb ? ' is-mb' : '') + '" style="--pc:' + it.c + '">' +
        (it.ico ? UI.icon(it.ico) : esc(it.dot)) + '</span><span><span class="bs-search__t">' + esc(it.t) + '</span><span class="bs-search__k">' + esc(it.k) + '</span></span></a></li>';
    }).join('') : '<li class="bs-search__empty">Nothing matches. Try a beat like “midpoint” or a term like “Ghost Narrative”.</li>';
  }
  var alias = { midpoint: 'point of no return', 'dark night': 'all is lost', 'dark night of the soul': 'all is lost', 'call to action': 'call to adventure', finale: 'climax', 'inciting incident': 'inciting event', 'b story': 'mentorship', 'opening image': 'opening', 'final image': 'last beat', 'denouement': 'aftermath' };
  idx.forEach(function (it) { Object.keys(alias).forEach(function (k) { if (it.t.toLowerCase().indexOf(alias[k]) === 0) it.s += ' ' + k; }); });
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
        '<p>Check your email for the beat sheet. Want it right now? Download it here.</p>' +
        '<div class="bs-form__ok"><a class="bs-btn bs-btn--gold" href="https://storycraft-2026.github.io/course-tools/storymetrics/storymetrics-beat-sheet.pdf" target="_blank" rel="noopener">Download the PDF</a>' +
        '<a class="bs-btn bs-btn--ghost" href="/novel-lab">See the Novel Lab</a></div>';
      setTimeout(function () { go('#get-the-beat-sheet'); }, 300);
    }
  }

  /* arriving with a hash */
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { go(location.hash, true); }, 400);
})(SMX, SMXUI);
