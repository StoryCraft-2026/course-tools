/* Storymetrics™ Master Reference. Requires SMX + SMXUI. Mounts into #smx-ref. */
(function (SM, UI) {
  var root = document.getElementById('smx-ref');
  if (!root || root.__smx) return; root.__smx = 1;
  var esc = SM.esc, md = SM.md;

  function beatRow(b) {
    var p = SM.postureById(b.posture);
    return '<li class="rf-beat' + (b.type === 'MB' ? ' rf-beat--mb' : '') + '" id="b-' + b.id + '" style="--pc:' + p.color + '"><div class="rf-beat__pos">' + esc(b.pos) + '</div><div class="rf-beat__main">' +
      '<div class="rf-beat__head"><h4>' + esc(b.name) + '</h4>' + UI.badge(b.type) + (b.type === 'MB' ? '<span class="rf-beat__gov">' + esc(b.fnLabel) + '</span>' : '') + '</div>' +
      '<p data-gloss>' + md(b.fn) + '</p><p class="rf-beat__prompt" data-gloss><span class="rf-q">' + UI.GLYPH.quill + '</span><em>' + md(b.prompt) + '</em></p></div></li>';
  }
  function threadCell(k, name, text) {
    return '<div class="rf-th rf-th--' + k + '"><span class="rf-th__k" data-gloss>' + name + '</span><p data-gloss>' + md(text) + '</p></div>';
  }
  function plate(p) {
    var bs = SM.beats.filter(function (b) { return b.posture === p.id; });
    var h = '<article class="rf-plate" id="p-' + p.id + '" style="--pc:' + p.color + '" data-posture="' + p.id + '">';
    h += '<aside class="rf-plate__side"><div class="rf-plate__sticky"><span class="rf-medal">' + UI.icon(p.id) + '</span>' +
      '<span class="smx-eyebrow">' + esc(p.label) + '</span><h3>' + esc(p.name) + (p.aka ? ' <span class="rf-aka">(' + esc(p.aka) + ')</span>' : '') + '</h3>' +
      '<span class="rf-range">' + esc(p.range) + '</span><span class="rf-meter" aria-hidden="true"><i style="left:' + (p.from - 1) + '%;width:' + (p.to - p.from + 1) + '%"></i></span>' +
      '<a class="rf-plate__ws" href="' + SM.urls.worksheet + '#p-' + p.id + '">Write these beats →</a></div></aside>';
    h += '<div class="rf-plate__main"><p class="rf-lead" data-gloss data-gloss-skip="' + SM.slug(p.name) + '">' + md(p.lead) + '</p>';
    h += '<div class="rf-body" data-gloss data-gloss-skip="' + SM.slug(p.name) + '">' + p.body.map(function (t) { return '<p>' + md(t) + '</p>'; }).join('') + '</div>';
    h += '<div class="rf-threads">' + threadCell('outer', 'Outer Journey', p.outer) + threadCell('inner', 'Inner Journey', p.inner) + threadCell('shadow', 'Shadow Arc', p.shadow) + threadCell('agency', 'Agency', p.agency) + '</div>';
    (p.extra || []).forEach(function (x) { h += '<div class="rf-extra"><span class="smx-eyebrow">' + esc(x.label) + '</span><p data-gloss>' + md(x.text) + '</p></div>'; });
    p.turns.forEach(function (t) {
      var mb = /MB\)/.test(t.beat);
      h += '<div class="rf-turn' + (mb ? ' rf-turn--mb' : '') + '"><span class="rf-turn__l">' + esc(t.label) + '</span><b>' + esc(t.beat) + '</b><p data-gloss>' + md(t.text) + '</p></div>';
    });
    if (bs.length) h += '<div class="rf-beats"><span class="smx-eyebrow">Key beats in this ' + (p.num ? 'sector' : 'posture') + '</span><ol>' + bs.map(beatRow).join('') + '</ol></div>';
    h += '<div class="rf-qs"><div class="rf-qs__col"><span class="rf-qs__k">⇥ Author-facing question' + (p.authorQs.length > 1 ? 's' : '') + '</span>' +
      p.authorQs.map(function (q) { return '<p data-gloss>' + md(q) + '</p>'; }).join('') + '</div>';
    p.beatQs.forEach(function (q) {
      h += '<div class="rf-qs__col"><span class="rf-qs__k">⇥ Beat-specific question — ' + esc(q.beat) + '</span>' + q.qs.map(function (x) { return '<p data-gloss>' + md(x) + '</p>'; }).join('') +
        (q.aka ? '<p class="rf-qs__aka" data-gloss><span>AKA</span> ' + md(q.aka) + '</p>' : '') + '</div>';
    });
    h += '</div>';
    if (p.note) h += '<aside class="rf-note"><span class="smx-eyebrow">Nota bene</span><p data-gloss><em>' + md(p.note) + '</em></p></aside>';
    h += '</div></article>';
    return h;
  }

  function render() {
    var h = '';
    /* hero */
    h += '<header class="rf-hero"><div class="rf-wrap"><p class="smx-eyebrow rf-hero__eb">Storymetrics<sup>™</sup> · Master Reference</p>' +
      '<h1>The Universal Key Beats<br><span>&amp; the Story Clock<sup>™</sup> Archetypes</span></h1>' +
      '<p class="rf-hero__lede" data-gloss>The <strong>Story Clock</strong> maps the progressive evolution of a protagonist through four Acts and thirteen archetypal postures, beginning with the Sleeper in the Status Quo and culminating with the Storyteller in Sector XII.</p>' +
      '<div class="rf-hero__cta"><a class="rf-btn rf-btn--gold" href="' + SM.urls.worksheet + '">Open your beat sheet worksheet</a><button type="button" class="rf-btn rf-btn--ghost" data-act="search">Find a term or beat <kbd>/</kbd></button></div></div>' +
      '<ol class="rf-proc" aria-label="The thirteen archetypal postures">' + SM.postures.map(function (p, i) {
        return '<li style="--pc:' + p.color + ';--i:' + i + '"><a href="#p-' + p.id + '"><span class="rf-proc__m">' + UI.icon(p.id) + '</span><span class="rf-proc__n">' + (p.num ? p.num + '. ' : '') + esc(p.short) + '</span></a></li>';
      }).join('') + '</ol></header>';

    /* sticky nav */
    h += '<nav class="rf-nav" aria-label="Reference navigation"><div class="rf-nav__in"><div class="rf-nav__acts">' +
      '<a href="#rf-start">Start</a><a href="#rf-trifecta">Trifecta</a>' + SM.acts.map(function (a) { return '<a href="#act-' + a.n + '" data-act-link="' + a.n + '">Act ' + a.roman + '</a>'; }).join('') +
      '<a href="#rf-structure">Structure</a><a href="#rf-glossary">Glossary</a></div>' +
      '<div class="rf-nav__bar">' + SM.postures.map(function (p) { return '<a href="#p-' + p.id + '" data-posture="' + p.id + '" style="flex:' + (p.to - p.from + 1) + ';--pc:' + p.color + '" title="' + esc(p.name + ' · ' + p.range) + '"><span>' + esc(p.short) + '</span></a>'; }).join('') + '</div>' +
      '<button type="button" class="rf-nav__search" data-act="search" aria-label="Search the reference"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg></button></div></nav>';

    /* start here */
    h += '<section class="rf-wrap rf-sec" id="rf-start"><div class="rf-two"><div><span class="smx-eyebrow">Start here</span><h2>How to use this reference</h2>' +
      '<p class="rf-sub" data-gloss>A practical Four-Act story structure for fiction writers. Map the key turning points of your story from the Opening to the Aftermath, then use the prompts to outline, free-write toward a milestone, or diagnose a draft.</p></div>' +
      '<ul class="rf-how" data-gloss>' + SM.howTo.map(function (t, i) { return '<li><span class="rf-how__n">' + (i + 1) + '</span><p>' + md(t) + '</p></li>'; }).join('') + '</ul></div>' +
      '<h3 class="rf-h3">Key Beat Designations</h3><div class="rf-des">' + SM.designations.map(function (d) {
        return '<div class="rf-des__c rf-des__c--' + d.code + '">' + UI.badge(d.code) + '<p data-gloss data-gloss-skip="' + SM.slug(d.code === 'PV' ? 'Pivot Beat' : d.name) + '">' + md(d.def) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="rf-spinecard"><div class="rf-spinecard__h"><span class="smx-eyebrow">All twenty key beats at a glance</span><span class="rf-spinecard__n">Hover a marker for its name · click to jump</span></div>' + UI.spine() + '</div></section>';

    /* trifecta */
    var T = SM.trifecta;
    h += '<section class="rf-sec rf-tri" id="rf-trifecta"><div class="rf-wrap"><span class="smx-eyebrow">The three threads</span><h2>The Braided Trifecta</h2><p class="rf-sub" data-gloss data-gloss-skip="braided-trifecta">' + md(T.intro).replace(':', '.') + '</p></div>' +
      '<div class="rf-tri__braid" id="rf-braid">' + UI.braid(1200, 90) + '</div><div class="rf-wrap"><div class="rf-tri__cols">' + T.threads.map(function (t) {
        return '<div class="rf-tri__c" style="--tc:' + t.color + '"><h3>' + esc(t.name) + '</h3><p class="rf-tri__def" data-gloss data-gloss-skip="' + SM.slug(t.name) + '">' + md(t.def) + '</p><dl>' + t.parts.map(function (x) {
          return '<div id="g-' + SM.slug(x[0]) + '-t"><dt>' + esc(x[0]) + '</dt><dd data-gloss data-gloss-skip="' + SM.slug(x[0]) + '">' + md(x[1]) + '</dd></div>';
        }).join('') + '</dl><p class="rf-tri__close" data-gloss><em>' + md(t.close) + '</em></p></div>';
      }).join('') + '</div><div class="rf-agency"><span class="rf-agency__ico">' + UI.icon('wayfinder') + '</span><div><p data-gloss data-gloss-skip="agency-arc">' + md(T.agency) + '</p>' + T.after.map(function (x) { return '<p data-gloss>' + md(x) + '</p>'; }).join('') + '</div></div></div></section>';

    /* acts */
    SM.acts.forEach(function (a) {
      var kb = SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n; });
      h += '<section class="rf-act" id="act-' + a.n + '"><div class="rf-act__head"><div class="rf-wrap"><div class="rf-act__grid"><div><span class="rf-act__num">Act ' + a.roman + '</span><h2>' + a.name.toUpperCase().charAt(0) + a.name.slice(1) + ' <span>' + esc(a.rangeRef) + '</span></h2>' +
        '<p class="rf-act__mv"><span>Macro-movement</span> <em>' + md(a.movement) + '</em></p>' + a.overview.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div>' +
        '<div class="rf-act__kb"><span class="smx-eyebrow">Key Beats</span><ul>' + kb.map(function (b) {
          return '<li class="' + (b.type === 'MB' ? 'is-mb' : '') + '"><a href="#b-' + b.id + '"><span>' + esc(b.pos) + '</span>' + esc(b.name) + (b.type && b.type !== 'PV' ? ' <i>' + b.type + '</i>' : b.type === 'PV' ? ' <i>Pivot</i>' : '') + '</a></li>';
        }).join('') + '</ul><span class="rf-act__trail">' + SM.postures.filter(function (p) { return p.act === a.n; }).map(function (p) { return '<a href="#p-' + p.id + '" style="--pc:' + p.color + '">' + esc(p.short) + '</a>'; }).join('<b>→</b>') + '</span></div></div></div></div>' +
        '<div class="rf-wrap">' + SM.postures.filter(function (p) { return p.act === a.n; }).map(plate).join('') + '</div></section>';
    });

    /* structure */
    var C = SM.considerations;
    h += '<section class="rf-sec rf-struct" id="rf-structure"><div class="rf-wrap"><span class="smx-eyebrow">Structural &amp; Transformational Considerations</span><h2>How the pieces relate</h2>' +
      '<div class="rf-two rf-two--top"><div><h3 class="rf-h3">Archetypal Progression and Dramatic Cadence</h3>' + C.progression.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div>' +
      '<div><h3 class="rf-h3">Archetypal Flexibility</h3>' + C.flexibility.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div></div>' +
      '<h3 class="rf-h3" id="rf-majors">The Relationship Between the Major Beats</h3><p data-gloss>' + md(C.majorIntro) + '</p><ol class="rf-majors">' +
      SM.beats.filter(function (b) { return b.type === 'MB'; }).map(function (b) { return '<li><a href="#b-' + b.id + '"><span class="rf-majors__p">' + esc(b.pos) + '</span><b>' + esc(b.name) + '</b><span class="rf-majors__f">' + esc(b.fnLabel) + '</span></a></li>'; }).join('') + '</ol>' +
      C.majorAfter.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') +
      '<h3 class="rf-h3">Armored Identity and Essence</h3><div class="rf-two rf-two--top"><div>' + C.armor.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div><ol class="rf-ladder">' +
      C.armorSteps.map(function (s) { var b = SM.beatById(s[0]), p = SM.postureById(b.posture); return '<li style="--pc:' + p.color + '"><span class="rf-ladder__ico">' + UI.icon(p.id) + '</span><div><span class="rf-ladder__p">' + esc(b.pos) + ' · ' + esc(p.short) + '</span><p data-gloss>' + md(s[1]) + '</p></div></li>'; }).join('') + '</ol></div>' +
      '<figure class="rf-coda"><span class="rf-coda__ico" style="color:' + SM.postureById('sleeper').color + '">' + UI.icon('sleeper') + '</span><blockquote><p><em>' + esc(C.coda[0]) + '</em></p><p><em>' + esc(C.coda[1]) + '</em></p></blockquote><span class="rf-coda__ico" style="color:' + SM.postureById('storyteller').color + '">' + UI.icon('storyteller') + '</span></figure></div></section>';

    /* glossary */
    var groups = [['Framework', 'The framework'], ['Outer Journey', 'Outer Journey'], ['Inner Journey', 'Inner Journey'], ['Shadow Arc', 'Shadow Arc'], ['Beat designation', 'Beat designations'], ['Diagnostic', 'Diagnostics'], ['Beat', 'Key beats'], ['Posture', 'Archetypal postures']];
    h += '<section class="rf-sec rf-gloss" id="rf-glossary"><div class="rf-wrap"><div class="rf-gloss__head"><div><span class="smx-eyebrow">Glossary</span><h2>Every term, defined</h2></div><label class="rf-gloss__f"><span class="smx-eyebrow">Filter</span><input type="search" id="rf-gfilter" placeholder="Type a term…" autocomplete="off"></label></div><div class="rf-gloss__grid">';
    groups.forEach(function (g) {
      var items = SM.glossary.filter(function (x) { return g[0] === 'Beat' ? /^Beat ·/.test(x.k) : g[0] === 'Posture' ? !!x.posture : x.k === g[0]; });
      h += '<div class="rf-gloss__g" data-group><h3>' + g[1] + '</h3><dl>' + items.map(function (x) {
        var pc = x.posture ? SM.postureById(x.posture) : null;
        return '<div class="rf-gloss__i" id="g-' + x.key + '" data-text="' + esc((x.t + ' ' + x.d).toLowerCase()) + '"' + (pc ? ' style="--pc:' + pc.color + '"' : '') + '><dt>' + (pc ? '<a href="#p-' + pc.id + '">' + esc(x.t) + '</a>' : esc(x.t)) + (/^Beat ·/.test(x.k) ? ' <small>' + esc(x.k.replace('Beat · ', '')) + '</small>' : '') + '</dt><dd>' + esc(x.d) + '</dd></div>';
      }).join('') + '</dl></div>';
    });
    h += '</div><p class="rf-gloss__none" hidden>No terms match that filter.</p></div></section>';

    /* footer */
    h += '<footer class="rf-foot"><div class="rf-wrap"><div class="rf-foot__card"><div><h2>Put it to work</h2><p data-gloss>Storymetrics goes further than any beat sheet, helping writers explore the relationships between beats, diagnose narrative movement, and develop the architecture beneath the plot.</p></div>' +
      '<div class="rf-foot__cta"><a class="rf-btn rf-btn--gold" href="' + SM.urls.worksheet + '">Open the worksheet</a><a class="rf-btn rf-btn--ghost" href="/story-strategy-session">Book a story strategy session</a><button type="button" class="rf-btn rf-btn--ghost" data-act="print">Print this reference</button></div></div>' +
      '<p class="rf-fine">Storymetrics™ and Story Clock™ created by Luca Ceccarelli · © StoryCraft Academy, Inc.</p></div></footer>';

    h += '<div class="rf-search" id="rf-search" hidden role="dialog" aria-modal="true" aria-label="Search the reference"><div class="rf-search__in"><div class="rf-search__bar"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg><input id="rf-sq" type="search" placeholder="Search postures, beats and terms…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="rf-sr"><kbd>Esc</kbd></div><ul id="rf-sr" role="listbox"></ul></div></div>';
    root.innerHTML = h;
    UI.linkify(root);
    UI.initTips(root, { refHref: '' });
  }

  /* ---------- search ---------- */
  var index = [];
  function buildIndex() {
    SM.postures.forEach(function (p) { index.push({ t: p.name, s: p.label + ' · ' + p.range, h: '#p-' + p.id, c: p.color, i: p.id, ic: p.id, x: (p.name + ' ' + p.short + ' ' + (p.aka || '') + ' ' + p.lead).toLowerCase() }); });
    SM.beats.forEach(function (b) { var p = SM.postureById(b.posture); index.push({ t: b.name, s: b.pos + (b.type ? ' · ' + SM.typeNames[b.type] : '') + ' · ' + p.short, h: '#b-' + b.id, c: p.color, ic: p.id, x: (b.name + ' ' + b.fn + ' ' + b.prompt).toLowerCase(), mb: b.type === 'MB' }); });
    SM.acts.forEach(function (a) { index.push({ t: 'Act ' + a.roman + ' — ' + a.name, s: a.rangeRef, h: '#act-' + a.n, c: '#17231e', x: ('act ' + a.roman + ' ' + a.name + ' ' + a.movement).toLowerCase() }); });
    SM.glossary.forEach(function (g) { if (g.posture || /^Beat ·/.test(g.k)) return; index.push({ t: g.t, s: g.k, h: '#g-' + g.key, c: '#b89256', x: (g.t + ' ' + (g.a || []).join(' ') + ' ' + g.d).toLowerCase() }); });
  }
  var sel = 0, results = [];
  function runSearch(q) {
    q = q.trim().toLowerCase();
    results = !q ? index.filter(function (r) { return r.i; }) : index.map(function (r) {
      var tl = r.t.toLowerCase(), sc = tl.indexOf(q) === 0 ? 3 : tl.indexOf(q) > -1 ? 2 : q.split(/\s+/).every(function (w) { return r.x.indexOf(w) > -1; }) ? 1 : 0;
      return { r: r, sc: sc };
    }).filter(function (o) { return o.sc; }).sort(function (a, b) { return b.sc - a.sc; }).map(function (o) { return o.r; }).slice(0, 12);
    sel = 0; paint();
  }
  function paint() {
    var ul = root.querySelector('#rf-sr');
    ul.innerHTML = results.length ? results.map(function (r, i) {
      return '<li role="option" id="rf-o' + i + '" aria-selected="' + (i === sel) + '" data-h="' + r.h + '"><i style="background:' + r.c + '"' + (r.mb ? ' class="mb"' : '') + '>' + (r.ic && !r.mb ? UI.icon(r.ic) : '') + '</i><span><b>' + esc(r.t) + '</b><small>' + esc(r.s) + '</small></span></li>';
    }).join('') : '<li class="rf-sr__none">Nothing found. Try “armor”, “midpoint” or “villain”.</li>';
    root.querySelector('#rf-sq').setAttribute('aria-activedescendant', results.length ? 'rf-o' + sel : '');
  }
  function openSearch() { var s = root.querySelector('#rf-search'); s.hidden = false; var i = root.querySelector('#rf-sq'); i.value = ''; runSearch(''); setTimeout(function () { i.focus(); }, 20); }
  function closeSearch() { root.querySelector('#rf-search').hidden = true; }
  function go(h) {
    closeSearch(); var el = root.querySelector(h); if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 90;
    window.scrollTo({ top: y, behavior: 'smooth' });
    el.classList.add('is-flash'); setTimeout(function () { el.classList.remove('is-flash'); }, 1800);
    if (history.replaceState) history.replaceState(null, '', h);
  }

  /* ---------- events ---------- */
  function bind() {
    root.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (a) { var act = a.getAttribute('data-act'); if (act === 'search') openSearch(); if (act === 'print') window.print(); return; }
      var o = e.target.closest('#rf-sr li[data-h]'); if (o) { go(o.getAttribute('data-h')); return; }
      if (e.target.id === 'rf-search') { closeSearch(); return; }
      var l = e.target.closest('a[href^="#"]');
      if (l && l.getAttribute('href').length > 1 && root.querySelector(l.getAttribute('href'))) { e.preventDefault(); go(l.getAttribute('href')); }
    });
    root.querySelector('#rf-sq').addEventListener('input', function (e) { runSearch(e.target.value); });
    root.querySelector('#rf-sq').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(results.length - 1, sel + 1); paint(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
      if (e.key === 'Enter' && results[sel]) { e.preventDefault(); go(results[sel].h); }
    });
    document.addEventListener('keydown', function (e) {
      var s = root.querySelector('#rf-search');
      if (e.key === 'Escape' && !s.hidden) { closeSearch(); return; }
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && !/INPUT|TEXTAREA|SELECT/.test(tag) && !document.activeElement.isContentEditable) { e.preventDefault(); openSearch(); }
    });
    root.querySelector('#rf-gfilter').addEventListener('input', function (e) {
      var q = e.target.value.trim().toLowerCase(), any = false;
      [].forEach.call(root.querySelectorAll('.rf-gloss__i'), function (i) { var m = !q || i.getAttribute('data-text').indexOf(q) > -1; i.hidden = !m; if (m) any = true; });
      [].forEach.call(root.querySelectorAll('[data-group]'), function (g) { g.hidden = !g.querySelector('.rf-gloss__i:not([hidden])'); });
      root.querySelector('.rf-gloss__none').hidden = any;
    });
    /* scroll spy + reveal */
    var plates = [].slice.call(root.querySelectorAll('.rf-plate')), navBands = root.querySelectorAll('.rf-nav__bar a,.smx-spine__band'), actLinks = root.querySelectorAll('[data-act-link]'), nav = root.querySelector('.rf-nav');
    function spy() {
      var y = window.innerHeight * .3, cur = null;
      plates.forEach(function (p) { var r = p.getBoundingClientRect(); if (r.top < y && r.bottom > y) cur = p.getAttribute('data-posture'); });
      [].forEach.call(navBands, function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === cur); });
      var act = cur ? SM.postureById(cur).act : 0;
      [].forEach.call(actLinks, function (l) { l.classList.toggle('is-active', +l.getAttribute('data-act-link') === act); });
      nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= 1);
    }
    window.addEventListener('scroll', function () { if (!spy.t) spy.t = requestAnimationFrame(function () { spy.t = 0; spy(); }); }, { passive: true }); spy();
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }); }, { threshold: .15 });
      [].forEach.call(root.querySelectorAll('.rf-plate,#rf-braid,.rf-hero,.rf-ladder'), function (el) { io.observe(el); });
    } else [].forEach.call(root.querySelectorAll('.rf-plate,#rf-braid,.rf-hero,.rf-ladder'), function (el) { el.classList.add('is-in'); });
    if (location.hash && root.querySelector(location.hash)) setTimeout(function () { go(location.hash); }, 300);
  }

  render(); buildIndex(); bind();
})(SMX, SMXUI);
