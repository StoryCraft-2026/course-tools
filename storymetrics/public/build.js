// Builds the public Storymetrics beat sheet:
//   storymetrics/sm-beat-sheet.css and storymetrics/sm-beat-sheet.js  (served from GitHub Pages)
//   storymetrics/.kajabi/bs_*.txt                                (static page HTML for the Kajabi Custom Code blocks)
// Run from the repo root: node storymetrics/public/build.js
const fs = require('fs'), path = require('path');
const dir = __dirname, root = path.join(dir, '..');
const BASE = 'https://storycraft-2026.github.io/course-tools/storymetrics/';
const page = require('./page.js');
const C = require('./content.json');
const css = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}');
const js = s => s.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');

// shared.css brings the members' fonts; the public page uses the Storymetrics fonts, loaded by a <link> in the first Kajabi block.
const style = css(fs.readFileSync(path.join(root, 'src', 'shared.css'), 'utf8').replace(/@import url\([^)]*\);/g, '') + '\n' + fs.readFileSync(path.join(dir, 'bs.css'), 'utf8'));
fs.writeFileSync(path.join(root, 'sm-beat-sheet.css'), '/* Storymetrics public beat sheet styles. Built by storymetrics/public/build.js. */\n' + style);

const data = 'var SMX=(function(){var D=' + JSON.stringify(C) + ';\n' +
  'function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}\n' +
  'function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}\n' +
  'D.slug=slug;D.esc=esc;D.md=esc;D.typeNames={MB:"Major Beat",SB:"Sector Beat",RB:"Resonance Beat",PV:"Pivot",GT:"Gate",FT:"First Test"};\n' +
  'D.postureById=function(id){for(var i=0;i<D.postures.length;i++)if(D.postures[i].id===id)return D.postures[i]};\n' +
  'D.beatById=function(id){for(var i=0;i<D.beats.length;i++)if(D.beats[i].id===id)return D.beats[i]};\n' +
  'D.postures.forEach(function(p){D.glossary.push({t:p.name,a:[p.short],d:p.summary,k:p.label+" · "+p.range,posture:p.id})});\n' +
  'return D})();';
const code = js(data + '\n' + fs.readFileSync(path.join(root, 'src', 'shared.js'), 'utf8') + '\n' + fs.readFileSync(path.join(dir, 'bs.js'), 'utf8'));
const out = '/* Storymetrics public beat sheet behaviour. Built by storymetrics/public/build.js. Edit storymetrics/public, not this file. */\n' +
  '!function(){function boot(){\n' + code + '\n}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot()}();\n';
new Function(out);
fs.writeFileSync(path.join(root, 'sm-beat-sheet.js'), out);

// Kajabi blocks
const FONTS = 'https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,300;0,400;0,600;0,700;0,800;1,400&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap';
// ?v= is a hash of each file, so browsers fetch a new copy as soon as it changes (GitHub Pages caches for 10 minutes).
const ver = s => require('crypto').createHash('md5').update(s).digest('hex').slice(0, 8);
const LINK = '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="' + FONTS + '"><link rel="stylesheet" href="' + BASE + 'sm-beat-sheet.css?v=' + ver(style) + '">';
const SCRIPT = '<script src="' + BASE + 'sm-beat-sheet.js?v=' + ver(out) + '" defer></script>';
const kdir = path.join(root, '.kajabi');
fs.mkdirSync(kdir, { recursive: true });
fs.readdirSync(kdir).filter(f => f.startsWith('bs_')).forEach(f => fs.unlinkSync(path.join(kdir, f)));
const S = page.sections, all = [];
Object.keys(S).forEach(sec => S[sec].forEach((b, i) => {
  let h = b;
  if (sec === 'top' && i === 0) h = LINK + h;
  if (sec === 'bottom' && i === S.bottom.length - 1) h = h + SCRIPT;
  if (h.length > 18500) console.warn('BIG BLOCK', sec, i, h.length);
  fs.writeFileSync(path.join(kdir, 'bs_' + sec + '_' + String(i).padStart(2, '0') + '.txt'), JSON.stringify(h));
  all.push({ sec, i, h });
}));
console.log('sm-beat-sheet.css', style.length, '| sm-beat-sheet.js', out.length);
console.log(all.map(x => x.sec + '_' + x.i + ':' + x.h.length).join('  '));

// Local preview (git-ignored): local css/js, a stand-in for the Kajabi form
const fake = '<div class="smx bs bs--dark" style="padding:0 0 90px"><form style="max-width:520px;margin:0 auto;display:grid;gap:10px;padding:0 18px"><input placeholder="Name" style="padding:14px;border-radius:8px;border:0"><input placeholder="Email" style="padding:14px;border-radius:8px;border:0"><button class="bs-btn bs-btn--gold" style="justify-content:center">Send me the free guides</button></form></div>';
let html = all.map(x => x.h + (x.sec === 'formIntro' ? fake : '')).join('\n')
  .replace(/https:\/\/storycraft-2026\.github\.io\/course-tools\/storymetrics\/(sm-beat-sheet\.(css|js))\?v=\w+/g, (m, f) => 'file://' + path.join(root, f));
fs.writeFileSync(path.join(kdir, 'bs_preview.html'), '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preview</title></head><body style="margin:0">' + html + '</body></html>');
