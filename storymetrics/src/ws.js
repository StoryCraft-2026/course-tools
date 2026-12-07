/* Storymetrics™ Beat Sheet Worksheet. Requires SMX + SMXUI. Mounts into #smx-ws. */
(function (SM, UI) {
  var root = document.getElementById('smx-ws');
  if (!root || root.__smx) return; root.__smx = 1;
  var esc = SM.esc, md = SM.md;
  var KEY = 'smx-beatsheet-v1';
  var LS = UI.safeStore();
  var store, P, saveT, focusIdx = -1;

  /* ---------- storage ---------- */
  function blankProject(title) {
    var id = 'm' + Date.now().toString(36);
    return { id: id, created: Date.now(), updated: Date.now(), mode: 'plan',
      meta: { title: title || '', protagonist: '', objective: '', genre: '', target: '', current: '', chapters: '' },
      threads: { armor: '', ghost: '', essence: '', catalyst: '', villain: '', uber: '' }, beats: {} };
  }
  function load() {
    var raw = null; try { raw = LS && LS.getItem(KEY); } catch (e) {}
    try { store = raw ? JSON.parse(raw) : null; } catch (e) { store = null; }
    if (!store || !store.projects) { var p = blankProject(); store = { v: 1, current: p.id, projects: {} }; store.projects[p.id] = p; }
    if (!store.projects[store.current]) store.current = Object.keys(store.projects)[0];
    P = store.projects[store.current];
  }
  function persist() {
    P.updated = Date.now();
    if (!LS) { status('unsaved'); return; }
    try { LS.setItem(KEY, JSON.stringify(store)); status('saved'); } catch (e) { status('full'); }
  }
  function queueSave() { status('saving'); clearTimeout(saveT); saveT = setTimeout(persist, 450); }
  function bdata(id) { return P.beats[id] || (P.beats[id] = {}); }

  /* ---------- helpers ---------- */
  function num(v) { var n = parseFloat(String(v || '').replace(/[^0-9.]/g, '')); return isFinite(n) && n > 0 ? n : 0; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function round100(n) { return Math.round(n / 100) * 100; }
  function filled(id) { var b = P.beats[id]; return !!(b && b.text && b.text.trim()); }
  function postureAt(pct) { for (var i = 0; i < SM.postures.length; i++) { var p = SM.postures[i]; if (pct <= p.to + .5) return p; } return SM.postures[SM.postures.length - 1]; }
  function beatQs(b) {
    var p = SM.postureById(b.posture), out = [];
    var bare = b.name.replace(/^The /, ''), short = b.name.split(' / ').pop();
    (p.beatQs || []).forEach(function (q) {
      var qn = q.beat.replace(/^The /, '');
      if (qn === bare || q.beat === b.name || q.beat === short) { q.qs.forEach(function (x) { out.push({ k: 'Beat-specific', t: x }); }); if (q.aka) out.push({ k: 'Or put another way', t: q.aka }); }
    });
    (p.authorQs || []).forEach(function (x) { out.push({ k: 'For the ' + p.short, t: x }); });
    return out;
  }

  /* ---------- render ---------- */
  function field(group, key, label, ph, opts) {
    opts = opts || {};
    var v = (group === 'meta' ? P.meta : P.threads)[key] || '';
    var id = 'ws-' + group + '-' + key;
    var input = opts.area
      ? '<textarea id="' + id + '" class="ws-in ws-in--area" data-g="' + group + '" data-k="' + key + '" rows="2" placeholder="' + esc(ph) + '">' + esc(v) + '</textarea>'
      : '<input id="' + id + '" class="ws-in" data-g="' + group + '" data-k="' + key + '" ' + (opts.numeric ? 'inputmode="numeric" ' : '') + 'value="' + esc(v) + '" placeholder="' + esc(ph) + '" autocomplete="off">';
    return '<div class="ws-field' + (opts.wide ? ' ws-field--wide' : '') + (opts.cls ? ' ' + opts.cls : '') + '"><label for="' + id + '" data-gloss>' + label + '</label>' + input + (opts.hint ? '<small>' + opts.hint + '</small>' : '') + '</div>';
  }

  function beatCard(b, i) {
    var p = SM.postureById(b.posture), d = bdata(b.id), mb = b.type === 'MB';
    var qs = beatQs(b);
    var h = '<article class="ws-beat' + (mb ? ' ws-beat--mb' : '') + '" id="b-' + b.id + '" data-beat="' + b.id + '" style="--pc:' + p.color + '">';
    h += '<div class="ws-beat__pos"><span class="ws-beat__pct">' + esc(b.pos) + '</span><span class="ws-beat__wc" data-wc="' + b.id + '"></span>' +
      '<button class="ws-beat__focus" type="button" data-focus="' + i + '" aria-label="Open ' + esc(b.name) + ' in focus view" title="Focus view">' +
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
    h += '<div class="ws-beat__main"><header class="ws-beat__head"><h3>' + esc(b.name) + '</h3>' + UI.badge(b.type) +
      (mb ? '<span class="ws-beat__gov">' + esc(b.fnLabel) + '</span>' : '') + '<span class="ws-beat__check" aria-hidden="true"></span></header>';
    h += '<p class="ws-beat__fn" data-gloss>' + md(b.fn) + '</p>';
    h += '<p class="ws-beat__prompt" data-gloss><span class="ws-q" aria-hidden="true">' + UI.GLYPH.quill + '</span><em>' + md(b.prompt) + '</em></p>';
    h += '<label class="ws-sr" for="ws-t-' + b.id + '">Your ' + esc(b.name) + '</label>';
    h += '<textarea id="ws-t-' + b.id + '" class="ws-beat__text" data-b="' + b.id + '" data-f="text" rows="3" placeholder="' + esc(phFor(b)) + '">' + esc(d.text || '') + '</textarea>';
    h += '<div class="ws-diag" data-diag="' + b.id + '"><div class="ws-diag__row">' +
      '<label>Lands in my draft at word <input class="ws-in ws-in--sm" inputmode="numeric" data-b="' + b.id + '" data-f="at" value="' + esc(d.at || '') + '" placeholder="e.g. 14,200"></label>' +
      '<label>Chapter / scene <input class="ws-in ws-in--sm" data-b="' + b.id + '" data-f="where" value="' + esc(d.where || '') + '" placeholder="e.g. Ch. 4"></label>' +
      '<span class="ws-diag__drift" data-drift="' + b.id + '"></span></div>' +
      '<div class="ws-diag__status" role="radiogroup" aria-label="How is this beat working in your draft?">' +
      [['missing', 'Not in the draft yet'], ['weak', 'There, but not earning its weight'], ['working', 'Working']].map(function (s) {
        return '<button type="button" role="radio" aria-checked="' + (d.status === s[0]) + '" class="ws-chip ws-chip--' + s[0] + '" data-b="' + b.id + '" data-status="' + s[0] + '">' + s[1] + '</button>';
      }).join('') + '</div></div>';
    h += '<div class="ws-more"><button type="button" class="ws-tog" aria-expanded="false" data-tog="lens-' + b.id + '"><span>Braided Trifecta lens</span>' + (d.outer || d.inner || d.shadow ? '<i class="ws-tog__dot"></i>' : '') + '</button>' +
      (qs.length ? '<button type="button" class="ws-tog" aria-expanded="false" data-tog="deep-' + b.id + '"><span>Go deeper</span><small>' + qs.length + '</small></button>' : '') + '</div>';
    h += '<div class="ws-lens" id="lens-' + b.id + '" hidden>' + ['outer', 'inner', 'shadow'].map(function (k) {
      var nm = { outer: 'Outer Journey', inner: 'Inner Journey', shadow: 'Shadow Arc' }[k];
      return '<div class="ws-lens__f ws-lens__f--' + k + '"><label for="ws-' + k + '-' + b.id + '" data-gloss>' + nm + '</label><textarea id="ws-' + k + '-' + b.id + '" rows="2" data-b="' + b.id + '" data-f="' + k + '" data-ph="' + k + '">' + esc(d[k] || '') + '</textarea></div>';
    }).join('') + '</div>';
    if (qs.length) h += '<div class="ws-deep" id="deep-' + b.id + '" hidden data-gloss>' + qs.map(function (q) {
      return '<div class="ws-deep__q"><span class="smx-eyebrow">' + esc(q.k) + '</span><p>' + md(q.t) + '</p></div>';
    }).join('') + '</div>';
    h += '</div></article>';
    return h;
  }
  function phFor(b) {
    var map = { opening: 'Where do we meet them, and what are they doing when the story opens?', inciting: 'What happens that the Status Quo can’t absorb?', climax: 'The decisive action. What do they do that they couldn’t have done in Act I?', lastbeat: 'The final image, gesture, or choice.' };
    return map[b.id] || 'What happens here? A sentence, a scene list, or a page.';
  }
  function lensPh(k) {
    var m = P.meta, t = P.threads;
    if (k === 'outer') return m.objective ? 'How does this beat move the pursuit of: ' + m.objective.slice(0, 80) + '?' : 'Goals, obstacles, stakes. What changes in the pursuit?';
    if (k === 'inner') return t.armor ? 'What does this do to their armor (' + t.armor.slice(0, 50) + ') and what does it show of their Essence?' : 'What does this do to their Armored Identity? What glimpse of Essence?';
    return t.villain ? 'What does this reveal about ' + t.villain.slice(0, 50) + ' or the deeper opposition?' : 'What does this reveal about the opposition?';
  }

  function render() {
    var h = '';
    h += '<div class="ws-bar" role="toolbar" aria-label="Worksheet tools"><div class="ws-bar__in">' +
      '<div class="ws-bar__brand"><span class="ws-bar__mark">' + UI.icon('wayfinder') + '</span><span>Storymetrics<sup>™</sup> <b>Worksheet</b></span></div>' +
      '<div class="ws-bar__proj"><label class="ws-sr" for="ws-proj">Manuscript</label><select id="ws-proj" class="ws-select"></select>' +
      '<button type="button" class="ws-btn ws-btn--ghost ws-btn--icon" data-act="projmenu" aria-haspopup="true" aria-expanded="false" title="Manuscript options"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>' +
      '<div class="ws-menu" id="ws-projmenu" hidden><button type="button" data-act="new">New manuscript</button><button type="button" data-act="rename">Rename</button><button type="button" data-act="dupe">Duplicate</button><button type="button" data-act="import">Restore from a backup file…</button><hr><button type="button" data-act="delete" class="is-danger">Delete this manuscript…</button></div></div>' +
      '<span class="ws-save" id="ws-save" aria-live="polite"></span>' +
      '<div class="ws-seg" role="radiogroup" aria-label="Worksheet mode"><button type="button" role="radio" data-mode="plan">Plan</button><button type="button" role="radio" data-mode="diagnose">Diagnose a draft</button></div>' +
      '<div class="ws-bar__right"><button type="button" class="ws-btn ws-btn--ghost" data-act="focus0">Focus</button>' +
      '<div class="ws-exp"><button type="button" class="ws-btn" data-act="expmenu" aria-haspopup="true" aria-expanded="false">Export</button>' +
      '<div class="ws-menu ws-menu--r" id="ws-expmenu" hidden><button type="button" data-act="print"><b>Print or save as PDF</b><small>A clean beat sheet with your entries</small></button>' +
      '<button type="button" data-act="word"><b>Word document</b><small>Downloads a .doc you can edit</small></button>' +
      '<button type="button" data-act="gdoc"><b>Copy for Google Docs</b><small>Paste into a doc, formatting included</small></button><hr>' +
      '<button type="button" data-act="backup"><b>Download a backup</b><small>Move your work to another device</small></button></div></div>' +
      '<a class="ws-btn ws-btn--ghost" href="' + SM.urls.reference + '" target="_blank" rel="noopener">Reference ↗</a></div></div>' +
      '<div class="ws-obj" id="ws-obj" data-nogloss></div>' +
      '<nav class="ws-mini" aria-label="Jump to a posture">' + SM.postures.map(function (p) { return '<a href="#p-' + p.id + '" data-posture="' + p.id + '" style="flex:' + (p.to - p.from + 1) + ';--pc:' + p.color + '"><span>' + esc(p.short) + '</span></a>'; }).join('') + '</nav></div>';

    h += '<header class="ws-hero"><div class="ws-wrap"><p class="smx-eyebrow">Storymetrics<sup>™</sup> · Universal Key Beats</p>' +
      '<h1>Your beat sheet</h1><p class="ws-hero__lede" data-gloss>A practical Four-Act story structure for fiction writers. Map the key turning points of your story from the Opening to the Aftermath. Use the included prompts to write-by-the-seat-of-your-pants, outline a new manuscript or diagnose a draft that isn’t quite working yet.</p>' +
      '<details class="ws-how"><summary>How to use this beat sheet</summary><ul data-gloss>' + SM.howTo.map(function (t) { return '<li>' + md(t) + '</li>'; }).join('') +
      '</ul><p class="ws-how__note" data-gloss><strong>Major Beat:</strong> a foundational structural reference point. Hover any underlined term for its definition. For the full Sector Beats and Archetypal Postures, open the <a href="' + SM.urls.reference + '" target="_blank" rel="noopener">Storymetrics Master Reference</a>.</p></details>' +
      '<p class="ws-hero__store" id="ws-store"></p></div></header>';

    h += '<section class="ws-wrap ws-found" aria-labelledby="ws-found-h"><div class="ws-card"><div class="ws-card__head"><h2 id="ws-found-h">Start with your protagonist</h2><p data-gloss>…and their Primary Objective: the central conflict and desired outcome.</p></div>' +
      '<div class="ws-grid">' +
      field('meta', 'title', 'Working title', 'Untitled manuscript', {}) +
      field('meta', 'protagonist', 'Protagonist', 'Name, and who they are when we meet them', {}) +
      field('meta', 'genre', 'Genre', 'e.g. Romantic high fantasy', {}) +
      field('meta', 'objective', 'Primary Objective', 'What they consciously want, and what’s in the way', { wide: true, area: true }) +
      field('meta', 'target', 'Target word count', 'e.g. 100,000', { numeric: true, hint: 'Shows where each beat lands in words.' }) +
      field('meta', 'chapters', 'Planned chapters', 'optional', { numeric: true, hint: 'Adds an approximate chapter to each beat.' }) +
      field('meta', 'current', 'Words drafted so far', 'optional', { numeric: true, hint: 'Puts a “you are here” pin on the spine.' }) +
      '</div><div class="ws-card__sub"><h3>The threads beneath the plot</h3><p data-gloss>The Inner Journey and Shadow Arc you’ll braid through every beat. Rough answers are fine; they sharpen as you go.</p></div>' +
      '<div class="ws-grid ws-grid--threads">' +
      field('threads', 'armor', 'Armored Identity', 'The protective self they’ve built', { area: true, cls: 'ws-field--inner' }) +
      field('threads', 'ghost', 'Ghost Narrative', 'The past wound or belief driving it', { area: true, cls: 'ws-field--inner' }) +
      field('threads', 'essence', 'Essence', 'Who they are beneath the armor', { area: true, cls: 'ws-field--inner' }) +
      field('threads', 'catalyst', 'Catalyst', 'The person, experience, or influence that challenges the armor', { area: true, cls: 'ws-field--inner' }) +
      field('threads', 'villain', 'Villain', 'The face of the opposition', { area: true, cls: 'ws-field--shadow' }) +
      field('threads', 'uber', 'Uber-Antagonist', 'The deeper force underneath it all', { area: true, cls: 'ws-field--shadow' }) +
      '</div></div></section>';

    h += '<section class="ws-wrap ws-spinewrap" aria-label="Story spine"><div class="ws-spinecard"><div class="ws-spinecard__head"><div><span class="smx-eyebrow">The story spine</span><p class="ws-spinecard__sub">Click a band or a beat to jump there. Filled markers are beats you’ve written.</p></div>' +
      '<div class="ws-prog" id="ws-prog"></div></div>' + UI.spine({ extra: '<div class="ws-pin" id="ws-pin" hidden><span></span></div>' }) +
      '<div class="ws-legend" data-nogloss><span><i class="lg lg--mb"></i>Major Beat</span><span><i class="lg"></i>Key beat</span><span><i class="lg lg--done"></i>Written</span><span class="ws-legend__note">Percentages are approximate positions, not hard and fast rules; dramatic function comes first.</span></div>' +
      '<p class="ws-next" id="ws-next" hidden></p></div></section>';

    var bi = 0;
    SM.acts.forEach(function (a) {
      h += '<section class="ws-act" id="act-' + a.n + '" aria-labelledby="act-h-' + a.n + '"><div class="ws-act__head"><div class="ws-wrap"><span class="ws-act__num">Act ' + a.roman + '</span>' +
        '<h2 id="act-h-' + a.n + '">' + a.name + ' <span class="ws-act__range">' + a.range + '</span></h2><p class="ws-act__mv" data-gloss><em>' + md(a.movement) + '</em></p></div></div><div class="ws-wrap ws-act__body">';
      SM.postures.filter(function (p) { return p.act === a.n; }).forEach(function (p) {
        var pb = SM.beats.filter(function (b) { return b.posture === p.id; });
        h += '<div class="ws-post" id="p-' + p.id + '" style="--pc:' + p.color + '"><div class="ws-post__band"><span class="ws-post__ico">' + UI.icon(p.id) + '</span>' +
          '<div class="ws-post__txt"><span class="smx-eyebrow">' + esc(p.label) + ' · ' + esc(p.range) + '</span><p data-gloss data-gloss-skip="' + SM.slug(p.name) + '">' + md(p.lead) + '</p></div></div>';
        pb.forEach(function (b) { h += beatCard(b, SM.beats.indexOf(b)); bi++; });
        h += '</div>';
      });
      h += '</div></section>';
    });

    h += '<section class="ws-wrap ws-read" aria-labelledby="ws-read-h"><div class="ws-read__head"><span class="smx-eyebrow">Read it back</span><h2 id="ws-read-h">See the shape of what you’ve written</h2></div>' +
      '<div class="ws-tabs" role="tablist">' + [['chain', 'Major Beat chain'], ['thread', 'Transformation thread'], ['ends', 'Bookends'], ['syn', 'Full synopsis']].map(function (t, i) {
        return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-controls="pane-' + t[0] + '" aria-selected="' + (i === 0) + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div><div class="ws-pane" id="ws-pane" role="tabpanel"></div></section>';

    h += '<footer class="ws-wrap ws-foot"><div class="ws-foot__card"><span class="ws-foot__ico">' + UI.icon('storyteller') + '</span><div><h2>Beyond the beat sheet</h2>' +
      SM.beyond.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') +
      '<p class="ws-foot__cta"><a class="ws-btn ws-btn--gold" href="' + SM.urls.reference + '" target="_blank" rel="noopener">Open the Master Reference</a><a class="ws-btn ws-btn--line" href="/story-strategy-session">Talk it through with a story coach</a></p></div></div>' +
      '<p class="ws-fine">Storymetrics™ and Story Clock™ · © StoryCraft Academy, Inc. Your entries stay in this browser on this device unless you export them.</p></footer>';

    h += '<div class="ws-focus" id="ws-focus" hidden role="dialog" aria-modal="true" aria-labelledby="ws-focus-h"></div>';
    h += '<div class="ws-modal" id="ws-modal" hidden role="dialog" aria-modal="true"></div>';
    h += '<div class="ws-toast" id="ws-toast" role="status" aria-live="polite"></div><input type="file" id="ws-file" accept=".json,application/json" hidden>';
    root.innerHTML = h;
    UI.linkify(root);
    UI.initTips(root, { refHref: SM.urls.reference });
    hydrate();
  }

  /* ---------- live updates ---------- */
  function hydrate() {
    var sel = root.querySelector('#ws-proj');
    sel.innerHTML = Object.keys(store.projects).map(function (k) { var p = store.projects[k]; return '<option value="' + k + '"' + (k === store.current ? ' selected' : '') + '>' + esc(p.meta.title || 'Untitled manuscript') + '</option>'; }).join('');
    root.setAttribute('data-mode', P.mode || 'plan');
    [].forEach.call(root.querySelectorAll('[data-mode]'), function (b) { if (b.tagName === 'BUTTON') b.setAttribute('aria-checked', b.getAttribute('data-mode') === (P.mode || 'plan')); });
    root.querySelector('#ws-store').innerHTML = LS ? 'Your work saves automatically in this browser on this device. Use <b>Export → Download a backup</b> to move it.' : '<b>This browser is blocking storage,</b> so nothing will be kept after you leave. Export before you close the page.';
    [].forEach.call(root.querySelectorAll('textarea'), grow);
    [].forEach.call(root.querySelectorAll('[data-ph]'), function (t) { t.placeholder = lensPh(t.getAttribute('data-ph')); });
    refresh(); tab(currentTab); status(LS ? 'idle' : 'unsaved');
  }
  function refresh() {
    var target = num(P.meta.target), cur = num(P.meta.current), ch = num(P.meta.chapters), done = 0;
    SM.beats.forEach(function (b) {
      var f = filled(b.id); if (f) done++;
      var card = root.querySelector('#b-' + b.id); if (card) card.classList.toggle('is-filled', f);
      var dot = root.querySelector('.smx-spine__beat[data-beat="' + b.id + '"]'); if (dot) dot.classList.toggle('is-done', f);
      var wc = root.querySelector('[data-wc="' + b.id + '"]');
      if (wc) {
        var s = '';
        if (target) s += '≈ ' + fmt(round100(target * Math.min(b.pct, 100) / 100)) + ' words';
        if (ch) s += (s ? '<br>' : '') + 'ch. ' + Math.max(1, Math.ceil(ch * Math.min(b.pct, 100) / 100));
        wc.innerHTML = s;
      }
      var dr = root.querySelector('[data-drift="' + b.id + '"]'), d = P.beats[b.id] || {};
      if (dr) {
        var at = num(d.at), base = cur || target;
        if (at && base) {
          var lp = at / base * 100, diff = lp - b.pct, a = Math.abs(diff), cls = a <= 3 ? 'ok' : a <= 8 ? 'near' : 'far';
          dr.className = 'ws-diag__drift is-' + cls;
          dr.textContent = 'Lands at ' + lp.toFixed(0) + '% · ' + (a < 1 ? 'right on cadence' : a.toFixed(0) + ' pts ' + (diff < 0 ? 'early' : 'late')) + (cls === 'far' ? ' — check its dramatic function' : '');
        } else { dr.className = 'ws-diag__drift'; dr.textContent = base ? '' : 'Add your draft’s word count above to see where this lands.'; }
      }
    });
    var tot = SM.beats.length, prog = root.querySelector('#ws-prog');
    prog.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" class="bg"/><circle cx="18" cy="18" r="15.5" class="fg" style="stroke-dasharray:' + (97.4 * done / tot).toFixed(1) + ' 97.4"/></svg><span><b>' + done + '</b> of ' + tot + ' beats written</span>';
    var pin = root.querySelector('#ws-pin'), next = root.querySelector('#ws-next');
    if (cur && target) {
      var pct = Math.min(100, cur / target * 100), p = postureAt(pct), nb = null;
      for (var i = 0; i < SM.beats.length; i++) if (SM.beats[i].pct > pct) { nb = SM.beats[i]; break; }
      pin.hidden = false; pin.style.left = pct + '%';
      pin.querySelector('span').textContent = 'You are here · ' + pct.toFixed(0) + '%';
      next.hidden = false;
      next.innerHTML = '<span class="ws-next__ico" style="color:' + p.color + '">' + UI.icon(p.id) + '</span><span>At ' + fmt(cur) + ' of ' + fmt(target) + ' words your protagonist is in <b style="color:' + p.color + '">' + esc(p.name) + '</b> territory.' +
        (nb ? ' Next up: <a href="#b-' + nb.id + '">' + esc(nb.name) + '</a> at ≈ ' + fmt(round100(target * nb.pct / 100)) + ' words, about ' + fmt(Math.max(0, round100(target * nb.pct / 100 - cur))) + ' words away.' : ' You’re into the Aftermath.') + '</span>';
    } else { pin.hidden = true; next.hidden = true; }
    var obj = root.querySelector('#ws-obj');
    obj.innerHTML = P.meta.objective ? '<span class="smx-eyebrow">Primary Objective</span> <span class="ws-obj__t">' + esc(P.meta.objective) + '</span>' : '';
    obj.classList.toggle('is-on', !!P.meta.objective);
  }
  function grow(t) { t.style.height = 'auto'; t.style.height = Math.max(t.scrollHeight + 2, t.classList.contains('ws-beat__text') ? 84 : 46) + 'px'; }

  function status(s) {
    var el = root.querySelector('#ws-save'); if (!el) return;
    var t = new Date(P.updated || Date.now()).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    var m = { idle: 'Saved on this device', saving: 'Saving…', saved: 'Saved · ' + t, unsaved: 'Not saving — export before leaving', full: 'Browser storage is full — download a backup' };
    el.textContent = m[s] || ''; el.className = 'ws-save is-' + s;
  }
  function toast(msg) {
    var t = root.querySelector('#ws-toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('is-on'); }, 3600);
  }

  /* ---------- read-back panes ---------- */
  var currentTab = 'chain';
  function txt(id, k) { var d = P.beats[id] || {}; return (d[k || 'text'] || '').trim(); }
  function para(s, emptyMsg) { return s ? esc(s).replace(/\n+/g, '<br>') : '<span class="ws-empty">' + emptyMsg + '</span>'; }
  function tab(name) {
    currentTab = name;
    [].forEach.call(root.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === name); });
    var pane = root.querySelector('#ws-pane'), h = '';
    pane.setAttribute('aria-labelledby', 'tab-' + name);
    if (name === 'chain') {
      h += '<p class="ws-pane__intro" data-gloss>' + md(SM.considerations.majorIntro) + '</p><ol class="ws-chain">';
      SM.beats.filter(function (b) { return b.type === 'MB'; }).forEach(function (b) {
        h += '<li><a href="#b-' + b.id + '" class="ws-chain__k"><span class="ws-chain__pos">' + esc(b.pos) + '</span><b>' + esc(b.name) + '</b><span class="ws-chain__fn">' + esc(b.fnLabel) + '</span></a><div class="ws-chain__t">' + para(txt(b.id), 'Not written yet') + '</div></li>';
      });
      h += '</ol>';
    } else if (name === 'thread') {
      h += '<p class="ws-pane__intro" data-gloss>' + md(SM.considerations.armor[2]) + '</p>' +
        (P.threads.armor || P.threads.essence ? '<div class="ws-arc"><div><span class="smx-eyebrow">From</span><b>' + para(P.threads.armor, 'Armored Identity') + '</b></div><svg viewBox="0 0 60 12" aria-hidden="true"><path d="M2 6h52M48 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div><span class="smx-eyebrow">Toward</span><b>' + para(P.threads.essence, 'Essence') + '</b></div></div>' : '') +
        '<ol class="ws-thread">';
      SM.considerations.armorSteps.forEach(function (s) {
        var b = SM.beatById(s[0]);
        h += '<li style="--pc:' + SM.postureById(b.posture).color + '"><div class="ws-thread__k"><span>' + esc(b.pos) + '</span><a href="#b-' + b.id + '">' + esc(b.name) + '</a><em data-gloss>' + md(s[1]) + '</em></div><div class="ws-thread__t">' + para(txt(b.id, 'inner') || txt(b.id), 'Not written yet') + (txt(b.id, 'inner') ? '<small>From your Inner Journey lens</small>' : '') + '</div></li>';
      });
      h += '</ol>';
    } else if (name === 'ends') {
      var o = SM.beatById('opening'), l = SM.beatById('lastbeat');
      h += '<p class="ws-pane__intro"><em>' + md(l.prompt) + '</em></p><div class="ws-ends"><div class="ws-ends__c" style="--pc:' + SM.postureById('sleeper').color + '"><span class="ws-ends__ico">' + UI.icon('sleeper') + '</span><span class="smx-eyebrow">' + esc(o.pos) + ' · ' + esc(o.name) + '</span><p>' + para(txt('opening'), 'Your opening isn’t written yet') + '</p></div>' +
        '<div class="ws-ends__mid" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M8 20a12 12 0 0 1 24 0M32 20a12 12 0 0 1-24 0" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M29 16l3 4 3-4M11 24l-3-4-3 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></div>' +
        '<div class="ws-ends__c" style="--pc:' + SM.postureById('storyteller').color + '"><span class="ws-ends__ico">' + UI.icon('storyteller') + '</span><span class="smx-eyebrow">' + esc(l.pos) + ' · ' + esc(l.name) + '</span><p>' + para(txt('lastbeat'), 'Your last beat isn’t written yet') + '</p></div></div>' +
        '<p class="ws-ends__coda"><em>' + esc(SM.considerations.coda[0]) + '</em><br><em>' + esc(SM.considerations.coda[1]) + '</em></p>';
    } else {
      var any = SM.beats.some(function (b) { return txt(b.id); });
      h += '<div class="ws-syn__bar"><p class="ws-pane__intro">Every beat you’ve written, in order, as one read-through.</p><button type="button" class="ws-btn ws-btn--line" data-act="copysyn"' + (any ? '' : ' disabled') + '>Copy synopsis</button></div><div class="ws-syn">';
      if (!any) h += '<p class="ws-empty">Nothing written yet. Your beats will gather here as you fill them in.</p>';
      SM.acts.forEach(function (a) {
        var bs = SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n && txt(b.id); });
        if (!bs.length) return;
        h += '<h3>Act ' + a.roman + ' · ' + a.name + '</h3>';
        bs.forEach(function (b) { h += '<p><span class="ws-syn__k" style="color:' + SM.postureById(b.posture).color + '">' + esc(b.name) + '</span> ' + para(txt(b.id), '') + '</p>'; });
      });
      h += '</div>';
    }
    pane.innerHTML = h; UI.linkify(pane);
  }
  function synopsisText() {
    var out = [(P.meta.title || 'Untitled') + ' — synopsis', ''];
    SM.acts.forEach(function (a) {
      var bs = SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n && txt(b.id); });
      if (!bs.length) return; out.push('ACT ' + a.roman + ' · ' + a.name.toUpperCase());
      bs.forEach(function (b) { out.push(b.name + ': ' + txt(b.id)); }); out.push('');
    });
    return out.join('\n');
  }

  /* ---------- focus view ---------- */
  function openFocus(i) {
    focusIdx = Math.max(0, Math.min(SM.beats.length - 1, i));
    var b = SM.beats[focusIdx], p = SM.postureById(b.posture), d = bdata(b.id), qs = beatQs(b), fo = root.querySelector('#ws-focus');
    var h = '<div class="ws-focus__in' + (b.type === 'MB' ? ' is-mb' : '') + '" style="--pc:' + p.color + '"><div class="ws-focus__top">' +
      '<span class="ws-focus__step">' + (focusIdx + 1) + ' / ' + SM.beats.length + '</span><div class="ws-focus__dots" aria-hidden="true">' +
      SM.beats.map(function (x, j) { return '<i class="' + (j === focusIdx ? 'is-cur ' : '') + (filled(x.id) ? 'is-done ' : '') + (x.type === 'MB' ? 'is-mb' : '') + '" style="--dc:' + SM.postureById(x.posture).color + '"></i>'; }).join('') +
      '</div><button type="button" class="ws-focus__x" data-act="closefocus" aria-label="Close focus view">×</button></div>' +
      '<div class="ws-focus__body"><div class="ws-focus__side"><span class="ws-focus__ico">' + UI.icon(p.id) + '</span><span class="smx-eyebrow">' + esc(p.label) + '</span><b class="ws-focus__pn">' + esc(p.name) + '</b><span class="ws-focus__pct">' + esc(b.pos) + '</span></div>' +
      '<div class="ws-focus__main"><h2 id="ws-focus-h">' + esc(b.name) + ' ' + UI.badge(b.type) + '</h2><p class="ws-focus__fn" data-gloss>' + md(b.fn) + '</p><p class="ws-focus__prompt" data-gloss><em>' + md(b.prompt) + '</em></p>' +
      '<label class="ws-sr" for="ws-ft">Your ' + esc(b.name) + '</label><textarea id="ws-ft" class="ws-focus__text" data-b="' + b.id + '" data-f="text" placeholder="' + esc(phFor(b)) + '">' + esc(d.text || '') + '</textarea>' +
      (qs.length ? '<details class="ws-focus__deep"><summary>Go deeper · ' + qs.length + ' question' + (qs.length > 1 ? 's' : '') + '</summary><div data-gloss>' + qs.map(function (q) { return '<p><span class="smx-eyebrow">' + esc(q.k) + '</span><br>' + md(q.t) + '</p>'; }).join('') + '</div></details>' : '') +
      '</div></div><div class="ws-focus__nav"><button type="button" class="ws-btn ws-btn--line" data-act="fprev"' + (focusIdx ? '' : ' disabled') + '>← ' + (focusIdx ? esc(SM.beats[focusIdx - 1].name) : '') + '</button>' +
      '<span class="ws-focus__hint">Alt + ← / → to move · Esc to close</span>' +
      '<button type="button" class="ws-btn ws-btn--gold" data-act="fnext">' + (focusIdx < SM.beats.length - 1 ? esc(SM.beats[focusIdx + 1].name) + ' →' : 'Done') + '</button></div></div>';
    fo.innerHTML = h; fo.hidden = false; document.documentElement.classList.add('smx-noscroll');
    UI.linkify(fo);
    var ta = fo.querySelector('#ws-ft'); setTimeout(function () { ta.focus(); ta.selectionStart = ta.selectionEnd = ta.value.length; }, 30);
  }
  function closeFocus() {
    var fo = root.querySelector('#ws-focus'); if (fo.hidden) return;
    fo.hidden = true; document.documentElement.classList.remove('smx-noscroll');
    var b = SM.beats[focusIdx]; var card = root.querySelector('#b-' + b.id);
    if (card) { card.scrollIntoView({ block: 'center' }); var t = card.querySelector('.ws-beat__text'); if (t) { t.value = bdata(b.id).text || ''; grow(t); } }
    refresh();
  }

  /* ---------- modal ---------- */
  function modal(opts) {
    var m = root.querySelector('#ws-modal');
    m.innerHTML = '<div class="ws-modal__in"><h2>' + esc(opts.title) + '</h2>' + (opts.body ? '<p>' + opts.body + '</p>' : '') +
      (opts.input != null ? '<input class="ws-in" id="ws-modal-in" value="' + esc(opts.input) + '" autocomplete="off">' : '') +
      '<div class="ws-modal__btns"><button type="button" class="ws-btn ws-btn--line" data-m="no">Cancel</button><button type="button" class="ws-btn ' + (opts.danger ? 'ws-btn--danger' : 'ws-btn--gold') + '" data-m="ok">' + esc(opts.ok || 'OK') + '</button></div></div>';
    m.hidden = false;
    var inp = m.querySelector('#ws-modal-in'); setTimeout(function () { (inp || m.querySelector('[data-m="ok"]')).focus(); if (inp) inp.select(); }, 20);
    function done(ok) { m.hidden = true; m.onclick = null; m.onkeydown = null; if (ok) opts.onOk(inp ? inp.value.trim() : true); }
    m.onclick = function (e) { var b = e.target.closest('[data-m]'); if (b) done(b.getAttribute('data-m') === 'ok'); else if (e.target === m) done(false); };
    m.onkeydown = function (e) { if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); };
  }

  /* ---------- export ---------- */
  function docHTML(forWord) {
    var m = P.meta, t = P.threads, mode = P.mode === 'diagnose';
    var css = 'body{font-family:Georgia,serif;color:#17231e;line-height:1.5;font-size:11.5pt;max-width:720px;margin:0 auto;padding:24px}h1{font-size:24pt;font-weight:normal;margin:0 0 4px}h2{font-size:15pt;font-weight:normal;border-bottom:1.5px solid #b89256;padding-bottom:4px;margin:26px 0 10px;color:#17231e}h3{font-size:12pt;margin:16px 0 2px}.k{font-family:Arial,sans-serif;font-size:8.5pt;letter-spacing:1.5px;text-transform:uppercase;color:#6b7a70}.mb{color:#8a6a2f}.p{font-style:italic;color:#4a5a52;margin:2px 0 6px}.t{margin:4px 0 10px;white-space:pre-wrap}.e{color:#9aa59f;font-style:italic}table{border-collapse:collapse;width:100%;margin:6px 0 4px}td{padding:5px 8px;vertical-align:top;border:1px solid #ddd8c8;font-size:10.5pt}td.l{width:30%;font-family:Arial,sans-serif;font-size:8.5pt;letter-spacing:1px;text-transform:uppercase;color:#6b7a70}.lens{margin:2px 0 10px 14px;font-size:10.5pt}.foot{margin-top:30px;font-size:8.5pt;color:#6b7a70;font-family:Arial,sans-serif}';
    function row(l, v) { return v ? '<tr><td class="l">' + esc(l) + '</td><td>' + esc(v).replace(/\n/g, '<br>') + '</td></tr>' : ''; }
    var h = '<h1>' + esc(m.title || 'Untitled manuscript') + '</h1><div class="k">Storymetrics™ Beat Sheet · Universal Key Beats</div>';
    var rows = row('Protagonist', m.protagonist) + row('Primary Objective', m.objective) + row('Genre', m.genre) + row('Target word count', m.target) + row('Words drafted', m.current) +
      row('Armored Identity', t.armor) + row('Ghost Narrative', t.ghost) + row('Essence', t.essence) + row('Catalyst', t.catalyst) + row('Villain', t.villain) + row('Uber-Antagonist', t.uber);
    if (rows) h += '<table>' + rows + '</table>';
    var target = num(m.target);
    SM.acts.forEach(function (a) {
      h += '<h2>Act ' + a.roman + ' · ' + a.name + ' <span class="k">' + a.range + '</span></h2>';
      SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n; }).forEach(function (b) {
        var d = P.beats[b.id] || {}, p = SM.postureById(b.posture);
        h += '<h3' + (b.type === 'MB' ? ' class="mb"' : '') + '>' + esc(b.pos) + ' · ' + esc(b.name) + (b.type ? ' <span class="k">' + SM.typeNames[b.type] + '</span>' : '') + '</h3>';
        h += '<div class="k">' + esc(p.name) + (target ? ' · ≈ ' + fmt(round100(target * Math.min(b.pct, 100) / 100)) + ' words' : '') + '</div>';
        h += '<div class="p">' + esc(b.prompt) + '</div>';
        h += '<div class="t">' + (d.text ? esc(d.text) : '<span class="e">—</span>') + '</div>';
        var lens = [['Outer Journey', d.outer], ['Inner Journey', d.inner], ['Shadow Arc', d.shadow]].filter(function (x) { return x[1]; });
        if (lens.length) h += '<div class="lens">' + lens.map(function (x) { return '<b>' + x[0] + ':</b> ' + esc(x[1]); }).join('<br>') + '</div>';
        if (mode && (d.at || d.where || d.status)) h += '<div class="lens"><b>In the draft:</b> ' + esc([d.where, d.at ? 'word ' + d.at : '', { missing: 'not in the draft yet', weak: 'there, but not earning its weight', working: 'working' }[d.status]].filter(Boolean).join(' · ')) + '</div>';
      });
    });
    h += '<p class="foot">Storymetrics™ and Story Clock™ · StoryCraft Academy, Inc. · storycraftacademy.org</p>';
    var head = '<meta charset="utf-8"><title>' + esc(m.title || 'Beat sheet') + '</title><style>' + css + '</style>';
    if (forWord) return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head>' + head + '</head><body>' + h + '</body></html>';
    return '<!DOCTYPE html><html><head>' + head + '<style>@page{margin:18mm}body{padding:0}</style></head><body>' + h + '</body></html>';
  }
  function fname(ext) { return ((P.meta.title || 'Beat sheet').replace(/[^\p{L}\p{N} ._-]/gu, '').trim() || 'Beat sheet') + ' - Storymetrics Beat Sheet.' + ext; }
  function download(content, type, name) {
    var blob = new Blob([content], { type: type }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function doPrint() {
    var f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(f); var w = f.contentWindow; w.document.open(); w.document.write(docHTML(false)); w.document.close();
    setTimeout(function () { try { w.focus(); w.print(); } catch (e) { toast('Printing was blocked. Try the Word export instead.'); } setTimeout(function () { f.remove(); }, 1500); }, 350);
  }
  function copyRich() {
    var html = docHTML(false), plain = synopsisText();
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([plain], { type: 'text/plain' }) })])
        .then(function () { toast('Copied. Open a Google Doc and paste: the headings and formatting come with it.'); }, fallback);
    } else fallback();
    function fallback() {
      var d = document.createElement('div'); d.contentEditable = 'true'; d.style.cssText = 'position:fixed;left:-9999px;top:0'; d.innerHTML = html.replace(/^[\s\S]*<body>|<\/body>[\s\S]*$/g, '');
      document.body.appendChild(d); var r = document.createRange(); r.selectNodeContents(d); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} s.removeAllRanges(); d.remove();
      toast(ok ? 'Copied. Paste it into a Google Doc.' : 'Your browser blocked copying. Use the Word export and open it in Google Docs.');
    }
  }
  function copyText(s, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(function () { toast(msg); }, function () { toast('Copy was blocked by the browser.'); });
    else toast('Copy isn’t available in this browser.');
  }
  function importFile(file) {
    var r = new FileReader();
    r.onload = function () {
      try {
        var data = JSON.parse(r.result), list = data.projects ? Object.keys(data.projects).map(function (k) { return data.projects[k]; }) : (data.meta ? [data] : []);
        if (!list.length) throw 0;
        list.forEach(function (p) { var np = blankProject(); np.meta = Object.assign(np.meta, p.meta || {}); np.threads = Object.assign(np.threads, p.threads || {}); np.beats = p.beats || {}; np.mode = p.mode || 'plan'; store.projects[np.id] = np; store.current = np.id; });
        P = store.projects[store.current]; persist(); render(); toast('Restored ' + list.length + ' manuscript' + (list.length > 1 ? 's' : '') + ' from your backup.');
      } catch (e) { toast('That file isn’t a Storymetrics worksheet backup.'); }
    };
    r.readAsText(file);
  }

  /* ---------- events ---------- */
  function closeMenus(except) { [].forEach.call(root.querySelectorAll('.ws-menu'), function (m) { if (m !== except) { m.hidden = true; var b = m.previousElementSibling; if (b) b.setAttribute('aria-expanded', 'false'); } }); }
  function toggleMenu(id, btn) { var m = root.querySelector(id); closeMenus(m); m.hidden = !m.hidden; btn.setAttribute('aria-expanded', String(!m.hidden)); if (!m.hidden) m.querySelector('button').focus(); }

  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.tagName === 'TEXTAREA') grow(t);
    var g = t.getAttribute('data-g'), b = t.getAttribute('data-b'), f = t.getAttribute('data-f');
    if (g) { (g === 'meta' ? P.meta : P.threads)[t.getAttribute('data-k')] = t.value;
      if (t.getAttribute('data-k') === 'title') { var o = root.querySelector('#ws-proj option[value="' + store.current + '"]'); if (o) o.textContent = t.value || 'Untitled manuscript'; }
      if (g === 'threads' || t.getAttribute('data-k') === 'objective') [].forEach.call(root.querySelectorAll('[data-ph]'), function (x) { x.placeholder = lensPh(x.getAttribute('data-ph')); });
    }
    if (b && f) { bdata(b)[f] = t.value; if (f !== 'text' && f !== 'at' && f !== 'where') { var card = root.querySelector('#b-' + b + ' .ws-tog[data-tog="lens-' + b + '"]'); if (card && !card.querySelector('.ws-tog__dot')) card.insertAdjacentHTML('beforeend', '<i class="ws-tog__dot"></i>'); } }
    refresh(); queueSave();
  });
  root.addEventListener('change', function (e) {
    if (e.target.id === 'ws-proj') { store.current = e.target.value; P = store.projects[store.current]; persist(); render(); }
    if (e.target.id === 'ws-file' && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ''; }
  });
  root.addEventListener('click', function (e) {
    var t = e.target.closest('button,a'); if (!t || !root.contains(t)) { closeMenus(); return; }
    var act = t.getAttribute('data-act');
    if (!t.closest('.ws-menu') && act !== 'projmenu' && act !== 'expmenu') closeMenus();
    if (t.hasAttribute('data-mode') && t.tagName === 'BUTTON') { P.mode = t.getAttribute('data-mode'); hydrate(); queueSave(); return; }
    if (t.hasAttribute('data-tog')) {
      var pane = root.querySelector('#' + t.getAttribute('data-tog')), open = pane.hidden; pane.hidden = !open; t.setAttribute('aria-expanded', String(open));
      if (open) [].forEach.call(pane.querySelectorAll('textarea'), grow); return;
    }
    if (t.hasAttribute('data-status')) {
      var bid = t.getAttribute('data-b'), st = t.getAttribute('data-status'), d = bdata(bid); d.status = d.status === st ? '' : st;
      [].forEach.call(t.parentNode.children, function (c) { c.setAttribute('aria-checked', String(c.getAttribute('data-status') === d.status)); });
      root.querySelector('#b-' + bid).setAttribute('data-status', d.status || ''); queueSave(); return;
    }
    if (t.hasAttribute('data-focus')) { openFocus(+t.getAttribute('data-focus')); return; }
    if (t.hasAttribute('data-tab')) { tab(t.getAttribute('data-tab')); return; }
    var href = t.getAttribute('href');
    if (href && href.charAt(0) === '#' && href.length > 1) {
      var tgt = root.querySelector(href); if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior: 'smooth', block: href.indexOf('#b-') === 0 ? 'center' : 'start' }); tgt.classList.add('is-flash'); setTimeout(function () { tgt.classList.remove('is-flash'); }, 1600); var ta = tgt.querySelector && tgt.querySelector('.ws-beat__text'); if (ta) setTimeout(function () { ta.focus({ preventScroll: true }); }, 500); }
      return;
    }
    switch (act) {
      case 'projmenu': toggleMenu('#ws-projmenu', t); break;
      case 'expmenu': toggleMenu('#ws-expmenu', t); break;
      case 'new': closeMenus(); modal({ title: 'New manuscript', input: '', ok: 'Create', onOk: function (v) { var p = blankProject(v || 'Untitled manuscript'); store.projects[p.id] = p; store.current = p.id; P = p; persist(); render(); toast('Started a fresh beat sheet.'); } }); break;
      case 'rename': closeMenus(); modal({ title: 'Rename manuscript', input: P.meta.title, ok: 'Rename', onOk: function (v) { P.meta.title = v || 'Untitled manuscript'; persist(); render(); } }); break;
      case 'dupe': closeMenus(); var c = JSON.parse(JSON.stringify(P)), np = blankProject(); c.id = np.id; c.meta.title = (P.meta.title || 'Untitled') + ' (copy)'; store.projects[c.id] = c; store.current = c.id; P = c; persist(); render(); toast('Duplicated. You’re now editing the copy.'); break;
      case 'import': closeMenus(); root.querySelector('#ws-file').click(); break;
      case 'delete': closeMenus(); modal({ title: 'Delete “' + (P.meta.title || 'Untitled') + '”?', body: 'This removes the manuscript and all its beats from this browser. Download a backup first if you might want it later.', ok: 'Delete', danger: true, onOk: function () {
        delete store.projects[store.current]; var ks = Object.keys(store.projects); if (!ks.length) { var p = blankProject(); store.projects[p.id] = p; ks = [p.id]; } store.current = ks[0]; P = store.projects[ks[0]]; persist(); render(); toast('Deleted.'); } }); break;
      case 'print': closeMenus(); doPrint(); break;
      case 'word': closeMenus(); download(docHTML(true), 'application/msword', fname('doc')); toast('Downloaded a Word document.'); break;
      case 'gdoc': closeMenus(); copyRich(); break;
      case 'backup': closeMenus(); download(JSON.stringify({ app: 'storymetrics-worksheet', v: 1, exported: new Date().toISOString(), projects: store.projects }, null, 1), 'application/json', 'Storymetrics worksheet backup ' + new Date().toISOString().slice(0, 10) + '.json'); toast('Backup downloaded. Restore it from the ⋯ menu on any device.'); break;
      case 'focus0': var first = 0; for (var i = 0; i < SM.beats.length; i++) if (!filled(SM.beats[i].id)) { first = i; break; } openFocus(first); break;
      case 'closefocus': closeFocus(); break;
      case 'fprev': openFocus(focusIdx - 1); break;
      case 'fnext': if (focusIdx < SM.beats.length - 1) openFocus(focusIdx + 1); else closeFocus(); break;
      case 'copysyn': copyText(synopsisText(), 'Synopsis copied.'); break;
    }
  });
  root.addEventListener('focusout', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-b') && currentTab) { clearTimeout(root.__tt); root.__tt = setTimeout(function () { tab(currentTab); }, 200); } });
  document.addEventListener('keydown', function (e) {
    var fo = root.querySelector('#ws-focus');
    if (fo && !fo.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeFocus(); }
      if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); if (focusIdx < SM.beats.length - 1) openFocus(focusIdx + 1); }
      if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); if (focusIdx > 0) openFocus(focusIdx - 1); }
    } else if (e.key === 'Escape') closeMenus();
  });
  document.addEventListener('click', function (e) { if (!root.contains(e.target)) closeMenus(); });
  window.addEventListener('storage', function (e) { if (e.key === KEY && document.activeElement && !root.contains(document.activeElement)) { load(); render(); } });

  /* spine scroll-spy */
  function spy() {
    var bands = root.querySelectorAll('.smx-spine__band,.ws-mini a'), best = null, y = window.innerHeight * .35;
    SM.postures.forEach(function (p) { var el = root.querySelector('#p-' + p.id); if (el) { var r = el.getBoundingClientRect(); if (r.top < y && r.bottom > y) best = p.id; } });
    [].forEach.call(bands, function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === best); });
  }
  window.addEventListener('scroll', function () { if (!spy.t) spy.t = requestAnimationFrame(function () { spy.t = 0; spy(); }); }, { passive: true });

  load(); render();
})(SMX, SMXUI);
