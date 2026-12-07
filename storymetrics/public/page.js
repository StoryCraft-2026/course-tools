// Renders the public Storymetrics beat sheet page as static HTML (so search engines read the text).
// Used by build.js. All visible copy lives here or in content.json.
const fs = require('fs'), path = require('path');
const C = require('./content.json');

const LINKS = {
  lab: '/novel-lab',
  call: '/novel-lab#section-1795700000014',
  form: '#get-the-beat-sheet'
};

function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'); }
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const typeNames = { MB: 'Major Beat', SB: 'Sector Beat', RB: 'Resonance Beat', PV: 'Pivot' };
const postureById = id => C.postures.find(p => p.id === id);

// Reuse the members' icon set and spine drawing.
const SMX = Object.assign({}, C, { slug, esc, md, typeNames, postureById, beatById: id => C.beats.find(b => b.id === id),
  glossary: C.glossary.concat(C.postures.map(p => ({ t: p.name, a: [p.short], d: p.summary, k: p.label + ' · ' + p.range, posture: p.id }))) });
const UI = new Function('SMX', fs.readFileSync(path.join(__dirname, '..', 'src', 'shared.js'), 'utf8') + ';return SMXUI')(SMX);
const badge = UI.badge, GLYPH = UI.GLYPH;
// Icons and the spine are drawn in the browser by beat-sheet.js, keeping the Kajabi blocks small.
const icon = id => '<span class="smx-ic" data-ico="' + id + '"></span>';

const btn = (href, label, cls) => '<a class="bs-btn ' + (cls || '') + '" href="' + href + '">' + label + '</a>';
const ARROW = '<svg class="bs-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"/></svg>';
const SEARCH = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>';
const DL = '<svg class="bs-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>';

/* ---------- Section 1: hero, glance, what is a beat sheet, how to read ---------- */
function hero() {
  return '<header class="bs-hero" id="top"><div class="bs-wrap">' +
    '<p class="bs-hero__eb">Free for novelists · Storymetrics<sup>™</sup></p>' +
    '<h1>The Storymetrics Beat Sheet</h1><p class="bs-hero__sub">20 story beats, four acts, and the protagonist who changes along the way</p>' +
    '<p class="bs-hero__lede" data-gloss>Most beat sheets track what happens. This one also tracks who your protagonist is <em>being</em> when it happens, from the Sleeper in the Status Quo to the Storyteller on the last page. Use it to outline a new book, to find your footing mid-draft, or to see why a draft has stalled.</p>' +
    '<div class="bs-hero__cta">' + btn(LINKS.form, 'Get the printable beat sheet ' + DL, 'bs-btn--gold') +
    '<button type="button" class="bs-btn bs-btn--ghost" data-search>' + SEARCH + 'Find a beat or term <kbd>/</kbd></button></div>' +
    '<ol class="bs-proc" aria-label="The thirteen archetypal postures, in order">' +
    C.postures.map((p, i) => '<li style="--pc:' + p.color + ';--i:' + i + '"><a href="#p-' + p.id + '" title="' + esc(p.label + ' · ' + p.range) + '"><span class="bs-proc__m">' + icon(p.id) + '</span><span class="bs-proc__n">' + esc(p.short) + '</span></a></li>').join('') +
    '</ol></div></header>';
}

function nav() {
  return '<nav class="bs-nav" aria-label="Beat sheet sections"><div class="bs-nav__in">' +
    '<a class="bs-nav__brand" href="#top">' + GLYPH.star + '<span>Storymetrics Beat Sheet</span></a>' +
    '<div class="bs-nav__links">' + C.acts.map(a => '<a href="#act-' + a.n + '" data-act="' + a.n + '">Act ' + a.roman + '<span> · ' + esc(a.name) + '</span></a>').join('') +
    '<a href="#glossary">Glossary</a></div>' +
    '<button type="button" class="bs-nav__search" data-search aria-label="Search the beat sheet">' + SEARCH + '<span>Search</span><kbd>/</kbd></button>' +
    '<a class="bs-btn bs-btn--gold bs-btn--sm" href="' + LINKS.form + '">Free PDF</a>' +
    '</div><div class="bs-nav__bar" aria-hidden="true">' + C.postures.map(p => '<i style="--pc:' + p.color + ';flex:' + (p.to - p.from + 1) + '" data-posture="' + p.id + '"></i>').join('') + '</div></nav>';
}

