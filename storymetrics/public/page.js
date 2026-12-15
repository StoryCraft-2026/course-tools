// Renders the public Storymetrics beat sheet page as static HTML (so search engines read the text).
// Used by build.js. All visible copy lives here or in content.json.
// The beats are shown by name only: what each beat does and its prompt are taught in the Novel Lab
// (later, a Pro membership). Change LINKS.unlock to point the locked panels somewhere else.
const fs = require('fs'), path = require('path');
const C = require('./content.json');

const LINKS = {
  lab: '/novel-lab',
  unlock: '/novel-lab',
  call: '/novel-lab#section-1795700000014',
  form: '#get-the-guide',
  workshops: '/booking',
  library: '/library-browse'
};
const IMG = {
  logoDark: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/b8e3-c671-fff0-8d47-f331457eec14_Storymetrics_logo_-_for_dark_backgrounds.png',
  logoLight: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/b55e0aa-5cc7-13e-fa5-67c4a0686f67_Storymetrics_logo_-_for_light_backgrounds.png',
  clock: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/cfb2aa0-aa71-7af2-e008-d5f752cee175_Storymetrics_Story_Clock_2027_3_clean.png',
  clockTrans: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/8b7173f-e46-e11c-180d-d4f683f0e6e_Storymetrics_Story_Clock_2027_3_clean_trans.png',
  scaLogo: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/d6cac35-a2d1-186d-4861-b2b25f42a0e_Stroycraft_Academy_logo_FULL_COLOR_REV_updated.png'
};
const PAGE_URL = 'https://www.storycraftacademy.org/storymetrics-beat-sheet';

function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'); }
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const typeNames = { MB: 'Major Beat', SB: 'Sector Beat', RB: 'Resonance Beat', PV: 'Pivot', GT: 'Gate', FT: 'First Test', END: 'Story End' };
const postureById = id => C.postures.find(p => p.id === id);

// Reuse the members' icon set and hover-definition engine.
const SMX = Object.assign({}, C, { slug, esc, md, typeNames, postureById, beatById: id => C.beats.find(b => b.id === id),
  glossary: C.glossary.concat(C.postures.map(p => ({ t: p.name, a: [p.short], d: p.summary, k: p.label + ' · ' + p.range, posture: p.id }))) });
// Icons are drawn in the browser by beat-sheet.js, keeping the Kajabi blocks small.
const icon = id => '<span class="smx-ic" data-ico="' + id + '"></span>';

const btn = (href, label, cls) => '<a class="bs-btn ' + (cls || '') + '" href="' + href + '">' + label + '</a>';
const ARROW = '<svg class="bs-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"/></svg>';
const SEARCH = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>';
const DL = '<svg class="bs-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>';
const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>';
const LOCK = '<svg class="bs-lockico" viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/><circle cx="10" cy="13.1" r="1.1" class="f"/></svg>';
const ZOOM = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4M8.5 6v5M6 8.5h5"/></svg>';

function badge(type) {
  if (!type || type === 'END') return '';
  return '<span class="smx-badge smx-badge--' + type + '" data-nogloss>' + (type === 'MB' ? STAR : '') + esc(typeNames[type]) + '</span>';
}

