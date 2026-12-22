// Renders the public Storymetrics primer page as static HTML (so search engines read the text).
// Used by build.js. All visible copy lives here or in content.json.
// The beats are shown by name only: what each beat does is taught in the Novel Lab
// (later, a Pro membership). Change LINKS.unlock to point the locked panels somewhere else.
const C = require('./content.json');

const LINKS = {
  home: '/',
  lab: '/novel-lab',
  unlock: '/novel-lab',
  call: '/novel-lab#section-1795700000014',
  form: '#get-the-guide',
  workshops: '/writing-workshops',
  library: '/library-browse'
};
const IMG = {
  logoDark: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/b8e3-c671-fff0-8d47-f331457eec14_Storymetrics_logo_-_for_dark_backgrounds.png',
  logoLight: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/b55e0aa-5cc7-13e-fa5-67c4a0686f67_Storymetrics_logo_-_for_light_backgrounds.png',
  scaLogo: 'https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/sites/2148720201/images/d6cac35-a2d1-186d-4861-b2b25f42a0e_Stroycraft_Academy_logo_FULL_COLOR_REV_updated.png'
};
const PAGE_URL = 'https://www.storycraftacademy.org/storymetrics-beat-sheet';
const INTRO = 'Most beat sheets give you a vague sense of where your story is going, with large chunks of the middle left undefined. Storymetrics breaks down what makes great stories and who your protagonist is becoming in relation to the central conflict. Use it to outline a new book, to get through the messy middle, or to see why a draft has stalled.';

function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'); }
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const typeNames = { MB: 'Major Beat', SB: 'Sector Beat', RB: 'Resonance Beat', PV: 'Pivot', GT: 'Gate', FT: 'First Test', END: 'Story End' };
const postureById = id => C.postures.find(p => p.id === id);

// Shared with the PDF build and the members' icon set / hover-definition engine.
const SMX = Object.assign({}, C, { slug, esc, md, typeNames, postureById, beatById: id => C.beats.find(b => b.id === id),
  glossary: C.glossary.concat(C.postures.map(p => ({ t: p.name, a: [p.short], d: p.summary, k: p.label + ' · ' + p.range, posture: p.id }))) });
// Icons are drawn in the browser by sm-beat-sheet.js, keeping the Kajabi blocks small.
const icon = id => '<span class="smx-ic" data-ico="' + id + '"></span>';

const btn = (href, label, cls) => '<a class="bs-btn ' + (cls || '') + '" href="' + href + '">' + label + '</a>';
const ARROW = '<i data-svg="arr"></i>';
const BACK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H4M7.5 4.5 4 8l3.5 3.5"/></svg>';
const HOUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7.5 8 3l5.5 4.5M4 6.5V13h3V9.5h2V13h3V6.5"/></svg>';
const DL = '<svg class="bs-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>';
// Repeated icons are placeholders that sm-beat-sheet.js swaps for SVGs (see SVG in bs.js).
const STAR = '<i data-svg="star"></i>';
const LOCK = '<i data-svg="lock"></i>';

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
  return '<header class="bs-hero bs-hero--plain" id="top"><div class="bs-hero__sky" aria-hidden="true"></div>' +
    '<a class="bs-home" href="' + LINKS.home + '">' + BACK + '<span>StoryCraft Academy</span></a>' +
    '<svg class="bs-hero__clock" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196"/><circle cx="200" cy="200" r="150" class="d"/><g>' + ticks + '</g>' +
    '<path d="M200 4v392M4 200h392" class="d"/></svg><div class="bs-wrap">' +
    '<img class="bs-hero__logo" src="' + IMG.logoDark + '" alt="Storymetrics" width="300" height="141" loading="eager">' +
    '<p class="bs-hero__eb">A primer</p>' +
    '<h1>Story Structure for Novelists</h1>' +
    '<p class="bs-hero__lede">' + esc(INTRO) + '</p>' +
    '<div class="bs-hero__cta">' + btn(LINKS.form, 'Get the free PDF ' + DL, 'bs-btn--gold') + '</div>' +
    '</div></header>';
}

function nav() {
  return '<nav class="bs-nav" aria-label="Primer sections"><div class="bs-nav__in">' +
    '<a class="bs-nav__home" href="' + LINKS.home + '" aria-label="Back to StoryCraft Academy">' + HOUSE + '<span>StoryCraft</span></a>' +
    '<a class="bs-nav__brand" href="#top">' + STAR + '<span>Storymetrics</span></a>' +
    '<div class="bs-nav__links">' + C.acts.map(a => '<a href="#act-' + a.n + '" data-act="' + a.n + '">Act ' + a.roman + '<span> · ' + esc(a.name) + '</span></a>').join('') + '</div>' +
    '<a class="bs-btn bs-btn--gold bs-btn--sm" href="' + LINKS.form + '">Free PDF</a>' +
    '</div><div class="bs-nav__bar" aria-hidden="true">' + C.postures.map(p => '<i style="--pc:' + p.color + ';flex:' + (p.to - p.from + 1) + '" data-posture="' + p.id + '"></i>').join('') + '</div></nav>';
}

