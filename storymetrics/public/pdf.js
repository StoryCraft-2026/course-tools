// Writes storymetrics/public/.pdf.html, "The Four Acts & Thirteen Postures" printable guide (5 pages).
// pdf.py prints it and appends the one-page Story Clock primer (assets/story-clock-primer.pdf),
// making storymetrics/storymetrics-beat-sheet.pdf, the file the sign-up form emails.
// The beats are named only (greyed), as on the page: what each beat does is taught in the Novel Lab.
// Run from the repo root: node storymetrics/public/pdf.js && python3 storymetrics/public/pdf.py
const fs = require('fs'), path = require('path');
const C = require('./content.json');
const page = require('./page.js');
const UI = new Function('SMX', fs.readFileSync(path.join(__dirname, '..', 'src', 'shared.js'), 'utf8') + ';return SMXUI')(page.SMX);
const A = f => 'file://' + path.join(__dirname, 'assets', f);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const STAR = '<svg viewBox="0 0 20 20"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>';
const LOCK = '<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/></svg>';
const TOTAL = 6;

const font = (fam, file, w, st) => '@font-face{font-family:"' + fam + '";src:url(' + A('fonts/' + file) + ') format("woff2");font-weight:' + w + ';font-style:' + (st || 'normal') + '}';
const fonts = [300, 400, 600, 700, 800].map(w => font('Mulish', 'mulish-latin-' + w + '-normal.woff2', w)).join('') +
  [500, 600].map(w => font('Cormorant Garamond', 'cormorant-garamond-latin-' + w + '-normal.woff2', w) + font('Cormorant Garamond', 'cormorant-garamond-latin-' + w + '-italic.woff2', w, 'italic')).join('');

