// Writes storymetrics/public/.pdf.html, the printable beat sheet. pdf.py turns it into
// storymetrics/storymetrics-beat-sheet.pdf. Run from the repo root: node storymetrics/public/pdf.js && python3 storymetrics/public/pdf.py
const fs = require('fs'), path = require('path');
const C = require('./content.json');
const page = require('./page.js');
const UI = new Function('SMX', fs.readFileSync(path.join(__dirname, '..', 'src', 'shared.js'), 'utf8') + ';return SMXUI')(page.SMX);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const P = id => C.postures.find(p => p.id === id);
const STAR = '<svg viewBox="0 0 20 20"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>';
const TN = { MB: 'Major Beat', SB: 'Sector Beat', RB: 'Resonance Beat', PV: 'Pivot' };

const css = `
@page{size:Letter;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:'Open Sans',sans-serif;color:#2c3a33;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:'Libre Baskerville',Georgia,serif;font-weight:400;color:#17231e;margin:0}
.pg{width:8.5in;height:11in;padding:.55in .6in .5in;position:relative;page-break-after:always;overflow:hidden;background:#fdfcf8}
.pg:last-child{page-break-after:auto}
.foot{position:absolute;left:.6in;right:.6in;bottom:.32in;display:flex;justify-content:space-between;font-size:7.5pt;color:#8f9c94;border-top:1px solid #e2ddcf;padding-top:6px}
.foot b{color:#18656e;font-weight:700}
.cover{background:#17231e;color:#f0eee6;padding:.7in .65in}
.cover::before{content:'';position:absolute;left:50%;top:-4.2in;width:11in;height:11in;margin-left:-5.5in;border-radius:50%;border:1px solid rgba(184,146,86,.2);box-shadow:0 0 0 .6in rgba(184,146,86,.03)}
.eb{font-size:7.5pt;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#8fbdaa}
.cover h1{color:#f0eee6;font-size:34pt;line-height:1.1;margin:10px 0 8px;position:relative}
.cover .sub{font-family:'Libre Baskerville',Georgia,serif;font-style:italic;color:#d4b67a;font-size:13pt;margin:0 0 14px;position:relative}
.cover p{font-size:9.5pt;line-height:1.6;color:#d8d4c6;max-width:6.2in;position:relative}
.spine{background:#fdfcf8;border-radius:10px;padding:2px 14px 0;margin:18px 0 16px;position:relative}
.spine .smx-spine{padding:14px 0 34px}
.legend{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;position:relative;margin-bottom:16px}
.legend div{font-size:7.5pt;color:#cfcbbd;line-height:1.45}
.legend .smx-badge{margin-bottom:4px}
.posgrid{display:grid;grid-template-columns:1fr 1fr;gap:7px 16px;position:relative}
.po{display:flex;gap:8px;align-items:flex-start}
.po i{flex:none;width:24px;height:24px;border-radius:50%;background:var(--pc);color:#fff;padding:4px;display:block}
.po b{display:block;font-family:'Libre Baskerville',Georgia,serif;font-weight:400;color:#d4b67a;font-size:8.5pt}
.po b small{font-family:'Open Sans',sans-serif;color:#8fbdaa;font-size:6.5pt;letter-spacing:.08em;text-transform:uppercase;margin-left:4px}
.po span{display:block;font-size:6.9pt;line-height:1.4;color:#cfcbbd}
.cover .foot{border-color:rgba(255,255,255,.12);color:#8f9c94}
.cover .foot b{color:#d4b67a}
.ah{display:flex;gap:14px;align-items:flex-end;border-bottom:2px solid #17231e;padding-bottom:8px;margin-bottom:10px}
.ah .num{font-family:'Libre Baskerville',Georgia,serif;font-size:40pt;line-height:.8;color:#b89256}
.ah h2{font-size:20pt}
.ah .mv{font-family:'Libre Baskerville',Georgia,serif;font-style:italic;color:#18656e;font-size:8.5pt;margin-top:3px}
.ah .eb{color:#6b7a70}
.meta{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin:0 0 12px}
.meta div{font-size:7pt;letter-spacing:.12em;text-transform:uppercase;color:#6b7a70;font-weight:700;border-bottom:1px solid #cfc9b8;padding-bottom:16px}
.pos{display:flex;align-items:center;gap:7px;margin:10px 0 6px;font-size:7.5pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--pc)}
.pos i{width:20px;height:20px;border-radius:50%;background:var(--pc);color:#fff;padding:3px;display:block}
.pos em{font-style:normal;font-family:'Libre Baskerville',Georgia,serif;text-transform:none;letter-spacing:0;font-size:10pt;font-weight:400;color:#17231e}
.bt{border-left:3px solid var(--pc);background:#fff;border-radius:6px;padding:8px 11px 4px;margin-bottom:7px;box-shadow:0 0 0 1px #ece8dc;break-inside:avoid}
.bt.mb{background:#17231e;border-left:0;box-shadow:0 0 0 1.3px #b89256}
.bt .top{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.bt .pct{font-size:7.5pt;font-weight:700;color:#17231e;border:1.2px solid var(--pc);border-radius:99px;padding:1px 7px}
.bt.mb .pct{color:#d4b67a;border-color:#b89256}
.bt h3{font-size:11pt}
.bt.mb h3{color:#d4b67a}
.tag{font-size:6pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;border-radius:99px;padding:2px 6px;display:inline-flex;gap:3px;align-items:center}
.tag svg{width:7px;height:7px;fill:currentColor}
.tag.MB{background:#b89256;color:#17231e}.tag.SB{color:#18656e;box-shadow:inset 0 0 0 1px #18656e}.tag.RB{color:#aa6641;box-shadow:inset 0 0 0 1px #aa6641}.tag.PV{color:#6b7a70;box-shadow:inset 0 0 0 1px #6b7a70}
.bt .fl{font-size:7.5pt;font-style:italic;color:#d4b67a}
.bt .fn{font-size:8pt;line-height:1.45;margin:3px 0 2px}
.bt.mb .fn{color:#e6e3d8}
.bt .q{font-family:'Libre Baskerville',Georgia,serif;font-style:italic;font-size:7.8pt;color:#18656e;line-height:1.45}
.bt.mb .q{color:#8fbdaa}
.lines{margin-top:4px}
.lines i{display:block;height:17px;border-bottom:1px solid #d8d2c2}
.bt.mb .lines i{border-color:rgba(255,255,255,.22)}
.end{background:#17231e;color:#e6e3d8;border-radius:10px;padding:14px 18px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:16px}
.end b{font-family:'Libre Baskerville',Georgia,serif;font-weight:400;color:#d4b67a;font-size:11pt;display:block;margin-bottom:2px}
.end span{font-size:7.8pt;color:#cfcbbd}
.end a{flex:none;background:#b89256;color:#17231e;font-weight:700;font-size:8pt;border-radius:99px;padding:7px 12px;text-decoration:none}
`;

