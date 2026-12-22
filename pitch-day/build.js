// Builds pitch-day/writers.js, agents.js, portal.js, mine.js (My Pitch Days) and scholarships.js (StoryCraft's review page) from src/.
// Run from the repo root: node pitch-day/build.js   (needs: npm i -g terser)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const dir = __dirname;
for (const [name, mount] of [['writers', 'spd-mount'], ['agents', 'apd-mount'], ['portal', 'apo-mount'], ['mine', 'mpd-mount'], ['scholarships', 'pda-mount']]) {
  const html = fs.readFileSync(path.join(dir, 'src', name + '.html'), 'utf8');
  const srcs = (name === 'agents' || name === 'portal' ? ['socials.js'] : name === 'scholarships' ? ['staff.js'] : []).concat(name + '.js').map((f) => path.join(dir, 'src', f));
  const js = execFileSync('terser', [...srcs, '-c', '-m'], { encoding: 'utf8' });
  const out = '/* StoryCraft Pitch Day ' + name + ' page. Built from pitch-day/src by build.js. Edit src, not this file. */\n' +
    '!function(){var m=document.getElementById(' + JSON.stringify(mount) + ');m&&(m.outerHTML=' + JSON.stringify(html) + ')}();\n' + js;
  fs.writeFileSync(path.join(dir, name + '.js'), out);
  new Function(out); // syntax check
  console.log(name + '.js', out.length, 'bytes');
}
// checkout.js has no page HTML of its own: it dresses Kajabi's checkout on /pitch-days-checkout.
{
  const out = '/* StoryCraft Pitch Days checkout. Built from pitch-day/src by build.js. Edit src, not this file. */\n' + execFileSync('terser', [path.join(dir, 'src', 'checkout.js'), '-c', '-m'], { encoding: 'utf8' });
  fs.writeFileSync(path.join(dir, 'checkout.js'), out);
  console.log('checkout.js', out.length, 'bytes');
}