/* ---------- Hero + fixed nav ---------- */
function hero() {
  const ticks = Array.from({ length: 13 }, (_, i) => i).map(i => {
    const a = (i / 13) * Math.PI * 2 - Math.PI / 2, x1 = 200 + Math.cos(a) * 178, y1 = 200 + Math.sin(a) * 178, x2 = 200 + Math.cos(a) * 196, y2 = 200 + Math.sin(a) * 196;
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
  }).join('');
  return '<header class="bs-hero" id="top"><div class="bs-hero__sky" aria-hidden="true"></div>' +
    '<svg class="bs-hero__clock" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196"/><circle cx="200" cy="200" r="150" class="d"/><g>' + ticks + '</g>' +
    '<path d="M200 4v392M4 200h392" class="d"/></svg>' +
    '<div class="bs-wrap">' +
    '<img class="bs-hero__logo" src="' + IMG.logoDark + '" alt="Storymetrics" width="300" height="141" loading="eager">' +
    '<p class="bs-hero__eb">Story structure for novelists · Free guide</p>' +
    '<h1>The Storymetrics Beat Sheet</h1>' +
    '<p class="bs-hero__sub">Four acts, thirteen archetypal postures, and the Story Clock: a way to plot your novel that follows who your protagonist is <em>becoming</em>.</p>' +
    '<p class="bs-hero__lede" data-gloss>Most beat sheets track what happens. Storymetrics also tracks the stance your protagonist takes toward the conflict as it happens, from the Sleeper in the Status Quo to the Storyteller on the last page. Use it to outline a new book, to find your footing mid-draft, or to see why a draft has stalled.</p>' +
    '<div class="bs-hero__cta">' + btn(LINKS.form, 'Get the free Story Clock ' + DL, 'bs-btn--gold') +
    '<button type="button" class="bs-btn bs-btn--ghost" data-search>' + SEARCH + 'Find a posture or term <kbd>/</kbd></button></div>' +
    '<ol class="bs-proc" aria-label="The thirteen archetypal postures, in order">' +
    C.postures.map((p, i) => '<li style="--pc:' + p.color + ';--i:' + i + '"><a href="#p-' + p.id + '" title="' + esc(p.label + ' · ' + p.range) + '"><span class="bs-proc__k">' + esc(p.num || '·') + '</span><span class="bs-proc__m">' + icon(p.id) + '</span><span class="bs-proc__n">' + esc(p.short) + '</span></a></li>').join('') +
    '</ol></div></header>';
}

function nav() {
  return '<nav class="bs-nav" aria-label="Beat sheet sections"><div class="bs-nav__in">' +
    '<a class="bs-nav__brand" href="#top">' + STAR + '<span>Storymetrics</span></a>' +
    '<div class="bs-nav__links">' + C.acts.map(a => '<a href="#act-' + a.n + '" data-act="' + a.n + '">Act ' + a.roman + '<span> · ' + esc(a.name) + '</span></a>').join('') +
    '<a href="#story-clock" data-act="clock">Story Clock</a><a href="#glossary">Glossary</a></div>' +
    '<button type="button" class="bs-nav__search" data-search aria-label="Search the beat sheet">' + SEARCH + '<span>Search</span><kbd>/</kbd></button>' +
    '<a class="bs-btn bs-btn--gold bs-btn--sm" href="' + LINKS.form + '">Free PDF</a>' +
    '</div><div class="bs-nav__bar" aria-hidden="true">' + C.postures.map(p => '<i style="--pc:' + p.color + ';flex:' + (p.to - p.from + 1) + '" data-posture="' + p.id + '"></i>').join('') + '</div></nav>';
}

/* ---------- The four acts at a glance (static text + a drawn timeline) ---------- */
function flow() {
  return '<section class="bs-sec bs-flow" id="four-acts"><div class="bs-wrap">' +
    '<div class="bs-head bs-head--c"><p class="smx-eyebrow">At a glance</p><h2>The shape of a story in four acts</h2>' +
    '<p class="bs-sub" data-gloss>Storymetrics divides a novel into four acts and twelve Sectors, with the Status Quo before them. Each stretch carries an archetypal posture. The Major Beats are the hinges between them, and five sequences carry the story through its biggest turns.</p></div>' +
    '<ol class="bs-flow__acts">' + C.acts.map(a => {
      const ps = C.postures.filter(p => p.act === a.n);
      return '<li style="--i:' + (a.n - 1) + '"><a href="#act-' + a.n + '"><span class="bs-flow__num" aria-hidden="true">' + a.roman + '</span>' +
        '<span class="bs-flow__k">Act ' + a.roman + ' · ' + esc(a.range) + '</span><h3>' + esc(a.name) + '</h3><p>' + esc(a.movement) + '</p>' +
        '<span class="bs-flow__ps">' + ps.map(p => '<i style="--pc:' + p.color + '" title="' + esc(p.name) + '">' + icon(p.id) + '</i>').join('') + '</span></a></li>';
    }).join('') + '</ol>' +
    '<div class="bs-track" data-track role="img" aria-label="Timeline of a novel from 0 to 100 percent: four acts, thirteen archetypal postures, the Major Beats and the five sequences: Activation, Commitment, Escalation, Collapse and Convergence."></div>' +
    '<ul class="bs-legend">' + ['MB', 'SB', 'RB', 'PV', 'GT', 'FT'].map(c => { const d = C.designations.find(x => x.code === c); return '<li>' + badge(c) + '<span>' + esc(d.def) + '</span></li>'; }).join('') + '</ul>' +
    '</div></section>';
}