/* ---------- The four acts at a glance ---------- */
function flow() {
  return '<section class="bs-sec bs-flow" id="four-acts"><div class="bs-wrap">' +
    '<div class="bs-head bs-head--c"><h2>The four acts</h2>' +
    '<p class="bs-sub">Storymetrics splits a novel into four acts. Each act holds three Sectors (the first act also opens with the Status Quo), and each Sector has an archetypal posture: the stance your protagonist takes toward the central conflict at that point in the story.</p></div>' +
    '<ol class="bs-flow__acts">' + C.acts.map(a => {
      const ps = C.postures.filter(p => p.act === a.n);
      return '<li style="--i:' + (a.n - 1) + '"><a href="#act-' + a.n + '"><span class="bs-flow__num" aria-hidden="true">' + a.roman + '</span>' +
        '<span class="bs-flow__k">Act ' + a.roman + ' · ' + esc(a.range) + '</span><h3>' + esc(a.name) + '</h3><p>' + esc(a.movement) + '</p>' +
        '<span class="bs-flow__ps">' + ps.map(p => '<i style="--pc:' + p.color + '" title="' + esc(p.name) + '">' + icon(p.id) + '</i>').join('') + '</span></a></li>';
    }).join('') + '</ol>' +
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
    '<div class="bs-lb__body"><div class="bs-lb__top"><h4>' + esc(b.name) + '</h4>' + badge(b.type) + '</div>' +
    '<div class="bs-skel" aria-hidden="true">' + skel(b.id, minor ? 1 : 2) + '</div>' +
    '</div><span class="bs-lb__lock" title="Taught in the Novel Lab">' + LOCK + '<span class="bs-sr">Locked</span></span></li>';
}

function sector(p, i) {
  const beats = C.beats.filter(b => b.posture === p.id);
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
    '<div class="bs-lk__foot"><p>What each beat does, and how to write it, is taught in the Storymetrics Novel Lab.</p>' +
    '<a class="bs-lk__cta" href="' + LINKS.unlock + '" data-unlock>To learn more, visit the Novel Lab ' + ARROW + '</a></div></div></details>' +
    '</article>';
}

let sectorIndex = 0;
function act(a) {
  const ps = C.postures.filter(p => p.act === a.n);
  return '<section class="bs-sec bs-act bs-act--' + a.n + '" id="act-' + a.n + '" data-act="' + a.n + '"><div class="bs-wrap">' +
    '<div class="bs-act__head"><span class="bs-act__num" aria-hidden="true">' + a.roman + '</span><div>' +
    '<p class="smx-eyebrow">Act ' + a.roman + ' · ' + esc(a.range) + '</p><h2><span class="bs-sr">Act ' + a.roman + ': </span>' + esc(a.name) + '</h2>' +
    '<p class="bs-act__mv">' + esc(a.movement) + '</p></div></div>' +
    '<div class="bs-sectors">' + ps.map(p => sector(p, sectorIndex++)).join('') + '</div>' +
    '</div></section>';
}

/* ---------- Form section heading (sits above the native Kajabi form) ---------- */
function formIntro() {
  return '<div class="bs-form" id="get-the-guide"><span id="get-the-beat-sheet" class="bs-anchor"></span><div class="bs-form__art" aria-hidden="true">' +
    '<div class="bs-pdf bs-pdf--guide"><img src="' + IMG.logoLight + '" alt="" loading="lazy"><b>Four Acts &amp; Thirteen Postures</b>' +
    C.acts.map(a => '<span><em>' + a.roman + '</em>' + esc(a.name) + '</span>').join('') + '<i></i><i></i><i></i></div></div>' +
    '<div class="bs-form__copy"><p class="smx-eyebrow">Free PDF</p><h2>Get the Storymetrics primer</h2>' +
    '<p>A printable guide to the four acts and thirteen postures, with space to map your own novel, plus the one-page Story Clock. Tell us where to send it.</p></div></div>';
}

/* ---------- Novel Lab, FAQ, closing ---------- */
function deeper() {
  return '<section class="bs-sec bs-deep bs-deep--plain" id="go-deeper"><div class="bs-wrap bs-wrap--narrow">' +
    '<h2>Learn every beat in the Novel Lab</h2>' +
    '<p>This primer covers the four acts and the thirteen postures. In the <strong>Storymetrics Six-Month Novel Lab</strong>, Luca Ceccarelli, who created Storymetrics, teaches every beat while you write a full draft alongside a small group of writers.</p>' +
    '<div class="bs-deep__cta">' + btn(LINKS.lab, 'See the Novel Lab ' + ARROW, 'bs-btn--gold') + btn(LINKS.call, 'Book a free discovery call', 'bs-btn--ghost') + '</div>' +
    '</div></section>';
}

