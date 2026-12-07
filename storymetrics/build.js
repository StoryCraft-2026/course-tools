// Builds storymetrics/worksheet.js and storymetrics/reference.js from storymetrics/src/.
// Run from the repo root: node storymetrics/build.js   (no dependencies)
//
// These files hold the design and behaviour only. The Storymetrics text (postures, beats,
// glossary) is NOT in this repo: it sits in the members-only section of each Kajabi page and
// defines window.SMX. Each built file waits for SMX, adds its stylesheet, then draws the page.
const fs = require('fs'), path = require('path');
const dir = __dirname, src = n => fs.readFileSync(path.join(dir, 'src', n), 'utf8');

const css = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}');
const js = s => s.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');

for (const [name, page, mount] of [['worksheet', 'ws', 'smx-ws'], ['reference', 'ref', 'smx-ref']]) {
  const style = css(src('shared.css') + '\n' + src(page + '.css'));
  const code = js(src('shared.js') + '\n' + src(page + '.js'));
  const out =
    '/* Storymetrics ' + name + ' (design + behaviour). Built from storymetrics/src by build.js. Edit src, not this file. */\n' +
    '!function(){var CSS=' + JSON.stringify(style) + ',tries=0;\n' +
    'function boot(){if(!document.getElementById(' + JSON.stringify(mount) + '))return;' +
    'if(!window.SMX){if(++tries<200)setTimeout(boot,50);return}' +
    'if(!document.getElementById("smx-css-' + page + '")){var st=document.createElement("style");st.id="smx-css-' + page + '";st.textContent=CSS;document.head.appendChild(st)}\n' +
    code + '\n}\n' +
    'document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot()}();\n';
  new Function(out); // syntax check
  fs.writeFileSync(path.join(dir, name + '.js'), out);
  console.log(name + '.js', out.length, 'bytes');
}
