// Makes the Kajabi Custom Code blocks for one Storymetrics page from its private text file.
// Run from the repo root:
//   node storymetrics/kajabi-blocks.js ws  path/to/data.ws.js
//   node storymetrics/kajabi-blocks.js ref path/to/data.js
// Writes storymetrics/.kajabi/<page>_NN.txt (git-ignored), one JSON-escaped block per file,
// in page order. The text files themselves live in the StoryCraft Admin project, never here.
const fs = require('fs'), path = require('path');
const [page, file] = process.argv.slice(2);
const MOUNT = { ws: 'smx-ws', ref: 'smx-ref' }[page], SCRIPT = { ws: 'worksheet', ref: 'reference' }[page];
if (!MOUNT || !file) { console.error('usage: node storymetrics/kajabi-blocks.js <ws|ref> <data file>'); process.exit(1); }

const raw = fs.readFileSync(file, 'utf8');
const data = raw.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');
if (/<\/script/i.test(data)) throw new Error('data contains </script');
new Function(data + ';if(!SMX.postures)throw 0'); // must define SMX

const LIM = 18000, blocks = [];
for (let i = 0, k = 0; i < data.length; i += LIM, k++)
  blocks.push('<script type="text/plain" data-smx-part="' + k + '">' + data.slice(i, i + LIM) + '</script>');
blocks.push(
  '<script>(function(){var ps=[].slice.call(document.querySelectorAll("script[data-smx-part]"));' +
  'ps.sort(function(a,b){return a.getAttribute("data-smx-part")-b.getAttribute("data-smx-part")});' +
  'var s=document.createElement("script");s.text=ps.map(function(e){return e.textContent}).join("");document.body.appendChild(s);})();</script>' +
  '<div id="' + MOUNT + '" class="smx"><noscript>This tool needs JavaScript turned on.</noscript></div>' +
  '<script src="https://storycraft-2026.github.io/course-tools/storymetrics/' + SCRIPT + '.js"></script>');

const out = path.join(__dirname, '.kajabi');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.startsWith(page + '_')) fs.unlinkSync(path.join(out, f));
blocks.forEach((b, k) => fs.writeFileSync(path.join(out, page + '_' + String(k).padStart(2, '0') + '.txt'), JSON.stringify(b)));
console.log(page, blocks.length, 'blocks:', blocks.map(b => b.length).join(', '));