const css = fonts + `
@page{size:Letter;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:'Mulish',sans-serif;color:#2a3050;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{margin:0;font-weight:400}
.pg{width:8.5in;height:11in;position:relative;page-break-after:always;overflow:hidden;background:#fff}
.band{background:linear-gradient(90deg,#23326e,#2b3f8a 55%,#344eaa);border-bottom:2.5px solid #b8883a;height:1.12in;display:flex;align-items:center;justify-content:space-between;padding:0 .5in;color:#fff}
.band .sm{height:.62in}
.band .sca{height:.78in}
.band .t{text-align:center;flex:1}
.band .t h1{font:300 22pt/1.1 'Mulish';color:#fff}
.band .t span{display:block;font:800 7pt 'Mulish';letter-spacing:.22em;text-transform:uppercase;color:#e2c48a;margin-top:6px}
.body{padding:.32in .55in 0}
.lede{font-size:10pt;line-height:1.6;color:#3a4160;margin:0 0 .16in}
.eb{font:800 7pt 'Mulish';letter-spacing:.2em;text-transform:uppercase;color:#b8883a}
.h{font:800 7.5pt 'Mulish';letter-spacing:.2em;text-transform:uppercase;color:#1a2147;border-bottom:1px solid #b8883a;padding-bottom:5px;margin:.2in 0 .1in}
.meta{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin:.12in 0 .06in}
.meta div{font:800 6.5pt 'Mulish';letter-spacing:.14em;text-transform:uppercase;color:#636a86;border-bottom:1px solid #c9c3b1;padding-bottom:20px}
.acts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.acts div{border-radius:8px;background:#faf7ef;padding:10px 11px;border-top:3px solid #b11f24}
.acts b{display:block;font:600 15pt/1 'Cormorant Garamond';font-variant:small-caps;color:#1a2147;margin:3px 0 4px}
.acts small{font:800 6.3pt 'Mulish';letter-spacing:.14em;text-transform:uppercase;color:#b11f24}
.acts p{margin:0;font-size:7.4pt;line-height:1.45;color:#4a5170}
.track{margin:.16in 0 0}
.tr-band{display:flex;height:20px;border-radius:5px;overflow:hidden}
.tr-band i{background:var(--pc);color:#fff;font:700 6pt/20px 'Mulish';font-style:normal;text-align:center;overflow:hidden;white-space:nowrap;border-right:1px solid rgba(255,255,255,.45)}
.tr-acts{position:relative;height:14px}
.tr-acts span{position:absolute;font:600 9pt 'Cormorant Garamond';font-variant:small-caps;color:#b11f24;padding-left:4px}
.tr-mb{position:relative;height:62px}
.tr-mb span.lo{top:28px}
.tr-mb span{position:absolute;top:4px;width:80px;margin-left:-40px;text-align:center;font:600 8pt/1.1 'Cormorant Garamond';color:#1a2147}
.tr-mb span svg{display:block;width:11px;height:11px;fill:#b8883a;margin:0 auto 2px}
.tr-mb span b{display:block;font:800 6pt 'Mulish';color:#b8883a}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;margin:0;padding:0;list-style:none}
.steps li{display:flex;gap:8px;font-size:8pt;line-height:1.5;color:#3a4160}
.steps li b{flex:none;width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,#1f2a5c,#314aa1);color:#e2c48a;font:600 10pt/18px 'Cormorant Garamond';text-align:center}
.legend{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 16px}
.legend div{font-size:7.2pt;line-height:1.45;color:#4a5170}
.tag{display:inline-flex;align-items:center;gap:3px;font:800 5.8pt 'Mulish';letter-spacing:.12em;text-transform:uppercase;border-radius:99px;padding:2px 6px;margin-bottom:3px}
.tag svg{width:7px;height:7px;fill:currentColor}
.tag.MB{background:#b8883a;color:#fff}.tag.SB{color:#314aa1;box-shadow:inset 0 0 0 1px #314aa1}.tag.RB{color:#1f7f78;box-shadow:inset 0 0 0 1px #1f7f78}.tag.PV{color:#727789;box-shadow:inset 0 0 0 1px #9a9fb0}.tag.GT{color:#b11f24;box-shadow:inset 0 0 0 1px #b11f24}.tag.FT{color:#1d7a45;box-shadow:inset 0 0 0 1px #1d7a45}
.foot{position:absolute;left:.55in;right:.55in;bottom:.3in;display:flex;justify-content:space-between;font-size:7pt;color:#7a7f96;border-top:1px solid #e3dcc8;padding-top:6px}
.ah{display:flex;gap:16px;align-items:flex-end;border-bottom:2px solid #1a2147;padding-bottom:9px;margin-bottom:10px}
.ah .num{font:600 58pt/.78 'Cormorant Garamond';color:#b11f24}
.ah h2{font:600 30pt/1 'Cormorant Garamond';font-variant:small-caps;color:#1a2147}
.ah .eb{color:#b11f24}
.mv{font:italic 500 12.5pt/1.4 'Cormorant Garamond';color:#314aa1;margin:0 0 4px}
.ov{font-size:8.6pt;line-height:1.55;color:#4a5170;margin:0 0 12px}
.po{display:grid;grid-template-columns:46px 1fr;gap:12px;border-radius:9px;background:#faf7ef;padding:11px 14px 9px;margin-bottom:9px;border-left:4px solid var(--pc);break-inside:avoid}
.po .ic{width:42px;height:42px;border-radius:50%;background:var(--pc);color:#fff;padding:9px}
.po .k{font:800 6.4pt 'Mulish';letter-spacing:.14em;text-transform:uppercase;color:var(--pc)}
.po .k em{font:600 10pt 'Cormorant Garamond';color:#b11f24;font-style:normal;margin-right:4px;letter-spacing:0}
.po h3{font:600 17pt/1.05 'Cormorant Garamond';color:#1a2147;margin:1px 0 3px}
.po h3 span{font-size:11pt;color:#636a86;font-style:italic}
.po p{margin:0 0 5px;font-size:8pt;line-height:1.5;color:#3f4664}
.lk{display:flex;align-items:center;gap:6px;font-size:6.8pt;color:#9a9eb2;margin:2px 0 4px}
.lk svg{width:9px;height:9px;fill:none;stroke:#9a9eb2;stroke-width:1.8;flex:none}
.lk b{font-weight:800;letter-spacing:.1em;text-transform:uppercase;font-size:5.8pt}
.yl{font:800 5.8pt 'Mulish';letter-spacing:.16em;text-transform:uppercase;color:#b8883a;margin-top:4px}
.ln i{display:block;height:15px;border-bottom:1px solid #d7d0bd}
.tight .po{padding:8px 14px 6px;margin-bottom:7px}
.tight .po p{font-size:7.7pt;line-height:1.45;margin-bottom:3px}
.tight .ov{margin-bottom:8px}
.tight .ah{margin-bottom:6px}
.tight .ln i{height:14px}
.end{background:linear-gradient(135deg,#1a2147,#2c3f8f);color:#dfe3f5;border-radius:10px;padding:13px 18px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:16px}
.end b{font:600 13pt 'Cormorant Garamond';color:#e2c48a;display:block;margin-bottom:2px}
.end span{font-size:7.6pt;color:#cdd3ec;line-height:1.45;display:block}
.end a{flex:none;background:linear-gradient(180deg,#e2be74,#d9b56d);color:#1a2147;font-weight:800;font-size:8pt;border-radius:99px;padding:8px 13px;text-decoration:none}
`;

const band = (title, sub) => '<div class="band"><img class="sm" src="' + A('sm-logo-dark.png') + '"><div class="t"><h1>' + title + '</h1><span>' + sub + '</span></div><img class="sca" src="' + A('sca-logo.png') + '"></div>';
const foot = n => '<div class="foot"><span>© StoryCraft Academy, Inc. · Storymetrics™ | Story Clock™ · Luca Ceccarelli</span><span>StoryCraftAcademy.org · ' + n + ' / ' + TOTAL + '</span></div>';
const tag = c => '<span class="tag ' + c + '">' + (c === 'MB' ? STAR : '') + esc(page.SMX.typeNames[c]) + '</span>';

