// StoryCraft Pitch Days checkout (/pitch-days-checkout). Opens Kajabi's own checkout as soon as the page loads,
// styles it to match StoryCraft, shows which agent and time each line is for, and links the held times to the
// email typed in Kajabi's email box (pitch-day function, action "claim"), so writers enter it once.
// The order comes from /pitch-days through sessionStorage "spd-order".
(function () {
  'use strict';
  if (window.SPDCheckout) return;
  window.SPDCheckout = 1;
  var API = 'https://npvnnwusawhymxxznvrw.supabase.co/functions/v1/pitch-day';
  var order = null, bad = null, claimed = '', claiming = null, passing = false, wantOpen = true;
  try { order = JSON.parse(sessionStorage.getItem('spd-order') || 'null'); } catch (e) {}
  if (order && (!order.at || Date.now() - order.at > 72e5)) order = null;
  var BACK = '/pitch-days' + (order && order.test ? '?test=' + encodeURIComponent(order.test) : '');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ---- pictures: one matched set, drawn here ------------------------------------------------------
  function tile(bg, ink, art) {
    return '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="96" height="96" fill="' + bg + '"/><circle cx="78" cy="16" r="34" fill="#fff" opacity=".07"/><g fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + art + '</g></svg>';
  }
  var ART = {
    pitch: tile('#18656E', '#FFFDF7', '<path d="M18 26h38a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H36L25 66V56h-7a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z"/><path d="M24 37h26M24 46h16" stroke="#E9D8A6"/><path d="M70 42h8a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6h-4v9l-10-9H50a6 6 0 0 1-6-5"/>'),
    preread: tile('#417D6B', '#FFFDF7', '<path d="M26 16h30l14 14v46a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4z"/><path d="M56 16v14h14"/><path d="M32 42h28M32 52h28M32 62h16" stroke="#E9D8A6"/>'),
    slam: tile('#17231E', '#FFFDF7', '<path d="M40 16h16a4 4 0 0 1 4 4v24a12 12 0 0 1-24 0V20a4 4 0 0 1 4-4z"/><path d="M26 42a22 22 0 0 0 44 0M48 64v14M36 80h24" stroke="#E9D8A6"/>'),
    written: tile('#8A5A12', '#FFFDF7', '<path d="M20 72c10-2 14-8 20-8s8 8 16 8 10-4 20-4" stroke="#E9D8A6"/><path d="M34 54L66 20c4-4 12 4 8 8L42 62l-12 4z"/><path d="M60 26l8 8"/>'),
    course: tile('#2F4F6B', '#FFFDF7', '<rect x="16" y="22" width="64" height="42" rx="5"/><path d="M34 78h28"/><path d="M42 34l16 9-16 9z" stroke="#E9D8A6"/>'),
    practice: tile('#6B3F4F', '#FFFDF7', '<circle cx="34" cy="34" r="10"/><path d="M16 70c0-11 8-18 18-18s18 7 18 18"/><path d="M60 26h20M60 36h20M60 46h12" stroke="#E9D8A6"/>'),
    package: tile('#B58653', '#FFFDF7', '<path d="M18 34h60v42H18zM14 24h68v12H14zM48 24v52"/><path d="M48 24c-6-14-24-10-18 0M48 24c6-14 24-10 18 0" stroke="#17231E"/>'),
    gift: tile('#9B4A3C', '#FFFDF7', '<path d="M48 76S18 58 18 38c0-16 22-20 30-5 8-15 30-11 30 5 0 20-30 38-30 38z"/><path d="M48 44v16M40 52h16" stroke="#E9D8A6"/>')
  };
  function kindOf(title) {
    var t = title.toLowerCase();
    return !/pitch days?:/.test(t) ? '' : /pre-read/.test(t) ? 'preread' : /slam/.test(t) ? 'slam' : /written/.test(t) ? 'written' : /course/.test(t) ? 'course' : /practice/.test(t) ? 'practice' : /package/.test(t) ? 'package' : /pay it forward/.test(t) ? 'gift' : 'pitch';
  }
  var NOTE = { preread: 'Your query letter and first 5 pages are due 7 days before Pitch Day. No late files, no refund if you miss it.', written: 'Notes from an agent after Pitch Day', course: 'Yours to keep, at your own pace', practice: '30 minutes, one to one', package: 'The course plus a practice session', gift: 'Helps fund a free pitch for another writer' };

  // ---- styles ---------------------------------------------------------------------------------------
  var R = '#cart-root .sage-modal.cart.checkout-step';
  var css = '.spdc-opening #cart-root .sage-modal.cart:not(.checkout-step){opacity:0!important;pointer-events:none!important}' +
    '.spdc-opening #cart-root .sage-modal{animation:none!important;transition:none!important}' +
    R + '{--c-ink:#17231E;--c-teal:#18656E;--c-line:#ddd5c0;background:#F5F0E3!important;color:var(--c-ink)}' +
    R + ' .sage-modal__container,' + R + ' .sage-modal__content,' + R + ' .cart-body,' + R + ' .cart-content{background:#F5F0E3!important}' +
    R + ' .sage-modal__header{background:#17231E!important;border-bottom:4px solid #B58653!important}' +
    R + ' .sage-modal__header img{background:#F8F6F0;border-radius:10px;padding:6px 8px;box-sizing:content-box}' +
    R + ' .sage-modal__header button,' + R + ' .sage-modal__header button *{color:#FFFDF7!important}' +
    R + ' .checkout-cart{max-width:1120px;margin:0 auto!important;gap:28px!important;align-items:flex-start!important;padding:22px 20px 60px!important;box-sizing:border-box;background:transparent!important}' +
    R + ' .checkout-cart>section{background:#F8F6F0!important;border:1px solid var(--c-line)!important;border-radius:18px!important;padding:26px 28px!important;box-shadow:0 6px 24px rgba(23,35,30,.07);box-sizing:border-box;min-height:0!important;height:auto!important;max-height:none!important;margin:0!important}' +
    R + ' .checkout-cart-form-content{padding:0!important}' + R + ' .checkout-cart-form{flex:1 1 54%!important}' + R + ' .checkout-cart-summary{flex:1 1 46%!important;position:sticky;top:16px}' +
    R + ' h5.t-sage-heading-6:not([data-testid]),' + R + ' .spdc-h{font-family:"Libre Baskerville",Georgia,serif!important;font-weight:400!important;font-size:22px!important;line-height:1.3!important;color:var(--c-ink)!important;margin:0 0 8px}' +
    R + ' .sage-form-field{border-radius:10px!important;border-color:#cfc6ae!important;background:#F8F6F0!important}' +
    R + ' .sage-form-field:focus{border-color:var(--c-teal)!important;box-shadow:0 0 0 3px rgba(24,101,110,.18)!important}' +
    R + ' .cart-item{align-items:flex-start!important}' +
    R + ' .cart-item__media{position:relative;flex:0 0 68px!important;width:68px!important;height:68px!important;border:0!important;background:none!important}' +
    R + ' .cart-item__media .spdc-art{position:absolute;inset:0;border-radius:14px;overflow:hidden}' + R + ' .spdc-art svg{display:block;width:100%;height:100%}' +
    R + ' .cart-item__media.spdc-on>.cart-item__icon_container{display:none!important}' +
    R + ' .cart-item__media .cart-count{z-index:2;background:#B58653!important;color:#fff!important}' +
    R + ' .cart-item h6{font-size:16px!important;line-height:1.35!important;font-weight:700!important;color:var(--c-ink)!important}' +
    R + ' .cart-item h5[data-testid]{font-size:16px!important;white-space:nowrap;color:var(--c-ink)!important}' +
    R + ' .spdc-sub{display:block;font-size:14px;line-height:1.45;font-weight:400;color:#5d6a64;margin-top:3px}' + R + ' .spdc-sub b{color:var(--c-ink)}' +
    R + ' .sage-divider{background:#ebe4d2!important;border-color:#ebe4d2!important}' +
    R + ' .cart-primary-btn{background:var(--c-teal)!important;border-color:var(--c-teal)!important;color:#fff!important;border-radius:999px!important;min-height:52px;font-size:17px!important;font-weight:700!important}' +
    R + ' .cart-primary-btn[disabled]{background:#cdd8d3!important;border-color:#cdd8d3!important;color:#46544d!important}' +
    R + ' .form-submit-button{border-radius:999px!important}' +
    '.spdc-bar{max-width:1120px;margin:22px auto 0;padding:0 20px;box-sizing:border-box;color:#17231E;font-size:16px;line-height:1.5}' +
    '#cart-root .spdc-bar h1{font-family:"Libre Baskerville",Georgia,serif!important;font-weight:400!important;font-size:30px!important;line-height:1.3!important;letter-spacing:0!important;margin:0 0 6px!important;color:#17231E!important}.spdc-bar p{margin:0;font-size:16px;color:#46544d}' +
    '.spdc-time{font-variant-numeric:tabular-nums;font-weight:700;color:#18656E}' +
    '.spdc-bad{margin-top:14px;background:#fbeaea;border-left:4px solid #9b2c2c;border-radius:0 12px 12px 0;padding:12px 16px;color:#5f1c1c}#cart-root .spdc-bar a{color:#18656E!important;font-weight:700;text-decoration:underline}' +
    '.spdc-foot{margin-top:14px;font-size:14px;line-height:1.5;color:#5d6a64}' +
    '.spdc-page{text-align:center;font-size:16px}.spdc-page button,.spdc-page a.spdc-b{display:inline-block;margin:10px 6px 0;padding:13px 24px;border-radius:999px;border:0;background:#18656E;color:#fff;font:700 16px "Open Sans",sans-serif;cursor:pointer;text-decoration:none}.spdc-page a.spdc-b{background:none;color:#18656E;border:2px solid #18656E;padding:11px 22px}' +
    '@media(max-width:820px){' + R + ' .checkout-cart{flex-direction:column!important;padding:16px 12px 40px!important;gap:16px!important}' + R + ' .checkout-cart>section{width:100%!important;flex:none!important;padding:20px 18px!important;position:static!important}.spdc-bar{padding:0 14px;margin-top:16px}#cart-root .spdc-bar h1{font-size:25px!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---- the page behind the checkout --------------------------------------------------------------------
  function status(html) { var el = document.getElementById('spd-co-status'); if (el) { el.className = 'spdc-page'; el.innerHTML = html; } }
  function closedPage() {
    status('<p>Your order is still here.</p><button type="button" id="spdc-again">Return to checkout</button><a class="spdc-b" href="' + esc(BACK) + '">Change my order</a>');
    var b = document.getElementById('spdc-again'); if (b) b.onclick = open;
  }

  function open() {
    var tries = 0, d = document.documentElement;
    wantOpen = true; d.classList.add('spdc-opening');
    setTimeout(function () { d.classList.remove('spdc-opening'); }, 9000);
    (function step() {
      if (document.querySelector('#cart-root .checkout-step')) { d.classList.remove('spdc-opening'); return dress(); }
      var go = [].filter.call(document.querySelectorAll('#cart-root button'), function (b) { return /continue to checkout/i.test(b.textContent); })[0], cart = document.querySelector('.cart-button__wrap');
      if (go) go.click(); else if (cart && !document.querySelector('#cart-root .sage-modal--active')) cart.click();
      if (++tries < 80) setTimeout(step, 100); else { d.classList.remove('spdc-opening'); closedPage(); }
    })();
  }

  // ---- link the held times to the email ------------------------------------------------------------------
  function emailEl() { return document.querySelector('#cart-root pds-input[component-id="email"], #cart-root input[type="email"]'); }
  function email() { var e = emailEl(); return e ? String(e.value || '').trim().toLowerCase() : ''; }
  var MSG = {
    overlap: 'You already have a pitch with another agent at one of these times. <a href="@">Change your order</a>, then come back.',
    not_back_to_back: 'You already have a time with one of these agents, and extra time with the same agent in one weekend has to be back-to-back. <a href="@">Change your order</a>, then come back.',
    slam_already: 'You already have a page in this First Pages Slam. <a href="@">Take it out of your order</a>, then come back.',
    quantity: 'The number of items in your cart doesn’t match the times you chose, so we’ve paused your payment. You haven’t been charged. <a href="@">Go back to your order</a> and continue to checkout again.',
    no_hold: 'Your hold ran out and one of your times is gone. You haven’t been charged. <a href="@">Choose another time</a>.'
  };
  function claim(em) {
    if (!order || !order.cart || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return Promise.resolve();
    if (claiming && claiming.em === em) return claiming.p;
    var p = fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'claim', cart_token: order.cart, email: em }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var code = d.ok && d.held < order.n ? 'no_hold' : d.error;
        if (MSG[code]) { bad = { em: em, code: code }; claimed = ''; } else if (d.ok) { bad = null; claimed = em; }
        bar();
      }).catch(function () {}).then(function () { claiming = null; }); // no answer: the purchase webhook matches the order instead
    claiming = { em: em, p: p };
    return p;
  }
  document.addEventListener('click', function (e) { // Pay now waits for the link, and stops if a time is gone
    var b = e.target.closest && e.target.closest('#cart-root [data-testid="checkout-submit-button"]');
    if (!b || passing || !order || !order.cart) { if (b && order) paying(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    claim(email()).then(matches).then(function (ok) {
      if (!ok && !bad) { bad = { em: email(), code: 'quantity' }; claimed = ''; bar(); }
      if (bad) { var x = document.querySelector('.spdc-bad'); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      passing = true; paying(); b.click(); passing = false;
    });
  }, true);
  // Every held time has to be paid for: the cart's quantities must match what was chosen on /pitch-days.
  function matches() {
    if (bad && bad.code === 'quantity') bad = null;
    if (!order.q) return true;
    return fetch('/api/cart', { headers: { Accept: 'application/json' }, credentials: 'include', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (c) {
      var n = { pitch: 0, preread: 0, slam: 0 };
      c.data.items.forEach(function (i) { var k = kindOf(i.title || ''); if (k in n) n[k] += i.quantity; });
      return n.pitch === order.q.pitch && n.preread === order.q.preread && n.slam === order.q.slam;
    }).catch(function () { return true; });
  }
  function paying() { try { sessionStorage.setItem('spd-paying', String(Date.now())); } catch (e) {} }

  // ---- dress the checkout: heading, timer, pictures, details -------------------------------------------------
  function bar() {
    var m = document.querySelector('#cart-root .checkout-step .checkout-cart'); if (!m) return;
    var el = document.getElementById('spdc-bar'), has = order && order.cart;
    if (!el) { el = document.createElement('div'); el.id = 'spdc-bar'; el.className = 'spdc-bar'; var f = m.closest('form') || m; f.parentNode.insertBefore(el, f); }
    var html = '<h1>' + (has ? order.lines && order.lines.pitch ? 'Your time with ' + esc(order.who || 'your agent') + ' is almost yours' : 'Your First Pages Slam spot is almost yours' : 'Finish your StoryCraft Pitch Days order') + '</h1>' +
      '<p>' + (has ? '<span id="spdc-left"></span> ' : '') + '<a href="' + esc(BACK) + '">Change my order</a></p>' +
      (bad ? '<div class="spdc-bad" role="alert">' + MSG[bad.code].replace('@', esc(BACK)) + '</div>' : '');
    if (el.dataset.h !== html) { el.dataset.h = html; el.innerHTML = html; }
    tick();
  }
  function tick() {
    var x = document.getElementById('spdc-left'); if (!x || !order.until) return;
    var s = Math.max(0, Math.round((order.until - Date.now()) / 1000)), t = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
    x.innerHTML = s ? 'We’re holding ' + (order.n === 1 ? 'it' : 'everything') + ' for you for <span class="spdc-time">' + t + '</span>.' : 'Your hold has ended. We’ll check your times are still open when you pay.';
  }
  function dress() {
    var root = document.querySelector('#cart-root .checkout-step .checkout-cart'); if (!root) return;
    if (!document.getElementById('spdc-bar')) bar();
    [].forEach.call(root.querySelectorAll('.cart-item'), function (it) {
      var h = it.querySelector('h6'), m = it.querySelector('.cart-item__media'), k = h && kindOf(h.textContent); if (!k || !m) return; // Kajabi redraws these rows, so put back whatever is missing
      if (!m.querySelector('img,.spdc-art')) { var a = document.createElement('div'); a.className = 'spdc-art'; a.innerHTML = ART[k]; m.insertBefore(a, m.firstChild); m.classList.add('spdc-on'); }
      if (it.querySelector('.spdc-sub')) return;
      var lines = order && order.lines && order.lines[k] || [], sub = document.createElement('span');
      sub.className = 'spdc-sub';
      sub.innerHTML = lines.length ? (k === 'pitch' && order.q && order.q.pitch > 1 ? esc(order.q.pitch + ' pitch times at $' + order.each + ' each') + '<br>' : '') + lines.map(function (l) { return '<b>' + esc(l[0]) + '</b><br>' + esc(l[1]); }).join('<br>') : esc(NOTE[k] || '');
      if (sub.innerHTML) h.parentNode.insertBefore(sub, h.nextSibling);
    });
    var pay = root.querySelector('[data-testid="checkout-submit-button"]');
    if (pay && !document.getElementById('spdc-foot')) {
      var f = document.createElement('div'); f.id = 'spdc-foot'; f.className = 'spdc-foot';
      f.innerHTML = (order && order.cart ? 'Next, we’ll email your booking details and a link to My Pitch Days, where you add your book. Pitches can move to another agent or Pitch Day until 7 days before. ' : '') + 'Questions? <a href="mailto:pitch@storycraftacademy.org" style="color:#18656E">pitch@storycraftacademy.org</a>';
      pay.closest('.checkout-cart-summary').appendChild(f);
    }
    var e = emailEl();
    if (e && !e.dataset.spdc) {
      e.dataset.spdc = 1;
      ['pdsChange', 'change', 'focusout'].forEach(function (n) { e.addEventListener(n, function () { setTimeout(function () { var v = email(); if (v && v !== claimed) claim(v); }, 60); }); });
    }
    var v = email(); if (v && !claimed && !bad && !claiming && e !== document.activeElement) claim(v);
  }

  setInterval(function () {
    var on = document.querySelector('#cart-root .checkout-step');
    if (on) { wantOpen = false; dress(); tick(); }
    else if (!wantOpen && !document.querySelector('#cart-root .sage-modal--active')) { var s = document.getElementById('spd-co-status'); if (s && !s.querySelector('button')) closedPage(); }
  }, 500);

  function start() {
    status('<p>Opening your secure checkout…</p>');
    fetch('/api/cart', { headers: { Accept: 'application/json' }, credentials: 'include' }).then(function (r) { return r.json(); }).then(function (c) {
      if (!((c && c.data && c.data.items) || []).length) return status('<p>Your cart is empty.</p><a class="spdc-b" href="' + esc(BACK) + '">Choose your times</a>');
      open();
    }).catch(open);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