function glance() {
  return '<section class="bs-sec bs-glance" id="at-a-glance"><div class="bs-wrap">' +
    '<div class="bs-head"><p class="smx-eyebrow">At a glance</p><h2>The whole story on one line</h2>' +
    '<p class="bs-sub" data-gloss>Four acts. Thirteen archetypal postures, each in its own color. Twenty key beats, with the six Major Beats marked in gold. Hover a marker to see its name, or click to jump to it.</p></div>' +
    '<div class="bs-spinecard" data-spine></div>' +
    '<ul class="bs-legend">' + C.designations.map(d => '<li>' + badge(d.code) + '<span data-gloss data-gloss-skip="' + slug(d.name) + '">' + esc(d.def) + '</span></li>').join('') + '</ul>' +
    '</div></section>';
}

function whatIs() {
  const rows = [
    ['Where it comes from', 'Joseph Campbell’s monomyth, shaped into twelve stages for writers by Christopher Vogler', 'Blake Snyder’s screenwriting method, later adapted for novels', 'Built for novelists by story strategist Luca Ceccarelli at StoryCraft Academy'],
    ['Shape', '12 stages across three acts', '15 beats across three acts', '20 key beats across four acts'],
    ['What it follows', 'The hero’s departure, ordeal and return', 'Plot turns and pacing', 'Plot turns <em>and</em> the protagonist’s inner posture, through thirteen archetypes'],
    ['The opposition', 'Threshold guardians and a shadow figure', 'Rising pressure on the hero', 'A Shadow Arc that grows from ambient pressure to the force at the root of the conflict']
  ];
  return '<section class="bs-sec bs-what" id="what-is-a-beat-sheet"><div class="bs-wrap bs-two">' +
    '<div><p class="smx-eyebrow">Start here</p><h2>What is a beat sheet?</h2>' +
    '<p>A beat sheet is a map of the turning points a story moves through, placed roughly where they tend to land in a book. A <strong>beat</strong> is a moment that changes something: what your protagonist wants, what they know, or what it will cost them.</p>' +
    '<p>If you’ve used the Hero’s Journey or Save the Cat, a lot of this will feel familiar. The difference is what Storymetrics pays attention to between the beats. Each stretch of the story has an <strong>archetypal posture</strong>, the stance your protagonist takes toward the conflict at that point, so you can see the inner change and the outer plot move together.</p>' +
    '<p>Writers use it three ways: to outline before drafting, to orient themselves while drafting by the seat of their pants, and to diagnose a finished draft that isn’t working yet.</p></div>' +
    '<div class="bs-cmp" role="region" aria-label="Storymetrics compared with the Hero’s Journey and Save the Cat" tabindex="0"><table><thead><tr><th></th><th>Hero’s Journey</th><th>Save the Cat</th><th class="is-us">Storymetrics</th></tr></thead><tbody>' +
    rows.map(r => '<tr><th scope="row">' + r[0] + '</th><td data-label="Hero’s Journey"><span>' + r[1] + '</span></td><td data-label="Save the Cat"><span>' + r[2] + '</span></td><td class="is-us" data-label="Storymetrics"><span>' + r[3] + '</span></td></tr>').join('') +
    '</tbody></table></div>' +
    '</div></section>';
}

function howTo() {
  return '<section class="bs-sec bs-howto" id="how-to-use"><div class="bs-wrap">' +
    '<div class="bs-head"><p class="smx-eyebrow">How to use it</p><h2>A map, not a formula</h2></div>' +
    '<ol class="bs-steps" data-gloss>' + C.howTo.map((t, i) => '<li><span class="bs-steps__n">' + (i + 1) + '</span><p>' + md(t) + '</p></li>').join('') + '</ol>' +
    '</div></section>';
}