/* Page 1: cover and overview */
let pages = '<section class="pg">' + band('The Four Acts &amp; Thirteen Postures', 'A Storymetrics guide for novelists') + '<div class="body">' +
  '<p class="lede">Most beat sheets track what happens. Storymetrics also tracks the stance your protagonist takes toward the conflict as it happens: an <strong>archetypal posture</strong> for every stretch of the story, from the Sleeper in the Status Quo to the Storyteller on the last page. Use this guide to outline a new book, to find your footing mid-draft, or to see why a draft has stalled.</p>' +
  '<div class="meta"><div>Working title</div><div>Protagonist</div><div>Primary Objective</div></div>' +
  '<div class="h">The four acts</div><div class="acts">' + C.acts.map(a => '<div><small>Act ' + a.roman + ' · ' + esc(a.range) + '</small><b>' + esc(a.name) + '</b><p>' + esc(a.movement) + '</p></div>').join('') + '</div>' +
  '<div class="track"><div class="tr-acts">' + C.acts.map(a => '<span style="left:' + (a.n - 1) * 25 + '%">Act ' + a.roman + '</span>').join('') + '</div>' +
  '<div class="tr-band">' + C.postures.map(p => { const w = p.to - p.from + 1; return '<i style="--pc:' + p.color + ';flex:' + w + '">' + esc(w < 6 ? p.num : p.short) + '</i>'; }).join('') + '</div>' +
  '<div class="tr-mb">' + C.beats.filter(b => b.type === 'MB').map((b, i) => '<span' + (i % 2 ? ' class="lo"' : '') + ' style="left:' + Math.max(5, Math.min(95, b.pct)) + '%">' + STAR + '<b>' + esc(b.pos.replace('Story start', '0%')) + '</b>' + esc(b.name) + '</span>').join('') + '</div></div>' +
  '<div class="h">How to use it</div><ol class="steps">' + C.howTo.map((t, i) => '<li><b>' + (i + 1) + '</b><span>' + md(t) + '</span></li>').join('') + '</ol>' +
  '<div class="h">Beat designations on the Story Clock</div><div class="legend">' + C.designations.map(d => '<div>' + tag(d.code) + '<br>' + esc(d.def) + '</div>').join('') + '</div>' +
  '</div>' + foot(1) + '</section>';

/* Pages 2-5: one act each, every posture with room to write */
C.acts.forEach((a, i) => {
  const ps = C.postures.filter(p => p.act === a.n), lines = ps.length > 3 ? 2 : 5;
  pages += '<section class="pg' + (ps.length > 3 ? ' tight' : '') + '">' + band('Act ' + a.roman + ': ' + esc(a.name), 'The Four Acts &amp; Thirteen Postures') + '<div class="body">' +
    '<div class="ah"><div class="num">' + a.roman + '</div><div><div class="eb">Act ' + a.roman + ' · ' + esc(a.range) + '</div><h2>' + esc(a.name) + '</h2></div></div>' +
    '<p class="mv">' + esc(a.movement) + '</p><p class="ov">' + esc(a.overview) + '</p>' +
    ps.map(p => {
      const bs = C.beats.filter(b => b.posture === p.id);
      return '<div class="po" style="--pc:' + p.color + '"><div class="ic">' + UI.icon(p.id) + '</div><div>' +
        '<div class="k">' + (p.num ? '<em>' + p.num + '</em>' : '') + esc(p.label) + ' · ' + esc(p.range) + '</div><h3>' + esc(p.name) + (p.aka ? ' <span>(' + esc(p.aka) + ')</span>' : '') + '</h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<div class="lk">' + LOCK + '<b>Beats here</b>' + bs.map(b => esc(b.name)).join(' · ') + '</div>' +
        '<div class="yl">In my story</div><div class="ln">' + '<i></i>'.repeat(lines) + '</div></div></div>';
    }).join('') +
    (a.n === 4 ? '<div class="end"><div><b>Unlock every beat</b><span>What each beat does, and the question to ask yourself when you write it, is taught in the Storymetrics Six-Month Novel Lab, with the Gates, First Tests, Pivots and sequences.</span></div><a href="https://www.storycraftacademy.org/novel-lab">See the Novel Lab</a></div>' : '') +
    '</div>' + foot(i + 2) + '</section>';
});

fs.writeFileSync(path.join(__dirname, '.pdf.html'), '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Storymetrics: The Four Acts &amp; Thirteen Postures</title><style>' +
  fs.readFileSync(path.join(__dirname, '..', 'src', 'shared.css'), 'utf8').replace(/@import url\([^)]*\);/g, '') + css + '</style></head><body>' + pages + '</body></html>');
console.log('wrote .pdf.html');