function beat(b, lines) {
  const p = P(b.posture), mb = b.type === 'MB';
  return '<div class="bt' + (mb ? ' mb' : '') + '" style="--pc:' + p.color + '"><div class="top"><span class="pct">' + esc(b.pos) + '</span><h3>' + esc(b.name) + '</h3>' +
    (b.type ? '<span class="tag ' + b.type + '">' + (mb ? STAR : '') + TN[b.type] + '</span>' : '') + (mb && b.fnLabel ? '<span class="fl">' + esc(b.fnLabel) + '</span>' : '') + '</div>' +
    '<div class="fn">' + md(b.fn) + '</div><div class="q">' + esc(b.prompt) + '</div>' +
    '<div class="lines">' + '<i></i>'.repeat(lines) + '</div></div>';
}

// Page plan: beats per page, tuned to fit Letter.
const plan = [[1, ['opening', 'core', 'inciting', 'call', 'mentorship']], [1, ['catalyst', 'threshold'], 2, ['rite', 'pivot4', 'shadowrising']], [2, ['ponr'], 3, ['pyrrhic', 'pivot7', 'mirage']], [3, ['allislost'], 4, ['reckoning', 'crisis', 'catharsis']], [4, ['climax', 'lastbeat']]];

let pages = '';
pages += '<section class="pg cover"><div class="eb">Storymetrics<sup>™</sup> · Free printable</div><h1>The Storymetrics Beat Sheet</h1>' +
  '<div class="sub">20 story beats, four acts, and the protagonist who changes along the way</div>' +
  '<p>Each stretch of your story has an archetypal posture: the stance your protagonist takes toward the conflict at that point. Fill in a beat at a time, in any order. Percentages are approximate; what a beat does matters more than where it lands.</p>' +
  '<div class="spine smx">' + UI.spine() + '</div>' +
  '<div class="legend smx">' + C.designations.map(d => '<div>' + UI.badge(d.code) + '<br>' + esc(d.def) + '</div>').join('') + '</div>' +
  '<div class="posgrid">' + C.postures.map(p => '<div class="po" style="--pc:' + p.color + '"><i>' + UI.icon(p.id) + '</i><div><b>' + esc(p.name) + '<small>' + esc(p.range) + '</small></b><span>' + esc(p.summary) + '</span></div></div>').join('') + '</div>' +
  '<div class="foot"><span>Storymetrics™ and Story Clock™ · © StoryCraft Academy, Inc.</span><b>storycraftacademy.org/storymetrics-beat-sheet</b></div></section>';

