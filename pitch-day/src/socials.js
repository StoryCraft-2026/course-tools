// Website and social links, shared by the agent sign-up page and the Agent Portal (build.js puts it in both).
// Agents type a handle; the first part of the link is already there. A pasted link or @handle works too.
// The agent-portal function has its own copy of these rules (cleanSocials) and builds the public links.
window.SCSocials = (function () {
  'use strict';
  var L = [
    { k: 'website', n: 'Website', pre: 'https://', ph: 'youragency.com', re: /^[^\s\/]+\.[^\s\/.]{2,}(\/\S*)?$/ },
    { k: 'instagram', n: 'Instagram', pre: 'instagram.com/', ph: 'yourhandle', d: /^instagram\.com\//i },
    { k: 'threads', n: 'Threads', pre: 'threads.com/@', ph: 'yourhandle', d: /^threads\.(com|net)\//i },
    { k: 'facebook', n: 'Facebook', pre: 'facebook.com/', ph: 'yourpage', d: /^(facebook|fb)\.com\//i, re: /^([\w.\-]+(\/[\w.\-]+){0,2}|profile\.php\?id=\d+)$/ },
    { k: 'tiktok', n: 'TikTok', pre: 'tiktok.com/@', ph: 'yourhandle', d: /^tiktok\.com\//i },
    { k: 'youtube', n: 'YouTube', pre: 'youtube.com/@', ph: 'yourchannel', d: /^youtube\.com\//i, re: /^((channel|c|user)\/)?[\w.\-]+$/ },
    { k: 'substack', n: 'Substack', pre: 'substack.com/@', ph: 'yourhandle', d: /^substack\.com\//i },
    { k: 'x', n: 'X', pre: 'x.com/', ph: 'yourhandle', d: /^(x|twitter)\.com\//i },
    { k: 'bluesky', n: 'Bluesky', pre: 'bsky.app/profile/', ph: 'yourhandle.bsky.social', d: /^bsky\.app\/profile\//i }
  ];
  var by = {}; L.forEach(function (p) { by[p.k] = p; });
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clean(k, v) { // what the agent typed -> just the part after the prefix
    var p = by[k];
    v = String(v || '').trim().replace(/^https?:\/\//i, '');
    if (k === 'website') return v.replace(/\/+$/, '');
    v = v.replace(/^(www|m|mobile)\./i, '').replace(p.d, '');
    if (!/^profile\.php\?id=\d+/.test(v)) v = v.replace(/[?#].*$/, '');
    else v = v.replace(/&.*$/, '');
    v = v.replace(/^@+/, '').replace(/\/+$/, '');
    if (k === 'bluesky' && v && v.indexOf('.') < 0) v += '.bsky.social';
    return v;
  }
  function ok(k, v) { v = clean(k, v); return !v || (v.length <= 200 && (by[k].re || /^[\w.\-]+$/).test(v)); }
  function url(k, v) {
    v = clean(k, v);
    if (!v || !ok(k, v)) return '';
    if (k === 'website') return 'https://' + v;
    if (k === 'substack' && /\.substack\.com$/i.test(v)) return 'https://' + v;
    if (k === 'youtube' && v.indexOf('/') > 0) return 'https://www.youtube.com/' + v;
    return 'https://' + (/^(x|threads|bsky|substack)\./.test(by[k].pre) ? '' : 'www.') + by[k].pre + v;
  }
  function links(vals) { return L.map(function (p) { return { l: p.n, u: url(p.k, vals && vals[p.k]) }; }).filter(function (x) { return x.u; }); }
  return { list: L, clean: clean, ok: ok, url: url, links: links, esc: esc };
})();