/* ---------- What is a beat sheet + comparison ---------- */
function whatIs() {
  const rows = [
    ['Where it comes from', 'Joseph Campbell’s monomyth, shaped into twelve stages for writers by Christopher Vogler', 'Blake Snyder’s screenwriting method, later adapted for novels', 'Built for novelists by story strategist Luca Ceccarelli at StoryCraft Academy'],
    ['Shape', '12 stages across three acts', '15 beats across three acts', 'Four acts, twelve Sectors and the Status Quo, mapped on the Story Clock'],
    ['What it follows', 'The hero’s departure, ordeal and return', 'Plot turns and pacing', 'Plot turns <em>and</em> the protagonist’s inner posture, through thirteen archetypes'],
    ['The opposition', 'Threshold guardians and a shadow figure', 'Rising pressure on the hero', 'A Shadow Arc that grows from ambient pressure to the force at the root of the conflict']
  ];
  return '<section class="bs-sec bs-what" id="what-is-a-beat-sheet"><div class="bs-wrap bs-two">' +
    '<div><p class="smx-eyebrow">Start here</p><h2>What is a beat sheet, and what are story beats?</h2>' +
    '<p>A beat sheet is a map of the turning points a story moves through, placed roughly where they tend to land in a book. A <strong>story beat</strong> is a moment that changes something: what your protagonist wants, what they know, or what it will cost them.</p>' +
    '<p>If you’ve used the Hero’s Journey or Save the Cat, a lot of this will feel familiar. The difference is what Storymetrics pays attention to between the beats. Each stretch of the story has an <strong>archetypal posture</strong>, the stance your protagonist takes toward the conflict at that point, so you can see the inner change and the outer plot move together.</p>' +
    '<p>Writers use it three ways: to outline a novel before drafting, to orient themselves while drafting by the seat of their pants, and to diagnose a finished draft that isn’t working yet.</p></div>' +
    '<div class="bs-cmp" role="region" aria-label="Storymetrics compared with the Hero’s Journey and Save the Cat" tabindex="0"><table><thead><tr><th></th><th>Hero’s Journey</th><th>Save the Cat</th><th class="is-us">Storymetrics</th></tr></thead><tbody>' +
    rows.map(r => '<tr><th scope="row">' + r[0] + '</th><td data-label="Hero’s Journey"><span>' + r[1] + '</span></td><td data-label="Save the Cat"><span>' + r[2] + '</span></td><td class="is-us" data-label="Storymetrics"><span>' + r[3] + '</span></td></tr>').join('') +
    '</tbody></table></div>' +
    '</div></section>';
}