/* ---------- Acts ---------- */
function beatRow(b) {
  const p = postureById(b.posture), mb = b.type === 'MB';
  return '<li class="bs-beat' + (mb ? ' bs-beat--mb' : '') + '" id="b-' + b.id + '" style="--pc:' + p.color + '">' +
    '<div class="bs-beat__pos"><span>' + esc(b.pos) + '</span></div>' +
    '<div class="bs-beat__body"><div class="bs-beat__top"><h3>' + esc(b.name) + '</h3>' + badge(b.type) +
    (mb && b.fnLabel ? '<span class="bs-beat__fl">' + esc(b.fnLabel) + '</span>' : '') + '</div>' +
    '<p class="bs-beat__fn" data-gloss data-gloss-skip="' + slug(b.name) + '">' + md(b.fn) + '</p>' +
    '<p class="bs-beat__q"><span>Ask yourself</span>' + md(b.prompt) + '</p></div></li>';
}

function postureBlock(p) {
  const beats = C.beats.filter(b => b.posture === p.id);
  return '<div class="bs-pos" id="p-' + p.id + '" style="--pc:' + p.color + '" data-posture="' + p.id + '">' +
    '<div class="bs-pos__card"><span class="bs-pos__ico">' + icon(p.id) + '</span><div>' +
    '<p class="bs-pos__k">' + esc(p.label) + ' · ' + esc(p.range) + '</p>' +
    '<h3 class="bs-pos__name">' + esc(p.name) + (p.aka ? ' <span>(' + esc(p.aka) + ')</span>' : '') + '</h3>' +
    '<p class="bs-pos__sum" data-gloss data-gloss-skip="' + slug(p.name) + '">' + esc(p.summary) + '</p></div></div>' +
    '<ol class="bs-beats">' + beats.map(beatRow).join('') + '</ol></div>';
}

function act(a) {
  const ps = C.postures.filter(p => p.act === a.n);
  return '<section class="bs-sec bs-act" id="act-' + a.n + '" data-act="' + a.n + '"><div class="bs-wrap">' +
    '<div class="bs-act__head"><span class="bs-act__num" aria-hidden="true">' + a.roman + '</span><div>' +
    '<p class="smx-eyebrow">Act ' + a.roman + ' · ' + esc(a.range) + '</p><h2>' + esc(a.name) + '</h2>' +
    '<p class="bs-act__mv">' + esc(a.movement) + '</p>' +
    '<p class="bs-act__ov" data-gloss>' + esc(a.overview) + '</p></div></div>' +
    ps.map(postureBlock).join('') +
    '</div></section>';
}

/* ---------- Form section heading (sits above the native Kajabi form) ---------- */
function formIntro() {
  return '<div class="bs-form" id="get-the-beat-sheet"><div class="bs-form__art" aria-hidden="true">' +
    '<div class="bs-sheet"><div class="bs-sheet__h"><i></i><b></b></div>' + C.beats.slice(0, 9).map(b => '<div class="bs-sheet__r' + (b.type === 'MB' ? ' is-mb' : '') + '"><span>' + esc(b.pos) + '</span><em>' + esc(b.name) + '</em><u></u></div>').join('') + '</div></div>' +
    '<div class="bs-form__copy"><p class="smx-eyebrow">Free printable</p><h2>Take the beat sheet to your desk</h2>' +
    '<p>A clean, printable PDF of all twenty beats, color-coded by posture, with the prompt for each beat and room to write your own. Tell us where to send it.</p></div></div>';
}

