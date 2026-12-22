/* StoryCraft Academy \u00b7 Start Here app tour for /collective. Built from collective/src by collective/build.js; edit those files, not this one. */
(function () {
  var mount = document.getElementById('schMount');
  if (!mount || document.getElementById('schRoot')) return;
  mount.innerHTML = "<div id=\"schRoot\" aria-label=\"A tappable tour of the StoryCraft app\">\n  <div class=\"sch-trail\" role=\"tablist\" aria-label=\"Tour stops\"></div>\n  <div class=\"sch-head\"></div>\n  <div class=\"sch-stage\">\n    <div class=\"sch-phonewrap\">\n      <span class=\"sch-tw sch-tw1\" aria-hidden=\"true\"></span>\n      <span class=\"sch-tw sch-tw2\" aria-hidden=\"true\"></span>\n      <span class=\"sch-tw sch-tw3\" aria-hidden=\"true\"></span>\n      <div class=\"sch-phone\">\n        <div class=\"sch-screen\">\n          <div class=\"sch-film\"></div>\n        </div>\n      </div>\n      <div class=\"sch-burst\" aria-hidden=\"true\"></div>\n    </div>\n    <div class=\"sch-ctl\"></div>\n    <div class=\"sch-note\" aria-live=\"polite\"></div>\n  </div>\n</div>\n\n<style>\n@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Lato:wght@400;700;900&display=swap');\n\n#schRoot {\n  --sch-teal: #18656E; --sch-teal-dark: #0F4A51; --sch-cream: #F0EEE6; --sch-paper: #FFFDF8;\n  --sch-gold: #C9A227; --sch-gold-deep: #7A5F12; --sch-noir: #17231E; --sch-muted: #4C5A54;\n  --sch-edge: #E6DFCB; --sch-tape: rgba(201, 178, 122, 0.78);\n  --sch-serif: 'Cormorant Garamond', Georgia, serif; --sch-sans: 'Lato', Arial, sans-serif;\n  box-sizing: border-box !important; width: 100% !important; max-width: 960px !important; margin: 0 auto !important; padding: 10px 10px 30px !important;\n  font-family: var(--sch-sans) !important; font-size: 17px !important; line-height: 1.55 !important; color: var(--sch-noir) !important; text-align: left !important;\n}\n#schRoot *, #schRoot *::before, #schRoot *::after { box-sizing: border-box !important; }\n#schRoot button {\n  -webkit-appearance: none !important; appearance: none !important; background: none !important; border: 0 !important; margin: 0 !important; padding: 0 !important;\n  font: inherit !important; color: inherit !important; cursor: pointer !important; border-radius: 0 !important; box-shadow: none !important;\n  text-transform: none !important; letter-spacing: 0 !important; min-width: 0 !important; min-height: 0 !important; width: auto; line-height: inherit !important;\n  -webkit-tap-highlight-color: transparent !important; touch-action: manipulation !important;\n}\n#schRoot p, #schRoot h3 { margin: 0 !important; padding: 0 !important; }\n#schRoot :focus-visible { outline: 3px solid var(--sch-teal) !important; outline-offset: 3px !important; }\n\n/* ---------- the trail of stars ---------- */\n#schRoot .sch-trail {\n  position: relative !important; display: flex !important; justify-content: space-between !important; align-items: flex-start !important;\n  gap: 2px !important; max-width: 820px !important; margin: 0 auto 34px !important; padding: 0 4px !important;\n}\n#schRoot .sch-trail::before {\n  content: '' !important; position: absolute !important; left: 28px !important; right: 28px !important; top: 16px !important; height: 0 !important;\n  border-top: 2px dotted rgba(122, 95, 18, 0.45) !important;\n}\n#schRoot .sch-star {\n  position: relative !important; display: flex !important; flex-direction: column !important; align-items: center !important; gap: 6px !important;\n  flex: 1 1 0 !important; padding: 0 !important;\n}\n#schRoot .sch-star svg {\n  display: block !important; width: 34px !important; height: 34px !important; padding: 5px !important; border-radius: 50% !important;\n  background: var(--sch-paper) !important; box-shadow: 0 0 0 1px var(--sch-edge) !important; fill: var(--sch-paper) !important; stroke: var(--sch-gold-deep) !important; stroke-width: 1.4 !important;\n  transition: transform 0.3s ease, fill 0.3s ease, background 0.3s ease !important;\n}\n#schRoot .sch-star.is-done svg { fill: var(--sch-gold) !important; stroke: var(--sch-gold-deep) !important; }\n#schRoot .sch-star.is-on svg { fill: var(--sch-gold) !important; background: var(--sch-teal) !important; stroke: var(--sch-gold) !important; transform: scale(1.22) rotate(45deg) !important; }\n#schRoot .sch-star-l { font-size: 12.5px !important; line-height: 1.2 !important; font-weight: 700 !important; color: var(--sch-muted) !important; text-align: center !important; }\n#schRoot .sch-star.is-on .sch-star-l { color: var(--sch-teal-dark) !important; }\n@media (hover: hover) {\n  #schRoot .sch-star:hover svg { transform: scale(1.14) !important; }\n  #schRoot .sch-star.is-on:hover svg { transform: scale(1.22) rotate(45deg) !important; }\n  #schRoot .sch-hit:hover { background: rgba(24, 101, 110, 0.10) !important; }\n  #schRoot .sch-link:hover { color: var(--sch-teal-dark) !important; }\n  #schRoot .sch-btn:hover { background: var(--sch-teal-dark) !important; }\n  #schRoot .sch-btn.is-ghost:hover { background: rgba(24, 101, 110, 0.08) !important; }\n  #schRoot .sch-btn.is-gold:hover { background: #B8901C !important; }\n}\n\n/* phones only: the stop's name above the phone, and Back / Next right under it */\n#schRoot .sch-head, #schRoot .sch-ctl { display: none !important; }\n\n/* ---------- stage ---------- */\n#schRoot .sch-stage { display: flex !important; align-items: center !important; justify-content: center !important; gap: 64px !important; }\n#schRoot .sch-phonewrap { position: relative !important; flex: 0 0 auto !important; width: 300px !important; scroll-margin-top: 18px !important; }\n#schRoot .sch-phonewrap::before {\n  content: '' !important; position: absolute !important; inset: 18px -26px -14px -26px !important; z-index: 0 !important;\n  background: var(--sch-paper) !important; border: 1px solid var(--sch-edge) !important; border-radius: 10px !important;\n  transform: rotate(-3.5deg) !important; box-shadow: 0 10px 30px rgba(23, 35, 30, 0.10) !important;\n  background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(24, 101, 110, 0.10) 27px, rgba(24, 101, 110, 0.10) 28px) !important;\n}\n#schRoot .sch-phone {\n  position: relative !important; z-index: 1 !important; padding: 10px !important; border-radius: 40px !important; background: var(--sch-noir) !important;\n  box-shadow: 0 22px 44px rgba(23, 35, 30, 0.28), inset 0 0 0 2px #2c3a34 !important;\n}\n#schRoot .sch-screen {\n  position: relative !important; overflow: hidden !important; width: 100% !important; aspect-ratio: 540 / 1092 !important;\n  border-radius: 31px !important; background: var(--sch-cream) !important; isolation: isolate !important;\n  /* keeps the rounded corners clipping on iPhones while the screenshot slides */\n  -webkit-mask-image: -webkit-radial-gradient(white, black) !important; transform: translateZ(0) !important;\n}\n#schRoot .sch-film {\n  position: absolute !important; left: 0 !important; top: 0 !important; width: 100% !important; aspect-ratio: 540 / 1092 !important;\n  transform: translateY(var(--sch-pan, 0px)) !important; transition: transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1) !important;\n}\n#schRoot .sch-frame {\n  position: absolute !important; inset: 0 !important; background-repeat: no-repeat !important; background-size: 800% 100% !important;\n  opacity: 0 !important; transition: opacity 0.35s ease !important;\n}\n#schRoot.sch-ready .sch-frame.is-on { opacity: 1 !important; }\n#schRoot .sch-layer { position: absolute !important; inset: 0 !important; }\n#schRoot .sch-loading {\n  position: absolute !important; inset: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; padding: 24px !important;\n  font-family: var(--sch-serif) !important; font-style: italic !important; font-size: 20px !important; color: var(--sch-muted) !important; text-align: center !important;\n}\n#schRoot.sch-ready .sch-loading { display: none !important; }\n\n/* tappable areas on the screenshot */\n#schRoot .sch-hit { position: absolute !important; z-index: 2 !important; border-radius: 10px !important; }\n\n/* ---------- the circled spot ---------- */\n#schRoot .sch-mark { position: absolute !important; z-index: 3 !important; transform: translate(-50%, -50%) !important; display: block !important; }\n#schRoot .sch-mark.is-static { pointer-events: none !important; }\n#schRoot .sch-mark.is-long .sch-dim, #schRoot .sch-mark.is-long .sch-pulse { border-radius: 16px !important; }\n#schRoot .sch-dim {\n  position: absolute !important; inset: -3px !important; border-radius: 50% / 50% !important; pointer-events: none !important;\n  box-shadow: 0 0 0 1200px rgba(23, 35, 30, 0.30) !important; opacity: 0; animation: schFade 0.5s ease 0.15s forwards !important;\n}\n#schRoot .sch-ring { position: absolute !important; inset: -9px -9px !important; width: calc(100% + 18px) !important; height: calc(100% + 18px) !important; overflow: visible !important; pointer-events: none !important; }\n#schRoot .sch-ring path { fill: none !important; stroke-linecap: round !important; stroke-linejoin: round !important; stroke-dasharray: 1 !important; stroke-dashoffset: 1; animation: schDraw 0.85s cubic-bezier(0.5, 0, 0.2, 1) 0.3s forwards !important; }\n#schRoot .sch-ring .sch-ring-under { stroke: rgba(23, 35, 30, 0.55) !important; stroke-width: 6.5px !important; }\n#schRoot .sch-ring .sch-ring-top { stroke: var(--sch-gold) !important; stroke-width: 3.5px !important; }\n#schRoot .sch-pulse {\n  position: absolute !important; inset: -9px !important; border-radius: 50% / 50% !important; pointer-events: none !important;\n  border: 2px solid var(--sch-gold) !important; opacity: 0; animation: schPulse 2.2s ease-out 1.3s infinite !important;\n}\n#schRoot .sch-tag {\n  position: absolute !important; z-index: 4 !important; white-space: nowrap !important; pointer-events: none !important;\n  display: flex !important; align-items: center !important; gap: 4px !important;\n  padding: 3px 11px 5px !important; border-radius: 9px !important; background: var(--sch-paper) !important; border: 1.5px solid var(--sch-gold) !important;\n  box-shadow: 0 5px 14px rgba(23, 35, 30, 0.25) !important;\n  font-family: var(--sch-serif) !important; font-style: italic !important; font-weight: 700 !important; font-size: 18px !important; line-height: 1.15 !important; color: var(--sch-noir) !important;\n  opacity: 0; animation: schTag 0.45s cubic-bezier(0.2, 1.4, 0.4, 1) 1s forwards !important;\n}\n#schRoot .sch-tag svg { flex: 0 0 auto !important; width: 17px !important; height: 17px !important; fill: none !important; stroke: var(--sch-gold-deep) !important; stroke-width: 2.2 !important; stroke-linecap: round !important; stroke-linejoin: round !important; }\n#schRoot .sch-tag.is-top { bottom: calc(100% + 16px) !important; --sch-r: -2deg; }\n#schRoot .sch-tag.is-bottom { top: calc(100% + 16px) !important; --sch-r: 2deg; }\n#schRoot .sch-tag.is-bottom svg { transform: rotate(180deg) !important; }\n#schRoot .sch-tag.is-center { left: 50% !important; --sch-x: -50%; }\n#schRoot .sch-tag.is-start { left: 0 !important; --sch-x: 0%; }\n#schRoot .sch-tag.is-end { right: 0 !important; --sch-x: 0%; }\n\n/* little stars around the phone */\n#schRoot .sch-tw { position: absolute !important; z-index: 2 !important; width: 22px !important; height: 22px !important; background: var(--sch-gold) !important;\n  clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%) !important; animation: schTwinkle 3.6s ease-in-out infinite !important; }\n#schRoot .sch-tw1 { top: -14px !important; right: -30px !important; }\n#schRoot .sch-tw2 { top: 38% !important; left: -44px !important; width: 15px !important; height: 15px !important; animation-delay: 1.2s !important; }\n#schRoot .sch-tw3 { bottom: 24px !important; right: -40px !important; width: 28px !important; height: 28px !important; animation-delay: 2.1s !important; }\n\n#schRoot .sch-burst { position: absolute !important; left: 50% !important; top: 42% !important; width: 0 !important; height: 0 !important; z-index: 5 !important; pointer-events: none !important; }\n#schRoot .sch-burst i {\n  position: absolute !important; left: -9px !important; top: -9px !important; width: 18px !important; height: 18px !important; background: var(--sch-gold) !important;\n  clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%) !important;\n  opacity: 0; animation: schBurst 1.1s cubic-bezier(0.15, 0.7, 0.3, 1) forwards !important;\n}\n\n/* ---------- the note beside the phone ---------- */\n#schRoot .sch-note {\n  position: relative !important; flex: 1 1 0 !important; max-width: 430px !important; min-height: 448px !important;\n  display: flex !important; flex-direction: column !important;\n  padding: 38px 32px 28px !important; background: var(--sch-paper) !important; border: 1px solid var(--sch-edge) !important; border-radius: 6px !important;\n  box-shadow: 0 14px 34px rgba(23, 35, 30, 0.13) !important;\n}\n#schRoot .sch-note::before, #schRoot .sch-note::after {\n  content: '' !important; position: absolute !important; top: -13px !important; width: 92px !important; height: 26px !important; background: var(--sch-tape) !important;\n  box-shadow: 0 1px 3px rgba(23, 35, 30, 0.12) !important;\n}\n#schRoot .sch-note::before { left: -22px !important; transform: rotate(-32deg) !important; }\n#schRoot .sch-note::after { right: -22px !important; transform: rotate(31deg) !important; }\n#schRoot .sch-kicker { font-size: 13.5px !important; font-weight: 900 !important; letter-spacing: 0.04em !important; color: var(--sch-gold-deep) !important; margin-bottom: 6px !important; }\n#schRoot .sch-title { font-family: var(--sch-serif) !important; font-variant-numeric: lining-nums !important; font-weight: 700 !important; font-size: 35px !important; line-height: 1.08 !important; color: var(--sch-teal-dark) !important; text-transform: none !important; letter-spacing: 0 !important; margin-bottom: 12px !important; }\n#schRoot .sch-body { font-size: 17px !important; line-height: 1.55 !important; color: var(--sch-noir) !important; }\n#schRoot .sch-body + .sch-body { margin-top: 10px !important; }\n#schRoot .sch-link { display: inline-block !important; margin-top: 12px !important; font-weight: 700 !important; font-size: 16px !important; color: var(--sch-teal) !important; text-decoration: underline !important; text-underline-offset: 3px !important; }\n#schRoot .sch-nav { display: flex !important; gap: 10px !important; margin-top: auto !important; padding-top: 22px !important; }\n#schRoot .sch-btn {\n  flex: 1 1 auto !important; padding: 13px 18px !important; border-radius: 8px !important; background: var(--sch-teal) !important; color: var(--sch-cream) !important;\n  font-weight: 700 !important; font-size: 16px !important; line-height: 1.2 !important; text-align: center !important; text-decoration: none !important; transition: background 0.2s ease, transform 0.15s ease !important;\n}\n#schRoot .sch-btn:active { transform: translateY(1px) !important; }\n#schRoot .sch-btn.is-ghost { flex: 0 0 auto !important; background: transparent !important; color: var(--sch-teal-dark) !important; box-shadow: inset 0 0 0 1.5px var(--sch-teal) !important; }\n#schRoot .sch-btn.is-gold { background: var(--sch-gold) !important; color: var(--sch-noir) !important; }\n#schRoot .sch-btn[disabled] { visibility: hidden !important; }\n#schRoot .sch-note.is-swap > * { animation: schRise 0.4s ease both !important; }\n\n@keyframes schDraw { to { stroke-dashoffset: 0; } }\n@keyframes schFade { to { opacity: 1; } }\n@keyframes schPulse { 0% { opacity: 0.85; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(1.32); } }\n@keyframes schTag { from { opacity: 0; transform: translateX(var(--sch-x, 0)) rotate(var(--sch-r, 0deg)) scale(0.6); } to { opacity: 1; transform: translateX(var(--sch-x, 0)) rotate(var(--sch-r, 0deg)) scale(1); } }\n@keyframes schTwinkle { 0%, 100% { opacity: 0.35; transform: scale(0.7) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(20deg); } }\n@keyframes schBurst { 0% { opacity: 1; transform: translate(0, 0) scale(0.3) rotate(0deg); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.25) rotate(160deg); } }\n@keyframes schRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }\n\n/* ---------- small screens ---------- */\n@media (max-width: 860px) {\n  #schRoot .sch-stage { gap: 40px !important; }\n  #schRoot .sch-phonewrap::before { inset: 18px -16px -14px -16px !important; }\n  #schRoot .sch-star-l { display: none !important; }\n  #schRoot .sch-trail { max-width: 420px !important; margin-bottom: 26px !important; }\n  #schRoot .sch-trail::before { left: 18px !important; right: 18px !important; }\n}\n@media (max-width: 720px) {\n  #schRoot { padding: 6px 8px 22px !important; }\n  #schRoot .sch-trail { margin-bottom: 14px !important; }\n  #schRoot .sch-head { display: flex !important; flex-direction: column !important; justify-content: center !important; min-height: 84px !important; max-width: 340px !important; margin: 0 auto 14px !important; text-align: center !important; }\n  #schRoot .sch-head .sch-kicker { margin-bottom: 2px !important; }\n  #schRoot .sch-head .sch-title { font-size: 27px !important; margin-bottom: 0 !important; }\n  #schRoot .sch-ctl { display: flex !important; gap: 10px !important; width: 100% !important; max-width: 330px !important; }\n  #schRoot .sch-ctl .sch-btn { padding: 13px 14px !important; white-space: nowrap !important; }\n  #schRoot .sch-ctl .sch-btn[disabled] { display: none !important; }\n  #schRoot .sch-note .sch-kicker, #schRoot .sch-note .sch-title, #schRoot .sch-note .sch-nav { display: none !important; }\n  #schRoot .sch-stage { flex-direction: column !important; gap: 18px !important; }\n  #schRoot .sch-phonewrap { width: min(280px, 76vw) !important; }\n  #schRoot .sch-phonewrap::before { inset: 14px -18px -10px -18px !important; }\n  /* the whole screenshot shows on phones too: same 540 x 1092 shape as the sprite, so nothing is cropped or stretched */\n  #schRoot .sch-screen { aspect-ratio: 540 / 1092 !important; border-radius: 28px !important; }\n  #schRoot .sch-phone { border-radius: 36px !important; padding: 9px !important; }\n  #schRoot .sch-tw1 { right: -22px !important; } #schRoot .sch-tw2 { left: -30px !important; } #schRoot .sch-tw3 { right: -28px !important; }\n  #schRoot .sch-note { flex: 0 0 auto !important; width: 100% !important; max-width: 430px !important; min-height: 0 !important; margin-top: 14px !important; padding: 28px 22px 22px !important; }\n  #schRoot .sch-note::before { left: -6px !important; width: 70px !important; transform: rotate(-24deg) !important; } #schRoot .sch-note::after { right: -6px !important; width: 70px !important; transform: rotate(23deg) !important; }\n  #schRoot .sch-body { font-size: 16.5px !important; }\n  #schRoot .sch-star svg { width: 30px !important; height: 30px !important; padding: 4px !important; }\n  #schRoot .sch-trail::before { top: 14px !important; }\n  #schRoot .sch-tag { font-size: 17px !important; }\n}\n@media (prefers-reduced-motion: reduce) {\n  #schRoot .sch-film, #schRoot .sch-frame, #schRoot .sch-star svg { transition: none !important; }\n  #schRoot .sch-ring path { animation: none !important; stroke-dashoffset: 0 !important; stroke-dasharray: none !important; }\n  #schRoot .sch-dim, #schRoot .sch-tag { animation: none !important; opacity: 1 !important; }\n  #schRoot .sch-tag { transform: translateX(var(--sch-x, 0)) rotate(var(--sch-r, 0deg)) !important; }\n  #schRoot .sch-pulse, #schRoot .sch-burst i { animation: none !important; opacity: 0 !important; }\n  #schRoot .sch-tw { animation: none !important; opacity: 0.8 !important; }\n  #schRoot .sch-note.is-swap > * { animation: none !important; }\n}\n</style>\n";
})();
(function () {
  var root = document.getElementById('schRoot');
  if (!root || root.getAttribute('data-sch') === '1') return;
  root.setAttribute('data-sch', '1');

  /* ---------- SETTINGS ---------- */
  var SPRITE = 'https://storycraft-2026.github.io/course-tools/collective/app-tour-2026-12.jpg';
  var COMMUNITY = 'https://www.storycraftacademy.org/products/communities/v2/writerscollective';
  var LINKS = {
    intro: COMMUNITY + '/channel/ac8367a1-5068-4d56-8a83-0c7d108fec1e?type=forum',
    challenges: COMMUNITY + '/challenges',
    meetups: COMMUNITY + '/access-group/9011e36d-50ea-4e8f-b245-e3bea2859827/meetups',
    critique: 'https://www.storycraftacademy.org/read-and-critique',
    tracker: 'https://www.storycraftacademy.org/tracker',
    courses: 'https://www.storycraftacademy.org/courses',
    workshops: 'https://www.storycraftacademy.org/writing-workshops',
    tools: 'https://www.storycraftacademy.org/free-tools'
  };
  /* screens, left to right in the sprite (each 540 x 1092) */
  var SC = { menu: 0, feed: 1, challenges: 2, courses: 3, workshops: 4, tools: 5, tracker: 6, critique: 7 };
  var SCREENS = 8;

  var STOPS = [
    { id: 'tabs', label: 'Bottom bar', screen: SC.feed,
      title: 'Five tabs, always at the bottom',
      body: ['Everything in the app sits behind these tabs: Community, Course Library, Workshops, Free Tools, and Your Products, where everything you have access to lives.', 'This phone works, by the way. Tap a tab to jump to that part of the tour.'],
      mark: { x: 50, y: 95.6, w: 96, h: 8, tag: 'your five doors', side: 'top', align: 'center', still: true, box: true } },
    { id: 'feed', label: 'General Chat', screen: SC.feed,
      title: 'General Chat is where we talk',
      body: ['Share a win, ask the question you\u2019ve been stuck on, or answer someone else\u2019s. Tap \u201cWhat\u2019s new?\u201d to post.', 'A good first move: comment on someone else\u2019s post before you write your own.'],
      link: ['Open the community', COMMUNITY],
      mark: { x: 50, y: 32.8, w: 94, h: 5.6, tag: 'say hello', side: 'bottom', align: 'start', box: true } },
    { id: 'menu', label: 'Menu', screen: SC.menu,
      title: 'The menu is your map',
      body: ['Tap the three lines at the top left of the Community tab and this opens.', 'Meetups, Writing Challenges, Read & Critique, and the Writing Tracker all live here, along with channels like Introductions and Publishing Path. Those four are the next four stops.'],
      mark: { x: 28, y: 50.85, w: 48, h: 22, tag: 'four to know', side: 'bottom', align: 'start', box: true } },
    { id: 'meetups', label: 'Meetups', screen: SC.menu,
      title: 'Meetups get you writing with company',
      body: ['Tap Meetup in the menu to see what\u2019s coming up, like Write Together Wednesday and Thursday Writing Sprints. Cameras are optional.', 'Tap Sign Up to save your seat, then add it to your calendar so it doesn\u2019t slip past you.'],
      link: ['See upcoming meetups', LINKS.meetups],
      mark: { x: 18, y: 42.1, w: 26, h: 4.4, tag: 'tap Meetup', side: 'top', align: 'start' } },
    { id: 'challenges', label: 'Challenges', screen: SC.challenges,
      title: 'Writing Challenges stretch your skills',
      body: ['Short & Sweet challenges are quick sparks. Monthly Prompts ask more of you, and come with feedback from our team and prizes for the winners.', 'Tap Join, post your entry, then read what other writers did with the same prompt.'],
      link: ['See this week\u2019s challenges', LINKS.challenges],
      mark: { x: 85.7, y: 61.1, w: 15.5, h: 5, tag: 'tap Join', side: 'top', align: 'end' } },
    { id: 'critique', label: 'Read & Critique', screen: SC.critique,
      title: 'Read & Critique trades pages for feedback',
      body: ['Read another writer\u2019s pages and leave a critique to earn quills. Quills get your own pages read.', 'New here? The Guide tab explains how it works. Readers marked most helpful top a monthly board.'],
      link: ['Open Read & Critique', LINKS.critique],
      mark: { x: 85, y: 18.2, w: 22, h: 5.8, tag: 'new? start here', side: 'bottom', align: 'end' } },
    { id: 'tracker', label: 'Tracker', screen: SC.tracker,
      title: 'The Writing Tracker keeps your count',
      body: ['Log words, pages edited and minutes, and watch your month fill in. Set a private goal, or join the monthly StoryCraft challenge.', 'Everything you log adds to the StoryCraft total, which has passed a million words since Novel November.'],
      link: ['Open the Tracker', LINKS.tracker],
      mark: { x: 47.8, y: 81.1, w: 90, h: 4.4, tag: 'your month at a glance', side: 'top', align: 'start', box: true } },
    { id: 'courses', label: 'Courses', screen: SC.courses,
      title: 'Course Library: try before you commit',
      body: ['Courses and workshop recordings, sorted by type, topic, and presenter. Open any course to watch a preview and get a feel for the teacher.', 'The full courses and recordings are part of the Academy Membership.'],
      link: ['Browse the courses', LINKS.courses],
      mark: { x: 32, y: 68, w: 56, h: 15.5, tag: 'peek inside', side: 'top', align: 'start', box: true } },
    { id: 'workshops', label: 'Workshops', screen: SC.workshops,
      title: 'Workshops put you in the room with pros',
      body: ['Live sessions with literary agents, editors, and published authors, with time built in for your questions.', 'Swipe to see what\u2019s coming up. Academy members can join every one, or you can buy a ticket for a single workshop.'],
      link: ['See the workshop schedule', LINKS.workshops],
      mark: { x: 50, y: 68.6, w: 24, h: 3, tag: 'swipe for more', side: 'bottom', align: 'center' } },
    { id: 'tools', label: 'Free Tools', screen: SC.tools,
      title: 'Free Tools, whenever you need them',
      body: ['The Writing Room sprint timer, the Prompt Generator, the Care Quotient Quiz, the Guide to Querying, and the Writers Block Quiz. They\u2019re yours to use any time.', 'Want the Storymetrics primer? It\u2019s on the website, just below this tour.'],
      link: ['Open the free tools', LINKS.tools],
      mark: { x: 26.5, y: 47, w: 45, h: 22.2, tag: 'try a sprint', side: 'top', align: 'start', box: true } }
  ];

  /* places on each screenshot that jump somewhere when tapped: [x, y, w, h, stop id, label] in % */
  /* bottom bar: [left %, stop id, label], each 20% wide; Your Products has no stop */
  var TABS = [[0, 'feed', 'Community'], [20, 'courses', 'Course Library'], [40, 'workshops', 'Workshops'], [60, 'tools', 'Free Tools']];
  var HITS = {};
  HITS[SC.feed] = [[1, 2, 12, 6.5, 'menu', 'Open the menu']];
  HITS[SC.tracker] = [[1, 2, 12, 6.5, 'menu', 'Open the menu']];
  HITS[SC.critique] = [[1, 1.5, 12, 6.5, 'menu', 'Open the menu']];
  HITS[SC.menu] = [[3, 40, 85, 4.3, 'meetups', 'Meetup'], [3, 44.3, 85, 4.3, 'challenges', 'Writing Challenges'], [3, 53, 85, 4.3, 'critique', 'Read & Critique'], [3, 57.4, 85, 4.3, 'tracker', 'Writing Tracker'], [3, 61.7, 85, 4.4, 'feed', 'General Chat'], [79, 0.8, 11, 6.5, 'feed', 'Close the menu']];

  /* ---------- BUILD ---------- */
  var trail = root.querySelector('.sch-trail');
  var screenEl = root.querySelector('.sch-screen');
  var film = root.querySelector('.sch-film');
  var note = root.querySelector('.sch-note');
  var head = root.querySelector('.sch-head');
  var ctl = root.querySelector('.sch-ctl');
  var burst = root.querySelector('.sch-burst');
  var phone = root.querySelector('.sch-phonewrap');
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z"/></svg>';
  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5c1.6 4 1.2 8-.3 14"/><path d="M5.2 12.4l4.4 4.6 4.8-4.2"/></svg>';
  /* hand-drawn loops on a 100 x 100 grid: one for roundish things, one for long things like the tab bar */
  var RING = 'M9 55C5 26 30 7 55 6C80 5 97 26 95 52C93 78 70 95 46 94C20 93 5 76 8 50C10 36 19 21 34 13';
  var RING_LONG = 'M3 58C1 24 4 9 16 7L84 5C96 5 99 22 98 50C97 80 95 93 83 94L15 96C4 96 1 82 2 52C3 30 5 16 12 11L30 8';
  function ringPath(w, h, box) {
    var k = 0;
    return (box ? RING_LONG : RING).replace(/-?\d+(\.\d+)?/g, function (n) { return (n / 100 * (k++ % 2 ? h : w)).toFixed(1); });
  }
  var cur = -1, done = false, visited = {};

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function indexOf(id) { for (var i = 0; i < STOPS.length; i++) if (STOPS[i].id === id) return i; return 0; }

  STOPS.forEach(function (s, i) {
    var b = el('button', 'sch-star', STAR + '<span class="sch-star-l">' + esc(s.label) + '</span>');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Stop ' + (i + 1) + ': ' + s.label);
    b.addEventListener('click', function () { go(i, true); });
    trail.appendChild(b);
  });

  var frames = [];
  for (var f = 0; f < SCREENS; f++) {
    var fr = el('div', 'sch-frame');
    fr.style.backgroundPosition = (f / (SCREENS - 1) * 100) + '% 0';
    film.appendChild(fr); frames.push(fr);
  }
  film.appendChild(el('div', 'sch-loading', 'Opening the app\u2026'));
  var layer = el('div', 'sch-layer'); film.appendChild(layer);

  var img = new Image();
  img.onload = function () { frames.forEach(function (x) { x.style.backgroundImage = 'url("' + SPRITE + '")'; }); root.classList.add('sch-ready'); };
  img.onerror = function () { var l = root.querySelector('.sch-loading'); if (l) l.textContent = 'The screenshots didn\u2019t load. Refresh the page to try again.'; };
  img.src = SPRITE;

  function hit(x, y, w, h, id, label) {
    var b = el('button', 'sch-hit'); b.type = 'button'; b.setAttribute('aria-label', label);
    b.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + w + '% !important;height:' + h + '%;';
    b.addEventListener('click', function () { go(indexOf(id), true); });
    return b;
  }

  function drawLayer(s) {
    layer.innerHTML = '';
    TABS.forEach(function (t) { layer.appendChild(hit(t[0], 89, 20, 11, t[1], t[2] + ' tab')); });
    (HITS[s.screen] || []).forEach(function (h) { layer.appendChild(hit(h[0], h[1], h[2], h[3], h[4], h[5])); });
    if (done || !s.mark) return;
    var m = s.mark;
    var mk = el(m.still ? 'div' : 'button', 'sch-mark' + (m.still ? ' is-static' : '') + (m.box ? ' is-long' : ''));
    if (!m.still) { mk.type = 'button'; mk.setAttribute('aria-label', 'Next stop'); mk.addEventListener('click', function () { next(); }); }
    mk.style.cssText = 'left:' + m.x + '%;top:' + m.y + '%;width:' + m.w + '% !important;height:' + m.h + '%;';
    var rw = Math.max(20, film.offsetWidth * m.w / 100 + 18), rh = Math.max(20, film.offsetHeight * m.h / 100 + 18), d = ringPath(rw, rh, m.box);
    mk.innerHTML = '<span class="sch-dim"></span><span class="sch-pulse"></span>' +
      '<svg class="sch-ring" viewBox="0 0 ' + rw.toFixed(1) + ' ' + rh.toFixed(1) + '" aria-hidden="true"><path class="sch-ring-under" pathLength="1" d="' + d + '"/><path class="sch-ring-top" pathLength="1" d="' + d + '"/></svg>' +
      '<span class="sch-tag is-' + m.side + ' is-' + m.align + '">' + ARROW + esc(m.tag) + '</span>';
    layer.appendChild(mk);
  }

  function pan(s) {
    var fh = film.offsetHeight, sh = screenEl.clientHeight, y = 0;
    if (fh > sh + 2) {
      var focus = (done || !s.mark) ? 0 : s.mark.y / 100 * fh;
      y = Math.max(0, Math.min(fh - sh, focus - sh * 0.52));
    }
    film.style.setProperty('--sch-pan', (-y) + 'px');
  }

  function drawNote(s, i, byUser) {
    var top, body, nav;
    if (done) {
      top = '<p class="sch-kicker">Tour complete</p><h3 class="sch-title">You know your way around</h3>';
      body = '<p class="sch-body">Now the good part: say hello. Tell us what you\u2019re writing in Introductions, and somebody will write back.</p>';
      nav = '<button type="button" class="sch-btn is-ghost" data-act="restart">Take it again</button>' +
        '<a class="sch-btn is-gold" href="' + LINKS.intro + '" target="_blank" rel="noopener">Introduce yourself</a>';
    } else {
      var last = i === STOPS.length - 1;
      top = '<p class="sch-kicker">Stop ' + (i + 1) + ' of ' + STOPS.length + '</p><h3 class="sch-title">' + esc(s.title) + '</h3>';
      body = s.body.map(function (p) { return '<p class="sch-body">' + esc(p) + '</p>'; }).join('') +
        (s.link ? '<a class="sch-link" href="' + s.link[1] + '" target="_blank" rel="noopener">' + esc(s.link[0]) + '</a>' : '');
      nav = '<button type="button" class="sch-btn is-ghost" data-act="back"' + (i === 0 ? ' disabled' : '') + '>Back</button>' +
        '<button type="button" class="sch-btn" data-act="next">' + (last ? 'Finish the tour' : 'Next: ' + esc(STOPS[i + 1].label)) + '</button>';
    }
    var ae = document.activeElement;
    var lost = byUser && (!ae || ae === document.body || !root.contains(ae) || note.contains(ae) || ctl.contains(ae) || layer.contains(ae));
    /* the name and the buttons are drawn twice: beside the phone on wide screens, around it on phones */
    head.innerHTML = top;
    ctl.innerHTML = nav;
    note.innerHTML = top + body + '<div class="sch-nav">' + nav + '</div>';
    note.classList.remove('is-swap'); void note.offsetWidth; note.classList.add('is-swap');
    if (lost) {
      var nb = [].filter.call(root.querySelectorAll('[data-act="next"], a.sch-btn'), function (b) { return b.offsetParent !== null; })[0];
      if (nb) { try { nb.focus({ preventScroll: true }); } catch (e) {} }
    }
  }

  function celebrate() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    burst.innerHTML = '';
    for (var k = 0; k < 16; k++) {
      var a = (k / 16) * Math.PI * 2 + Math.random() * 0.4, r = 110 + Math.random() * 110;
      var st = el('i');
      st.style.setProperty('--dx', Math.round(Math.cos(a) * r) + 'px');
      st.style.setProperty('--dy', Math.round(Math.sin(a) * r - 30) + 'px');
      st.style.animationDelay = Math.round(Math.random() * 160) + 'ms';
      burst.appendChild(st);
    }
    setTimeout(function () { burst.innerHTML = ''; }, 1600);
  }

  function go(i, byUser) {
    i = Math.max(0, Math.min(STOPS.length - 1, i));
    done = false; cur = i; visited[i] = true;
    render(byUser);
  }
  function next() { if (cur >= STOPS.length - 1) { done = true; render(true); celebrate(); } else go(cur + 1, true); }

  function render(byUser) {
    var s = STOPS[cur], shown = done ? SC.feed : s.screen;
    frames.forEach(function (x, k) { x.classList.toggle('is-on', k === shown); });
    [].forEach.call(trail.children, function (b, k) {
      var on = !done && k === cur;
      b.classList.toggle('is-on', on); b.classList.toggle('is-done', (done || !on) && !!visited[k]);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    drawNote(s, cur, byUser);
    drawLayer(done ? { screen: SC.feed } : s);
    pan(s);
    /* only move the page when the phone has scrolled out of sight */
    if (byUser && phone.scrollIntoView) {
      var pr = phone.getBoundingClientRect();
      if (pr.bottom < 140 || pr.top > window.innerHeight - 140) {
        var tgt = head.offsetParent !== null ? root : phone;
        try { tgt.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { tgt.scrollIntoView(); }
      }
    }
  }

  root.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-act]') : null; if (!t) return;
    var a = t.getAttribute('data-act');
    if (a === 'next') next(); else if (a === 'back') go(cur - 1, true); else if (a === 'restart') go(0, true);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' && (cur > 0 || done)) { e.preventDefault(); go(done ? cur : cur - 1, true); }
  });
  var rz, lastW = film.offsetWidth;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () {
      if (film.offsetWidth !== lastW) { lastW = film.offsetWidth; drawLayer(done ? { screen: SC.feed } : STOPS[cur]); }
      pan(STOPS[cur]);
    }, 150);
  });

  go(0, false);
})();