/* ---------- The Story Clock primer ---------- */
function clock() {
  return '<section class="bs-sec bs-clock" id="story-clock"><div class="bs-wrap">' +
    '<div class="bs-head bs-head--c"><p class="smx-eyebrow">The Story Clock<sup>™</sup></p><h2>Acts, Sectors and key beats in a single view</h2>' +
    '<p class="bs-sub">The Story Clock draws the whole journey as a circle, reading clockwise from Story Start at twelve o’clock. Every Act, Sector and archetypal posture sits on one dial, with the Major Beats marked by stars.</p></div>' +
    '<figure class="bs-clock__fig"><button type="button" class="bs-clock__zoom" data-zoom aria-label="Enlarge the Story Clock">' +
    '<img src="' + IMG.clock + '" alt="The Storymetrics Story Clock: a circular story structure diagram reading clockwise from Story Start. Act I Disruption (0 to 25%), Act II Exploration (26 to 50%), Act III Confrontation (51 to 75%) and Act IV Integration (76 to 100%) surround thirteen Sectors with their archetypal postures, from the Sleeper in the Status Quo through the Skeptic, Orphan, Wanderer, Initiate, Seeker, Warrior, Shadowdancer, Sophomore, Seer, Ascendant and Wayfinder to the Storyteller, with Major Beats such as the Inciting Event, Crossing the Threshold, Point of No Return, All Is Lost, Ultimate Crisis and Climax." width="3386" height="2345" loading="lazy" decoding="async">' +
    '<span class="bs-clock__hint">' + ZOOM + 'Click to enlarge</span></button>' +
    '<figcaption>© StoryCraft Academy, Inc. · Storymetrics<sup>™</sup> · Story Clock<sup>™</sup> · Luca Ceccarelli</figcaption></figure>' +
    '<h3 class="bs-clock__h">How to read the Story Clock</h3>' +
    '<ul class="bs-clock__key">' + C.clockLegend.map((l, i) => '<li class="bs-key bs-key--' + l.k + (l.locked ? ' is-locked' : '') + '" style="--i:' + i + '"><span class="bs-key__sw" aria-hidden="true">' + (l.k === 'major' ? STAR : '') + '</span><div><h4>' + esc(l.t) + (l.locked ? ' <span class="bs-key__lk">' + LOCK + 'Novel Lab</span>' : '') + '</h4><p>' + esc(l.d) + '</p></div></li>').join('') + '</ul>' +
    '<p class="bs-clock__note">Gates, First Tests, Pivots and the five sequences are taught inside the <a href="' + LINKS.lab + '">Storymetrics Novel Lab</a>. ' +
    '<a class="bs-clock__get" href="' + LINKS.form + '">Get the printable Story Clock ' + DL + '</a></p>' +
    '</div></section>';
}

/* ---------- How to use it ---------- */
function howTo() {
  return '<section class="bs-sec bs-howto" id="how-to-use"><div class="bs-wrap">' +
    '<div class="bs-head"><p class="smx-eyebrow">How to use it</p><h2>How to use a beat sheet to write your novel</h2><p class="bs-sub">A map, not a formula.</p></div>' +
    '<ol class="bs-steps" data-gloss>' + C.howTo.map((t, i) => '<li><span class="bs-steps__n">' + (i + 1) + '</span><p>' + md(t) + '</p></li>').join('') + '</ol>' +
    '</div></section>';
}

/* ---------- Acts, Sectors and the locked beats ---------- */
// Deterministic skeleton widths so the build output is stable.
function skel(seed, n) {
  let s = 0; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) % 997;
  const out = [];
  for (let i = 0; i < n; i++) { s = (s * 61 + 17) % 997; out.push('<i style="width:' + (i === n - 1 ? 38 + s % 30 : 78 + s % 20) + '%"></i>'); }
  return out.join('');
}

function lockedBeat(b) {
  const minor = /^(PV|GT|FT|END)$/.test(b.type);
  return '<li class="bs-lb bs-lb--' + (b.type || 'KB') + '" id="b-' + b.id + '">' +
    '<span class="bs-lb__pos">' + (b.type === 'MB' ? STAR : '') + '<span>' + esc(b.pos) + '</span></span>' +
    '<div class="bs-lb__body"><div class="bs-lb__top"><h4>' + esc(b.name) + '</h4>' + badge(b.type) +
    (b.fnLabel ? '<span class="bs-lb__fl">' + esc(b.fnLabel) + '</span>' : '') + '</div>' +
    (minor ? '<div class="bs-skel" aria-hidden="true">' + skel(b.id, 1) + '</div>'
      : '<p class="bs-lb__k">What this beat does</p><div class="bs-skel" aria-hidden="true">' + skel(b.id, 2) + '</div>' +
        '<p class="bs-lb__k">Ask yourself</p><div class="bs-skel bs-skel--q" aria-hidden="true">' + skel(b.id + 'q', 1) + '</div>') +
    '</div><span class="bs-lb__lock" title="Taught in the Novel Lab">' + LOCK + '<span class="bs-sr">Locked</span></span></li>';
}