/* ---------- Section 4: go deeper, glossary, FAQ ---------- */
function deeper() {
  const items = [
    ['The full posture breakdowns', 'What each of the thirteen postures looks like in the Outer Journey, the Inner Journey, the Shadow Arc and the Agency Arc, with the questions to ask at each turn.'],
    ['The Braided Trifecta', 'How the plot, your protagonist’s transformation and the opposition braid together, and how to keep all three threads pulling at once.'],
    ['The interactive worksheet', 'Fill in your beats online, see where they land in your word count, and switch to diagnose mode to find where a draft drifts.'],
    ['Weekly classes and a cohort', 'Luca teaches Storymetrics live, alongside craft classes and sessions with a literary agent, with a small group of writers drafting beside you.']
  ];
  return '<section class="bs-sec bs-deep" id="go-deeper"><div class="bs-wrap">' +
    '<div class="bs-deep__in"><div class="bs-deep__copy"><p class="smx-eyebrow">This is the map. The Lab is the journey.</p>' +
    '<h2>Write the whole book, beat by beat</h2>' +
    '<p>This page gives you the beats and a one-line look at each posture. Inside the <strong>Storymetrics Six-Month Novel Lab</strong>, you learn the full method from the person who built it, and you leave with a complete draft.</p>' +
    '<div class="bs-deep__cta">' + btn(LINKS.lab, 'See the Novel Lab ' + ARROW, 'bs-btn--gold') + btn(LINKS.call, 'Book a free discovery call', 'bs-btn--ghost') + '</div></div>' +
    '<ul class="bs-deep__list">' + items.map((it, i) => '<li style="--i:' + i + '"><span class="bs-lock" aria-hidden="true"><svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="8.5" rx="1.6"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg></span><div><h3>' + it[0] + '</h3><p>' + it[1] + '</p></div></li>').join('') + '</ul></div>' +
    '</div></section>';
}

function glossary(part) {
  const groups = {};
  C.glossary.forEach(g => { const k = /^Beat ·/.test(g.k) ? 'Beats' : g.k; (groups[k] = groups[k] || []).push(g); });
  groups['Archetypal postures'] = C.postures.map(p => ({ t: p.name, d: p.summary, k: p.label + ' · ' + p.range, posture: p.id }));
  const order = ['Framework', 'Beat designation', 'Outer Journey', 'Inner Journey', 'Shadow Arc', 'Diagnostic', 'Archetypal postures'];
  const keys = order.filter(k => groups[k]), cut = keys.indexOf('Archetypal postures');
  const mine = part === 1 ? keys.slice(0, cut) : keys.slice(cut);
  return (part === 1 ? '<section class="bs-sec bs-gloss" id="glossary"><div class="bs-wrap">' +
    '<div class="bs-head bs-head--row"><div><p class="smx-eyebrow">Glossary</p><h2>Every term, defined</h2></div>' +
    '<label class="bs-gloss__filter">' + SEARCH + '<input type="search" placeholder="Filter terms" aria-label="Filter the glossary" data-gfilter></label></div>'
    : '<section class="bs-sec bs-gloss bs-gloss--more"><div class="bs-wrap">') +
    mine.map(k => '<div class="bs-gloss__grp" data-ggroup><h3>' + esc(k) + '</h3><dl>' +
      groups[k].map(g => '<div id="g-' + slug(g.t) + '" data-gitem' + (g.posture ? ' style="--pc:' + postureById(g.posture).color + '" class="is-posture"' : '') + '><dt>' + (g.posture ? '<span class="bs-gloss__ico">' + icon(g.posture) + '</span>' : '') + esc(g.t) + (/^Beat ·|·/.test(g.k) && k !== 'Framework' ? ' <small>' + esc(g.k.replace(/^Beat · /, '')) + '</small>' : '') + '</dt><dd>' + esc(g.d) + '</dd></div>').join('') +
      '</dl></div>').join('') +
    (part === 2 ? '<p class="bs-gloss__none" hidden>No terms match that filter.</p>' : '') +
    '</div></section>';
}

