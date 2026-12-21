// Builds collective/tour.js from collective/src/tour.html (markup and styles) and collective/src/tour.js (behaviour).
// Run: node collective/build.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const markup = fs.readFileSync(path.join(dir, 'src', 'tour.html'), 'utf8');
const script = fs.readFileSync(path.join(dir, 'src', 'tour.js'), 'utf8');

const out = `/* StoryCraft Academy · Start Here app tour for /collective. Built from collective/src by collective/build.js; edit those files, not this one. */
(function () {
  var mount = document.getElementById('schMount');
  if (!mount || document.getElementById('schRoot')) return;
  mount.innerHTML = ${JSON.stringify(markup)};
})();
${script}`;

// Escape anything outside ASCII so the script reads the same whatever character set the browser assumes.
const ascii = out.replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
fs.writeFileSync(path.join(dir, 'tour.js'), ascii);
console.log('wrote collective/tour.js', ascii.length, 'bytes');