function sector(p, i) {
  const beats = C.beats.filter(b => b.posture === p.id);
  const key = beats.filter(b => !/^(PV|GT|FT|END)$/.test(b.type)).length;
  const extra = beats.length - key;
  const count = beats.length + (beats.length === 1 ? ' beat' : ' beats');
  return '<article class="bs-sector" id="p-' + p.id + '" style="--pc:' + p.color + ';--i:' + i + '" data-posture="' + p.id + '">' +
    '<div class="bs-sector__head"><span class="bs-sector__ico">' + icon(p.id) + '</span><div>' +
    '<p class="bs-sector__k">' + (p.num ? '<span class="bs-sector__num">' + esc(p.num) + '</span>' : '') + esc(p.label) + ' · ' + esc(p.range) + '</p>' +
    '<h3>' + esc(p.name) + (p.aka ? ' <span>(' + esc(p.aka) + ')</span>' : '') + '</h3></div></div>' +
    '<p class="bs-sector__sum" data-gloss data-gloss-skip="' + slug(p.name) + '">' + esc(p.summary) + '</p>' +
    '<details class="bs-lk" data-lk><summary><span class="bs-lk__ic">' + LOCK + '</span>' +
    '<span class="bs-lk__t"><b>' + count + ' in this ' + (p.num ? 'Sector' : 'stretch') + '</b><span>' + beats.map(b => esc(b.name.replace(/^Gate \d+ · /, 'Gate: '))).join(' · ') + '</span></span>' +
    '<span class="bs-lk__pips" aria-hidden="true">' + beats.map(b => '<i class="is-' + (b.type || 'KB') + '"></i>').join('') + '</span>' +
    '<span class="bs-lk__chev" aria-hidden="true"></span></summary>' +
    '<div class="bs-lk__body"><ol class="bs-lk__list">' + beats.map(lockedBeat).join('') + '</ol>' +
    '<div class="bs-lk__foot"><p>What each beat does, and the question to ask yourself when you write it' + (extra ? ', along with the Gates, First Tests and Pivots,' : '') + ' is taught in the Storymetrics Novel Lab.</p>' +
    '<a class="bs-lk__cta" href="' + LINKS.unlock + '" data-unlock>To learn more, visit the Novel Lab ' + ARROW + '</a></div></div></details>' +
    '</article>';
}

let sectorIndex = 0;
function act(a) {
  const ps = C.postures.filter(p => p.act === a.n);
  return '<section class="bs-sec bs-act bs-act--' + a.n + '" id="act-' + a.n + '" data-act="' + a.n + '"><div class="bs-wrap">' +
    '<div class="bs-act__head"><span class="bs-act__num" aria-hidden="true">' + a.roman + '</span><div>' +
    '<p class="smx-eyebrow">Act ' + a.roman + ' · ' + esc(a.range) + '</p><h2><span class="bs-sr">Act ' + a.roman + ': </span>' + esc(a.name) + '</h2>' +
    '<p class="bs-act__mv">' + esc(a.movement) + '</p>' +
    '<p class="bs-act__ov" data-gloss>' + esc(a.overview) + '</p></div></div>' +
    '<div class="bs-sectors">' + ps.map(p => sector(p, sectorIndex++)).join('') + '</div>' +
    '</div></section>';
}

/* ---------- Form section heading (sits above the native Kajabi form) ---------- */
function formIntro() {
  return '<div class="bs-form" id="get-the-guide"><span id="get-the-beat-sheet" class="bs-anchor"></span><div class="bs-form__art" aria-hidden="true">' +
    '<div class="bs-pdf bs-pdf--guide"><img src="' + IMG.logoLight + '" alt="" loading="lazy"><b>Four Acts &amp; Thirteen Postures</b>' +
    C.acts.map(a => '<span><em>' + a.roman + '</em>' + esc(a.name) + '</span>').join('') + '<i></i><i></i><i></i></div>' +
    '<div class="bs-pdf bs-pdf--clock"><div class="bs-pdf__band">The Story Clock<sup>™</sup></div><img src="' + IMG.clockTrans + '" alt="" loading="lazy"></div></div>' +
    '<div class="bs-form__copy"><p class="smx-eyebrow">Free printables</p><h2>Take the Story Clock to your desk</h2>' +
    '<p>Get the one-page Story Clock primer and a printable guide to the four acts and thirteen archetypal postures, with room to map your own novel. Tell us where to send them.</p>' +
    '<ul class="bs-form__list"><li>The Story Clock primer, with how to read it</li><li>The four acts and their movements</li><li>All thirteen postures, with space for your story</li></ul></div></div>';
}