const FAQ = [
  ['What is a beat sheet?', 'A beat sheet is a list of the major turning points in a story, in order, with a rough idea of where each one lands. It helps you see the shape of a book before you write it, or check the shape of one you’ve already drafted.'],
  ['What is the Storymetrics beat sheet?', 'It’s the free introduction to Storymetrics, a story-structure method for novelists created by story strategist Luca Ceccarelli at StoryCraft Academy. It maps twenty key beats across four acts (Disruption, Exploration, Confrontation and Integration) and pairs each stretch of the story with one of thirteen archetypal postures, so you can track your protagonist’s inner change alongside the plot.'],
  ['How is it different from Save the Cat or the Hero’s Journey?', 'All three describe turning points, and many of the beats will look familiar. Storymetrics uses four acts instead of three, marks six Major Beats as the load-bearing hinges of the story, and follows the protagonist’s posture toward the conflict at every point, from the Sleeper in the Status Quo to the Storyteller at the end. It also tracks how the opposition grows across the book.'],
  ['Do my beats have to land at those exact percentages?', 'No. The percentages are approximate positions based on how stories tend to move. What a beat does matters more than where it falls, so treat the numbers as a guide for pacing, not a rule.'],
  ['I don’t outline. Is this still useful?', 'Yes. Many writers who draft by the seat of their pants use it for orientation, or free-write toward the next milestone. Others use it only when revising, to find where a draft lost momentum.'],
  ['What is an archetypal posture?', 'It’s the stance your protagonist takes toward the central conflict during a stretch of the story, such as the Skeptic resisting the call or the Warrior taking the fight head on. Postures change as the story moves, and the Sector Beats are the moments that push the protagonist from one posture to the next.'],
  ['Is the printable beat sheet really free?', 'Yes. Enter your name and email in the form on this page and we’ll send you the PDF.'],
  ['Where can I learn the full Storymetrics method?', 'In the Storymetrics Six-Month Novel Lab, a small cohort where Luca teaches the full method while you draft your novel. You can also book a free discovery call to see whether it fits where you are with your book.']
];

function faq() {
  return '<section class="bs-sec bs-faq" id="faq"><div class="bs-wrap bs-wrap--narrow">' +
    '<div class="bs-head"><p class="smx-eyebrow">Questions writers ask</p><h2>Beat sheet FAQ</h2></div>' +
    FAQ.map(q => '<details class="bs-faq__i"><summary><h3>' + esc(q[0]) + '</h3><i aria-hidden="true"></i></summary><p>' + esc(q[1]) + '</p></details>').join('') +
    '</div></section>';
}

function closing() {
  return '<section class="bs-close"><div class="bs-wrap"><span class="bs-close__ico" aria-hidden="true">' + icon('storyteller') + '</span>' +
    '<p class="bs-close__coda">The Sleeper is unconsciously governed by a narrative.<br>The Storyteller has acquired the capacity to participate consciously in its authorship.</p>' +
    '<div class="bs-close__cta">' + btn(LINKS.form, 'Get the printable beat sheet ' + DL, 'bs-btn--gold') + btn(LINKS.lab, 'Explore the Novel Lab ' + ARROW, 'bs-btn--ghost') + '</div>' +
    '<p class="bs-close__fine">Storymetrics<sup>™</sup> and Story Clock<sup>™</sup> · © StoryCraft Academy, Inc.</p></div></section>' +
    '<script type="application/ld+json">' + JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }))
    }).replace(/</g, '\\u003c') + '</script>';
}

const wrap = html => '<div class="smx bs">' + html + '</div>';

module.exports = {
  // Each entry becomes one Kajabi section; each string in it one Custom Code block (kept under ~18KB).
  sections: {
    top: [wrap(hero() + nav()), wrap(glance() + whatIs() + howTo())],
    acts: C.acts.map(a => wrap(act(a))),
    formIntro: ['<div class="smx bs bs--dark">' + formIntro() + '</div>'],
    bottom: [wrap(deeper()), wrap(glossary(1)), wrap(glossary(2)), wrap(faq() + closing())]
  },
  SMX, LINKS
};