const FAQ = [
  ['What is Storymetrics?', 'Storymetrics is a story structure method for novelists, created by story strategist Luca Ceccarelli at StoryCraft Academy. It maps a novel across four acts and follows who your protagonist is becoming in relation to the central conflict.'],
  ['What are the four acts?', 'Disruption (about 0–25% of the book), Exploration (26–50%), Confrontation (51–75%) and Integration (76–100%). Splitting the middle into two acts gives each half of it a clear job.'],
  ['What is an archetypal posture?', 'The stance your protagonist takes toward the central conflict during one stretch of the story, such as the Skeptic resisting the call or the Warrior meeting the conflict head-on. There are thirteen, from the Sleeper to the Storyteller.'],
  ['Do I need to outline to use it?', 'No. You can use it to outline, to find your place mid-draft, or to revise a finished draft. The percentages are approximate.'],
  ['Why are the beats locked?', 'What each beat does, and how to write it, is taught in the Storymetrics Novel Lab.'],
  ['Is the PDF free?', 'Yes. Enter your name and email in the form on this page and we’ll send it to you.']
];

function faq() {
  return '<section class="bs-sec bs-faq" id="faq"><div class="bs-wrap bs-wrap--narrow">' +
    '<div class="bs-head"><h2>Questions</h2></div>' +
    FAQ.map(q => '<details class="bs-faq__i"><summary><h3>' + esc(q[0]) + '</h3><i aria-hidden="true"></i></summary><p>' + esc(q[1]) + '</p></details>').join('') +
    '<p class="bs-faq__more">More craft help: the <a href="' + LINKS.library + '">StoryCraft course library</a> and <a href="' + LINKS.workshops + '">live writing workshops</a>.</p>' +
    '</div></section>';
}

function jsonLd() {
  const org = { '@type': 'Organization', '@id': 'https://www.storycraftacademy.org/#org', name: 'StoryCraft Academy', url: 'https://www.storycraftacademy.org/', logo: IMG.scaLogo };
  const graph = [
    { '@type': 'Article', '@id': PAGE_URL + '#article', headline: 'Storymetrics: story structure for novelists',
      description: 'A free primer on Storymetrics, a four-act story structure for novelists: the four acts, the Sectors and the thirteen archetypal postures.',
      image: [IMG.logoLight], author: { '@type': 'Person', name: 'Luca Ceccarelli', jobTitle: 'Story strategist', worksFor: { '@id': org['@id'] } },
      publisher: { '@id': org['@id'] }, mainEntityOfPage: PAGE_URL, inLanguage: 'en', datePublished: '2026-12-07', dateModified: '2026-12-15',
      about: ['Story structure', 'Four-act structure', 'Plotting a novel', 'Novel writing', 'Character arc'],
      isAccessibleForFree: true },
    org,
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'StoryCraft Academy', item: 'https://www.storycraftacademy.org/' },
      { '@type': 'ListItem', position: 2, name: 'Storymetrics primer', item: PAGE_URL }] },
    { '@type': 'FAQPage', mainEntity: FAQ.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }
  ];
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') + '</script>';
}

function closing() {
  return '<section class="bs-close"><div class="bs-wrap"><img class="bs-close__logo" src="' + IMG.logoDark + '" alt="Storymetrics" width="220" height="104" loading="lazy">' +
    '<p class="bs-close__coda">The Sleeper is unconsciously governed by a narrative.<br>The Storyteller has acquired the capacity to participate consciously in its authorship.</p>' +
    '<div class="bs-close__cta">' + btn(LINKS.form, 'Get the free PDF ' + DL, 'bs-btn--gold') + btn(LINKS.lab, 'See the Novel Lab ' + ARROW, 'bs-btn--ghost') + '</div>' +
    '<p class="bs-close__fine">Storymetrics<sup>™</sup> · © <a href="' + LINKS.home + '">StoryCraft Academy, Inc.</a> · Created by Luca Ceccarelli</p></div></section>';
}

const wrap = html => '<div class="smx bs">' + html + '</div>';

module.exports = {
  // Each entry becomes one Kajabi section; each string in it one Custom Code block (kept under ~18KB).
  sections: {
    top: [wrap(hero() + nav() + flow())],
    acts: C.acts.map(a => wrap(act(a))),
    formIntro: ['<div class="smx bs bs--dark">' + formIntro() + '</div>'],
    bottom: [wrap(deeper() + faq() + closing()), jsonLd()]
  },
  SMX, LINKS, IMG, FAQ, INTRO
};