/* ---------- Go deeper, glossary, FAQ ---------- */
function deeper() {
  const items = [
    ['Every beat, unlocked', 'What each of the key beats does, where it tends to land, and the question to ask yourself when you write it.'],
    ['Gates, First Tests, Pivots and Sequences', 'The thresholds before each Major Beat, the tests after them, the turns inside each Sector, and the five movements that carry the story.'],
    ['The Braided Trifecta', 'How the plot, your protagonist’s transformation and the opposition braid together, and how to keep all three threads pulling at once.'],
    ['Weekly classes and a cohort', 'Luca teaches Storymetrics live, alongside craft classes and sessions with a literary agent, with a small group of writers drafting beside you.']
  ];
  return '<section class="bs-sec bs-deep" id="go-deeper"><div class="bs-wrap">' +
    '<div class="bs-deep__in"><div class="bs-deep__copy"><p class="smx-eyebrow">This is the map. The Lab is the journey.</p>' +
    '<h2>Write the whole book, beat by beat</h2>' +
    '<p>This page gives you the four acts, the thirteen postures and the Story Clock. Inside the <strong>Storymetrics Six-Month Novel Lab</strong>, you learn the full method, every beat included, from the person who built it, and you leave with a complete draft.</p>' +
    '<div class="bs-deep__cta">' + btn(LINKS.lab, 'See the Novel Lab ' + ARROW, 'bs-btn--gold') + btn(LINKS.call, 'Book a free discovery call', 'bs-btn--ghost') + '</div></div>' +
    '<ul class="bs-deep__list">' + items.map((it, i) => '<li style="--i:' + i + '"><span class="bs-lock" aria-hidden="true">' + LOCK + '</span><div><h3>' + it[0] + '</h3><p>' + it[1] + '</p></div></li>').join('') + '</ul></div>' +
    '</div></section>';
}

function glossary(part) {
  const groups = {};
  C.glossary.forEach(g => { (groups[g.k] = groups[g.k] || []).push(g); });
  groups['Archetypal postures'] = C.postures.map(p => ({ t: p.name, d: p.summary, k: p.label + ' · ' + p.range, posture: p.id }));
  const order = ['Framework', 'Beat designation', 'Outer Journey', 'Inner Journey', 'Shadow Arc', 'Diagnostic', 'Archetypal postures'];
  const keys = order.filter(k => groups[k]), cut = keys.indexOf('Archetypal postures');
  const mine = part === 1 ? keys.slice(0, cut) : keys.slice(cut);
  return (part === 1 ? '<section class="bs-sec bs-gloss" id="glossary"><div class="bs-wrap">' +
    '<div class="bs-head bs-head--row"><div><p class="smx-eyebrow">Glossary</p><h2>Story structure terms, defined</h2></div>' +
    '<label class="bs-gloss__filter">' + SEARCH + '<input type="search" placeholder="Filter terms" aria-label="Filter the glossary" data-gfilter></label></div>'
    : '<section class="bs-sec bs-gloss bs-gloss--more"><div class="bs-wrap">') +
    mine.map(k => '<div class="bs-gloss__grp" data-ggroup><h3>' + esc(k) + '</h3><dl>' +
      groups[k].map(g => '<div id="g-' + slug(g.t) + '" data-gitem' + (g.posture ? ' style="--pc:' + postureById(g.posture).color + '" class="is-posture"' : '') + '><dt>' + (g.posture ? '<span class="bs-gloss__ico">' + icon(g.posture) + '</span>' : '') + esc(g.t) + (g.posture ? ' <small>' + esc(g.k) + '</small>' : '') + '</dt><dd>' + esc(g.d) + '</dd></div>').join('') +
      '</dl></div>').join('') +
    (part === 2 ? '<p class="bs-gloss__none" hidden>No terms match that filter.</p>' : '') +
    '</div></section>';
}

