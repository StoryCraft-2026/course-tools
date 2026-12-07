/* Shared: posture illustrations, glossary hover cards, small helpers. Requires SMX. */
var SMXUI = (function (SM) {
  var ICONS = {
    sleeper: '<path d="M27 7a16 16 0 1 0 13 25A13.5 13.5 0 0 1 27 7Z"/><path d="M37.5 8.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z"/><circle cx="33" cy="19" r=".9" class="f"/><circle cx="41" cy="20" r=".7" class="f"/>',
    skeptic: '<path d="M13 43V7h22v36"/><path d="M8 43h32"/><path d="M13 7l9 3v31l-9 2Z"/><circle cx="19" cy="26" r="1" class="f"/><path d="M26 17l6-2M26 25h7M26 33l6 2" class="l"/>',
    orphan: '<circle cx="24" cy="6.5" r="2.2"/><path d="M18 14h12l-2.5-4.5h-7Z"/><rect x="16" y="14" width="16" height="21" rx="2"/><path d="M15 35h18l-2 4.5H17Z"/><path d="M24 31c-3.2-2.6-2.6-6.6 0-10 2.6 3.4 3.2 7.4 0 10Z" class="fl"/><path d="M20 18v13M28 18v13" class="l"/>',
    wanderer: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="12.5" class="l"/><path d="M24 11.5 28.5 24 24 36.5 19.5 24Z"/><path d="M24 11.5 28.5 24h-9Z" class="f"/><path d="M24 4v3.5M24 40.5V44M4 24h3.5M40.5 24H44"/>',
    initiate: '<circle cx="14" cy="24" r="8"/><circle cx="14" cy="24" r="3"/><path d="M22 24h21M37 24v6M42 24v5M32 24v3.5"/>',
    seeker: '<path d="M7 27 33 15l2.6 5.6-26 12Z"/><path d="M33 15l6.5-3 2.6 5.6-6.5 3"/><path d="M22 26.5 15.5 43M22 26.5 28.5 43M22 26.5V43"/><path d="M41 4.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
    warrior: '<path d="M24 4 27 9v21h-6V9Z"/><path d="M24 9.5v18" class="l"/><path d="M15 30h18"/><path d="M22 30h4v8.5h-4Z"/><circle cx="24" cy="41.5" r="2.4"/>',
    shadowdancer: '<path d="M5 18c6-3.5 13-3.5 19 .8 6-4.3 13-4.3 19-.8 0 9.5-5 15.5-10.5 15.5-4 0-6.3-2.8-8.5-6-2.2 3.2-4.5 6-8.5 6C10 33.5 5 27.5 5 18Z"/><path d="M11 22.5c2.2-1.8 5.4-1.8 7.6 0-2.2 2.6-5.4 2.6-7.6 0ZM29.4 22.5c2.2-1.8 5.4-1.8 7.6 0-2.2 2.6-5.4 2.6-7.6 0Z"/><path d="M39 31l5 13" class="l"/>',
    sophomore: '<path d="M9 35.5Q8 27 3.5 24.5Q12 21 17.5 27Q19 15 24 8.5Q29 15 30.5 27Q36 21 44.5 24.5Q40 27 39 35.5Z"/><path d="M9 35.5h30v5.5H9Z"/><circle cx="3.6" cy="27" r="2.3"/><circle cx="24" cy="6" r="2.3"/><circle cx="44.4" cy="27" r="2.3"/><path d="M16 38.2h.01M24 38.2h.01M32 38.2h.01" class="dot"/>',
    seer: '<path d="M4 26c5-8 12-12 20-12s15 4 20 12c-5 8-12 12-20 12S9 34 4 26Z"/><circle cx="24" cy="26" r="6.5"/><circle cx="24" cy="26" r="2.4" class="f"/><path d="M24 4v5M12 8l2.6 4.2M36 8l-2.6 4.2" class="l"/>',
    ascendant: '<path d="M16.5 24a7.5 7.5 0 0 1 15 0"/><path d="M24 9.5V13M14 14l2.3 2.3M34 14l-2.3 2.3M10 22h3M35 22h3" class="l"/><path d="M3 42 17 25l7 8.5 7.5-10L45 42Z"/><path d="M28.2 28l3.3-4.5 3.4 4.6" class="l"/>',
    wayfinder: '<path d="M24 3.5 27.6 20.4 44.5 24 27.6 27.6 24 44.5 20.4 27.6 3.5 24 20.4 20.4Z"/><path d="M13 13l5 5M35 13l-5 5M13 35l5-5M35 35l-5-5" class="l"/><circle cx="24" cy="24" r="2.2" class="f"/>',
    storyteller: '<path d="M24 18c-6-4-13-4-19-2v24c6-2 13-2 19 2 6-4 13-4 19-2V16c-6-2-13-2-19 2Z"/><path d="M24 18v24"/><path d="M44 3.5c-8 2-13.5 9-15.5 18l2.2 1c3.3-7 8.4-12.5 13.3-19Z"/><path d="M28.5 21.5 26.8 26" class="l"/>'
  };
  function icon(id, cls) {
    return '<svg class="smx-ico ' + (cls || '') + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + (ICONS[id] || '') + '</svg>';
  }
  var GLYPH = {
    star: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>',
    quill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 2.5C14 4 9.5 9.5 7.5 17l1.8.8C11.8 12 15.8 7 21 2.5Z" fill="currentColor"/><path d="M7.5 17 5.8 21.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>'
  };

  /* ---------- Glossary engine ---------- */
  var entries = [], byKey = {};
  SM.glossary.forEach(function (g) {
    var key = SM.slug(g.t);
    byKey[key] = g; g.key = key;
    [g.t].concat(g.a || []).forEach(function (form) { entries.push({ form: form, key: key, strict: g.strict }); });
  });
  entries.sort(function (a, b) { return b.form.length - a.form.length; });
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var rx = new RegExp('(^|[^A-Za-z\\-])(' + entries.map(function (e) { return reEsc(e.form); }).join('|') + ')(?![A-Za-z\\-])', 'g');
  var formMap = {}; entries.forEach(function (e) { formMap[e.form] = e; });
  /* Strict terms (Plan, Conflict...) are common words: only link them where capitalized mid-sentence. */
  function linkify(root, opts) {
    opts = opts || {};
    var scopes = root.querySelectorAll('[data-gloss]');
    if (root.hasAttribute && root.hasAttribute('data-gloss')) scopes = [root].concat([].slice.call(scopes));
    [].forEach.call(scopes, function (scope) {
      var seen = {}; var skip = (scope.getAttribute('data-gloss-skip') || '').split(',');
      skip.forEach(function (k) { if (k) seen[k] = 1; });
      var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          var p = n.parentNode;
          while (p && p !== scope) {
            if (p.nodeType === 1 && (p.classList.contains('smx-term') || /^(TEXTAREA|INPUT|BUTTON|SELECT|SCRIPT|STYLE|H1|H2|A)$/.test(p.tagName) || p.hasAttribute('data-nogloss') || (p !== scope && p.hasAttribute('data-gloss')))) return NodeFilter.FILTER_REJECT;
            p = p.parentNode;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.nodeValue; if (!text || text.length < 2) return;
        rx.lastIndex = 0; var m, last = 0, frag = null;
        while ((m = rx.exec(text))) {
          var form = m[2], e = formMap[form]; if (!e) continue;
          var start = m.index + m[1].length;
          if (seen[e.key]) continue;
          if (e.strict && (start === 0 || /[.!?]\s*$/.test(text.slice(0, start)))) continue;
          seen[e.key] = 1;
          frag = frag || document.createDocumentFragment();
          frag.appendChild(document.createTextNode(text.slice(last, start)));
          var span = document.createElement('span');
          span.className = 'smx-term'; span.tabIndex = 0; span.setAttribute('role', 'button');
          span.setAttribute('data-term', e.key); span.textContent = form;
          var g = byKey[e.key]; if (g.posture) span.style.setProperty('--tc', SM.postureById(g.posture).color);
          frag.appendChild(span); last = start + form.length;
        }
        if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
      });
    });
  }

  var tip, tipFor = null, hideT = null, showT = null, refHref = '';
  function ensureTip(host) {
    if (tip) return tip;
    tip = document.createElement('div');
    tip.className = 'smx-tip'; tip.id = 'smx-tip'; tip.setAttribute('role', 'tooltip');
    host.appendChild(tip);
    tip.addEventListener('mouseenter', function () { clearTimeout(hideT); });
    tip.addEventListener('mouseleave', function () { hideTip(120); });
    return tip;
  }
  function showTip(el) {
    var g = byKey[el.getAttribute('data-term')]; if (!g) return;
    clearTimeout(hideT);
    var pc = g.posture ? SM.postureById(g.posture) : null;
    tip.style.setProperty('--tc', pc ? pc.color : '#b89256');
    tip.innerHTML = (pc ? '<span class="smx-tip__ico">' + icon(pc.id) + '</span>' : '') +
      '<span class="smx-tip__k">' + SM.esc(g.k) + '</span><span class="smx-tip__t">' + SM.esc(g.t) + '</span>' +
      '<span class="smx-tip__d">' + SM.esc(g.d) + '</span>' +
      (refHref ? '<a class="smx-tip__more" href="' + refHref + '#' + (g.posture ? 'p-' + g.posture : 'g-' + g.key) + '">Open in the reference →</a>' : '');
    tip.classList.add('is-on'); tipFor = el; el.setAttribute('aria-describedby', 'smx-tip');
    var r = el.getBoundingClientRect(), tw = Math.min(330, window.innerWidth - 24);
    tip.style.width = tw + 'px';
    var left = Math.max(12, Math.min(window.innerWidth - tw - 12, r.left + r.width / 2 - tw / 2));
    var th = tip.offsetHeight, below = r.bottom + 10 + th < window.innerHeight || r.top < th + 20;
    tip.style.left = left + 'px';
    tip.style.top = (below ? r.bottom + 10 : r.top - th - 10) + 'px';
    tip.classList.toggle('is-above', !below);
    tip.style.setProperty('--ax', Math.max(14, Math.min(tw - 14, r.left + r.width / 2 - left)) + 'px');
  }
  function hideTip(delay) {
    clearTimeout(hideT);
    hideT = setTimeout(function () { if (tip) tip.classList.remove('is-on'); if (tipFor) tipFor.removeAttribute('aria-describedby'); tipFor = null; }, delay || 0);
  }
  function initTips(root, opts) {
    opts = opts || {}; refHref = opts.refHref || '';
    ensureTip(document.body);
    var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
    root.addEventListener('mouseover', function (e) {
      if (touch) return; var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
      clearTimeout(showT); clearTimeout(hideT); showT = setTimeout(function () { showTip(t); }, 90);
    });
    root.addEventListener('mouseout', function (e) {
      if (touch) return; var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
      clearTimeout(showT); hideTip(160);
    });
    root.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
      e.preventDefault(); if (tipFor === t && tip.classList.contains('is-on')) hideTip(); else showTip(t);
    });
    root.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('smx-term')) showTip(e.target); });
    root.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('smx-term')) hideTip(150); });
    root.addEventListener('keydown', function (e) {
      if (e.target.classList && e.target.classList.contains('smx-term') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showTip(e.target); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
    document.addEventListener('click', function (e) { if (tipFor && !e.target.closest('.smx-term') && !e.target.closest('.smx-tip')) hideTip(); });
    window.addEventListener('scroll', function () { if (tipFor && !touch) hideTip(); else if (tipFor) showTip(tipFor); }, { passive: true });
  }

  function badge(type) {
    if (!type) return '';
    return '<span class="smx-badge smx-badge--' + type + '" data-nogloss>' + (type === 'MB' ? GLYPH.star : '') + SM.esc(SM.typeNames[type]) + '</span>';
  }

  /* Linear story spine: posture bands + beat markers */
  function spine(opts) {
    opts = opts || {};
    var h = '<div class="smx-spine" role="img" aria-label="Story spine: four acts, thirteen archetypal postures and twenty key beats from 1% to 100%">';
    h += '<div class="smx-spine__acts">' + SM.acts.map(function (a) {
      return '<span style="left:' + ((a.n - 1) * 25) + '%"><b>Act ' + a.roman + '</b> <em>' + a.name + '</em></span>';
    }).join('') + '</div>';
    h += '<div class="smx-spine__track">';
    SM.postures.forEach(function (p) {
      var from = p.from - 1, w = p.to - from;
      h += '<a class="smx-spine__band" href="#' + (opts.bandHref ? opts.bandHref(p) : 'p-' + p.id) + '" style="left:' + from + '%;width:' + w + '%;--pc:' + p.color + '" data-posture="' + p.id + '" title="' + SM.esc(p.name + ' · ' + p.range) + '"><span>' + SM.esc(p.short) + '</span></a>';
    });
    [25, 50, 75].forEach(function (x) { h += '<i class="smx-spine__act" style="left:' + x + '%"></i>'; });
    h += '</div><div class="smx-spine__beats">';
    SM.beats.forEach(function (b) {
      h += '<a class="smx-spine__beat smx-spine__beat--' + (b.type || 'x') + '" href="#' + (opts.beatHref ? opts.beatHref(b) : 'b-' + b.id) + '" style="left:' + b.pct + '%" data-beat="' + b.id + '" aria-label="' + SM.esc(b.pos + ' ' + b.name) + '"><i class="smx-spine__d"></i><span class="smx-spine__lbl">' + SM.esc(b.pos) + ' · ' + SM.esc(b.name) + '</span></a>';
    });
    h += '</div>' + (opts.extra || '') + '</div>';
    return h;
  }

  function braid(w, hgt) {
    w = w || 640; hgt = hgt || 90;
    var cols = ['#18656e', '#b89256', '#aa6641'], out = '';
    for (var k = 0; k < 3; k++) {
      var d = '', ph = k * 2 * Math.PI / 3;
      for (var x = 0; x <= w; x += 8) {
        var y = hgt / 2 + Math.sin(x / w * Math.PI * 4 + ph) * (hgt / 2 - 10);
        d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
      }
      out += '<path pathLength="1" d="' + d + '" stroke="' + cols[k] + '" class="smx-braid__p smx-braid__p' + k + '"/>';
    }
    return '<svg class="smx-braid" viewBox="0 0 ' + w + ' ' + hgt + '" preserveAspectRatio="none" aria-hidden="true">' + out + '</svg>';
  }

  function safeStore() {
    try { var k = '__smx_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { return null; }
  }

  return { icon: icon, GLYPH: GLYPH, linkify: linkify, initTips: initTips, badge: badge, spine: spine, braid: braid, byKey: byKey, safeStore: safeStore };
})(SMX);
