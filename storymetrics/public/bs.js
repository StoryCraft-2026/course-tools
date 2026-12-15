/* Public Storymetrics primer: icons, hover definitions, fixed nav, locked-beat panels and the
   thank-you state after the form. The page text is already in the HTML; this only adds behaviour.
   Requires SMX + SMXUI. */
(function (SM, UI) {
  var roots = [].slice.call(document.querySelectorAll('.smx.bs'));
  if (!roots.length || window.__smxbs) return; window.__smxbs = 1;
  var PDF = 'https://storycraft-2026.github.io/course-tools/storymetrics/storymetrics-beat-sheet.pdf';
  function $(sel) { return document.querySelector('.bs ' + sel) || document.querySelector(sel); }
  function $$(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* icons (drawn here to keep the page HTML small) */
  var SVG = {
    star: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>',
    lock: '<svg class="bs-lockico" viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/><circle cx="10" cy="13.1" r="1.1" class="f"/></svg>',
    arr: '<svg class="bs-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"/></svg>'
  };
  $$('.bs [data-svg]').forEach(function (el) { el.outerHTML = SVG[el.getAttribute('data-svg')] || ''; });
  $$('.bs [data-ico]').forEach(function (el) { el.outerHTML = UI.icon(el.getAttribute('data-ico')); });

  /* hover definitions */
  roots.forEach(function (r) { UI.linkify(r); });
  UI.initTips(document.body, { refHref: '' });

  /* hero entrance */
  var hero = $('.bs-hero');
  if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('is-in'); }, 60); });

  /* reveal on scroll */
  var rv = $$('.bs .bs-sector, .bs .bs-flow__acts li, .bs .bs-form__art');
  if ('IntersectionObserver' in window && !reduce) {
    rv.forEach(function (el) { el.classList.add('bs-rv'); el.style.transitionDelay = ((el.style.getPropertyValue('--i') || 0) % 4) * 80 + 'ms'; });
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
    if (!a || !a.closest('.bs')) return;
    var h = a.getAttribute('href');
    if (h.length > 1 && document.getElementById(h.slice(1))) { e.preventDefault(); go(h, true); }
  });

  /* fixed nav + scroll spy */
  var nav = $('.bs-nav'), acts = $$('.bs .bs-act'), bands = $$('.bs .bs-nav__bar i'), links = $$('.bs .bs-nav__links a[data-act]');
  var secEls = $$('.bs .bs-sector');
  function spy() {
    var hb = hero ? hero.getBoundingClientRect().bottom : 0;
    if (nav) nav.classList.toggle('is-on', hb < 0);
    var y = window.innerHeight * .3, act = null, pos = null;
    acts.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) act = s.getAttribute('data-act'); });
    secEls.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) pos = s.getAttribute('data-posture'); });
    links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-act') === act); });
    bands.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === pos); });
  }
  var spyT = 0;
  window.addEventListener('scroll', function () { if (!spyT) spyT = requestAnimationFrame(function () { spyT = 0; spy(); }); }, { passive: true });
  spy();

  /* after the sign-up form: thank-you state with a direct download */
  if (/[?&]sent=1/.test(location.search)) {
    document.documentElement.classList.add('bs-sent');
    var fc = $('.bs-form__copy');
    if (fc) {
      fc.innerHTML = '<p class="smx-eyebrow">Sent</p><h2>Check your inbox</h2>' +
        '<p>The Storymetrics primer is on its way. You can also download it now.</p>' +
        '<div class="bs-form__ok"><a class="bs-btn bs-btn--gold" href="' + PDF + '" target="_blank" rel="noopener">Download the PDF</a>' +
        '<a class="bs-btn bs-btn--ghost" href="/novel-lab">See the Novel Lab</a></div>';
      setTimeout(function () { go('#get-the-guide'); }, 300);
    }
  }

  /* arriving with a hash (old #b- and #get-the-beat-sheet links still land) */
  if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { go(location.hash, true); }, 400);
})(SMX, SMXUI);