const FAQ = [
  ['What is a beat sheet?', 'A beat sheet is a list of the major turning points in a story, in order, with a rough idea of where each one lands. It helps you see the shape of a book before you write it, or check the shape of one you’ve already drafted.'],
  ['What are story beats?', 'Story beats are the moments where something in the story changes: what the protagonist wants, what they know, or what it will cost them. A handful of them carry the most weight. In Storymetrics these are the Major Beats, the structural hinges that change the direction of the whole book.'],
  ['What is the Storymetrics beat sheet?', 'It’s a free introduction to Storymetrics, a story-structure method for novelists created by story strategist Luca Ceccarelli at StoryCraft Academy. It maps a novel across four acts (Disruption, Exploration, Confrontation and Integration) and pairs each stretch of the story with one of thirteen archetypal postures, so you can track your protagonist’s inner change alongside the plot.'],
  ['What is a four-act story structure?', 'Instead of the usual three acts, a four-act structure splits the long middle of a book in two at the midpoint. In Storymetrics, Act I (Disruption) runs to about 25%, Act II (Exploration) to about 50%, Act III (Confrontation) to about 75%, and Act IV (Integration) to the end. Each act has its own movement, which makes the middle of a novel easier to plan.'],
  ['What is the Story Clock?', 'The Story Clock is the Storymetrics diagram that draws the whole story as a circle, reading clockwise from Story Start at twelve o’clock. It shows the four Acts, the Status Quo and twelve Sectors with their archetypal postures, and the Major Beats marked with stars. You can get a printable copy free on this page.'],
  ['How is it different from Save the Cat or the Hero’s Journey?', 'All three describe turning points, and many of the beats will look familiar. Storymetrics uses four acts instead of three, follows the protagonist’s posture toward the conflict at every point, from the Sleeper in the Status Quo to the Storyteller at the end, and tracks how the opposition grows across the book.'],
  ['Do my beats have to land at exact percentages?', 'No. The percentages are approximate positions based on how stories tend to move. What a beat does matters more than where it falls, so treat the numbers as a guide for pacing, not a rule.'],
  ['I don’t outline. Is this still useful?', 'Yes. Many writers who draft by the seat of their pants use it for orientation, or free-write toward the next milestone. Others use it only when revising, to find where a draft lost momentum.'],
  ['What is an archetypal posture?', 'It’s the stance your protagonist takes toward the central conflict during a stretch of the story, such as the Skeptic resisting the call or the Warrior taking the fight head on. Postures change as the story moves, and the Sector Beats are the moments that push the protagonist from one posture to the next.'],
  ['Why are the beats locked?', 'This page covers the four acts, the postures and the Story Clock. What each beat does, and the question to ask yourself when you write it, is taught in the Storymetrics Novel Lab, along with the Gates, First Tests, Pivots and sequences.'],
  ['Are the printables really free?', 'Yes. Enter your name and email in the form on this page and we’ll send you the Story Clock primer and the four acts guide.'],
  ['Where can I learn the full Storymetrics method?', 'In the Storymetrics Six-Month Novel Lab, a small cohort where Luca teaches the full method while you draft your novel. You can also book a free discovery call to see whether it fits where you are with your book.']
];

function faq() {
  return '<section class="bs-sec bs-faq" id="faq"><div class="bs-wrap bs-wrap--narrow">' +
    '<div class="bs-head"><p class="smx-eyebrow">Questions writers ask</p><h2>Beat sheet and story structure FAQ</h2></div>' +
    FAQ.map(q => '<details class="bs-faq__i"><summary><h3>' + esc(q[0]) + '</h3><i aria-hidden="true"></i></summary><p>' + esc(q[1]) + '</p></details>').join('') +
    '<p class="bs-faq__more">Looking for more craft help? Browse the <a href="' + LINKS.library + '">StoryCraft course library</a> or join a <a href="' + LINKS.workshops + '">live writing workshop</a>.</p>' +
    '</div></section>';
}