let first = true;
plan.forEach((pl, pi) => {
  let h = '<section class="pg">';
  if (pi === 0) h += '<div class="meta"><div>Working title</div><div>Protagonist</div><div>Primary Objective</div></div>';
  for (let i = 0; i < pl.length; i += 2) {
    const a = C.acts[pl[i] - 1], ids = pl[i + 1];
    const startsAct = ids[0] === C.beats.find(b => P(b.posture).act === a.n).id;
    if (startsAct) h += '<div class="ah"><div class="num">' + a.roman + '</div><div><div class="eb">Act ' + a.roman + ' · ' + esc(a.range) + '</div><h2>' + esc(a.name) + '</h2><div class="mv">' + esc(a.movement) + '</div></div></div>';
    let lastP = null;
    ids.forEach(id => {
      const b = C.beats.find(x => x.id === id), p = P(b.posture);
      if (p.id !== lastP) { h += '<div class="pos" style="--pc:' + p.color + '"><i>' + UI.icon(p.id) + '</i>' + esc(p.label) + ' · ' + esc(p.range) + ' <em>' + esc(p.name) + '</em></div>'; lastP = p.id; }
      h += beat(b, b.type === 'MB' ? 5 : 4);
    });
  }
  if (pi === plan.length - 1) h += '<div class="end"><div><b>Want the full Storymetrics method?</b><span>The Storymetrics Six-Month Novel Lab teaches every posture, the Braided Trifecta and the interactive worksheet while you draft your book with a small cohort.</span></div><a href="https://www.storycraftacademy.org/novel-lab">See the Novel Lab</a></div>';
  h += '<div class="foot"><span>The Storymetrics Beat Sheet · page ' + (pi + 2) + '</span><b>storycraftacademy.org/novel-lab</b></div></section>';
  pages += h;
});

const shared = fs.readFileSync(path.join(__dirname, '..', 'src', 'shared.css'), 'utf8');
fs.writeFileSync(path.join(__dirname, '.pdf.html'), '<!DOCTYPE html><html><head><meta charset="utf-8"><title>The Storymetrics Beat Sheet</title><style>' + shared + css + '</style></head><body>' + pages + '</body></html>');
console.log('wrote .pdf.html');