function jsonLd(part) {
  const org = { '@type': 'Organization', '@id': 'https://www.storycraftacademy.org/#org', name: 'StoryCraft Academy', url: 'https://www.storycraftacademy.org/', logo: IMG.scaLogo };
  const graph = [
    { '@type': 'Article', '@id': PAGE_URL + '#article', headline: 'The Storymetrics Beat Sheet: a four-act story structure for novelists',
      description: 'A free guide to the Storymetrics story structure: four acts, thirteen archetypal postures and the Story Clock, for novelists outlining, drafting or revising.',
      image: [IMG.clock], author: { '@type': 'Person', name: 'Luca Ceccarelli', jobTitle: 'Story strategist', worksFor: { '@id': org['@id'] } },
      publisher: { '@id': org['@id'] }, mainEntityOfPage: PAGE_URL, inLanguage: 'en', datePublished: '2026-12-07', dateModified: '2026-12-14',
      about: ['Beat sheet', 'Story beats', 'Story structure', 'Four-act structure', 'Novel writing', 'Outlining a novel'],
      isAccessibleForFree: true },
    org,
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'StoryCraft Academy', item: 'https://www.storycraftacademy.org/' },
      { '@type': 'ListItem', position: 2, name: 'The Storymetrics Beat Sheet', item: PAGE_URL }] },
    { '@type': 'ImageObject', contentUrl: IMG.clock, name: 'The Storymetrics Story Clock', caption: 'Acts, Sectors and key beats in a single view', creditText: 'StoryCraft Academy, Inc.', copyrightNotice: '© StoryCraft Academy, Inc.' },
    { '@type': 'DefinedTermSet', '@id': PAGE_URL + '#glossary', name: 'Storymetrics story structure glossary',
      hasDefinedTerm: SMX.glossary.map(g => ({ '@type': 'DefinedTerm', name: g.t, description: g.d, url: PAGE_URL + '#g-' + slug(g.t) })) },
    { '@type': 'FAQPage', mainEntity: FAQ.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }
  ];
  const mine = part === 1 ? graph.filter(g => g['@type'] !== 'DefinedTermSet') : graph.filter(g => g['@type'] === 'DefinedTermSet');
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': mine }).replace(/</g, '\\u003c') + '</script>';
}

function closing() {
  return '<section class="bs-close"><div class="bs-wrap"><img class="bs-close__logo" src="' + IMG.logoDark + '" alt="Storymetrics" width="220" height="104" loading="lazy">' +
    '<p class="bs-close__coda">The Sleeper is unconsciously governed by a narrative.<br>The Storyteller has acquired the capacity to participate consciously in its authorship.</p>' +
    '<div class="bs-close__cta">' + btn(LINKS.form, 'Get the free Story Clock ' + DL, 'bs-btn--gold') + btn(LINKS.lab, 'Explore the Novel Lab ' + ARROW, 'bs-btn--ghost') + '</div>' +
    '<p class="bs-close__fine">Storymetrics<sup>™</sup> and Story Clock<sup>™</sup> · © StoryCraft Academy, Inc. · Created by Luca Ceccarelli</p></div></section>';
}

const wrap = html => '<div class="smx bs">' + html + '</div>';

module.exports = {
  // Each entry becomes one Kajabi section; each string in it one Custom Code block (kept under ~18KB).
  sections: {
    top: [wrap(hero() + nav()), wrap(flow() + whatIs()), wrap(clock() + howTo())],
    acts: C.acts.map(a => wrap(act(a))),
    formIntro: ['<div class="smx bs bs--dark">' + formIntro() + '</div>'],
    bottom: [wrap(deeper()), wrap(glossary(1)), wrap(glossary(2)), wrap(faq() + closing()), jsonLd(1), jsonLd(2)]
  },
  SMX, LINKS, IMG, FAQ
};
