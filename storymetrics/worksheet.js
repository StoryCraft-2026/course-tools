/* Storymetrics worksheet (design + behaviour). Built from storymetrics/src by build.js. Edit src, not this file. */
!function(){var CSS="@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap');.smx{--noir:#17231e;--noir2:#22322b;--gold:#b89256;--gold-lt:#d4b67a;--jade:#639984;--jade-lt:#8fbdaa;--creme:#f0eee6;--paper:#f7f5ef;--copper:#aa6641;--teal:#18656e;--ink:#2c3a33;--muted:#6b7a70;--rule:rgba(23,35,30,.13);font-family:'Open Sans',system-ui,sans-serif!important;color:var(--ink);font-size:16.5px;line-height:1.65;-webkit-font-smoothing:antialiased;text-align:left;box-sizing:border-box}.smx *,.smx *::before,.smx *::after{box-sizing:border-box}.smx h1,.smx h2,.smx h3,.smx h4{font-family:'Libre Baskerville',Georgia,serif!important;color:var(--noir);font-weight:400;margin:0;line-height:1.25;letter-spacing:-.005em;text-transform:none}.smx p{margin:0 0 .85em}.smx ul,.smx ol{margin:0;padding:0}.smx ul li,.smx ol li{list-style:none!important;padding-left:0;margin:0}.smx ul li::before,.smx ol li::before{content:none!important;display:none!important}.smx a{color:var(--teal)}.smx button{font-family:inherit;cursor:pointer}.smx .smx-eyebrow{font-size:11.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}.smx-ico{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:block}.smx-ico .f{fill:currentColor;stroke:none}.smx-ico .fl{fill:currentColor;fill-opacity:.22}.smx-ico .l{stroke-width:1.2;opacity:.75}.smx-ico .dot{stroke-width:2.6}.smx .smx-term{--tc:var(--gold);border-bottom:1.5px dotted color-mix(in srgb,var(--tc) 85%,transparent);cursor:help;transition:background .15s,border-color .15s;border-radius:2px;outline:none}.smx .smx-term:hover,.smx .smx-term:focus-visible{background:color-mix(in srgb,var(--tc) 16%,transparent);border-bottom-style:solid}.smx-tip{position:fixed;z-index:2147483000;left:0;top:0;width:320px;background:#17231e;color:#f0eee6;border-radius:10px;padding:14px 16px 13px;box-shadow:0 14px 40px rgba(10,18,15,.32);font:14px/1.55 'Open Sans',system-ui,sans-serif;opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity .16s,transform .16s;border-top:3px solid var(--tc,#b89256);text-align:left}.smx-tip.is-on{opacity:1;transform:none;pointer-events:auto}.smx-tip::after{content:'';position:absolute;top:-9px;left:var(--ax,50%);margin-left:-6px;border:6px solid transparent;border-bottom-color:var(--tc,#b89256)}.smx-tip.is-above::after{top:auto;bottom:-12px;border-bottom-color:transparent;border-top-color:#17231e}.smx-tip__ico{float:right;width:34px;height:34px;color:var(--tc);margin:0 0 4px 10px;opacity:.95}.smx-tip__k{display:block;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#8fbdaa;font-weight:700}.smx-tip__t{display:block;font-family:'Libre Baskerville',Georgia,serif;font-size:17px;color:#d4b67a;margin:2px 0 6px}.smx-tip__d{display:block;color:#e6e3d8}.smx-tip__more{display:inline-block;margin-top:8px;color:#d4b67a!important;font-size:12.5px;font-weight:600;text-decoration:none!important}.smx-tip__more:hover{text-decoration:underline!important}.smx .smx-badge{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;padding:3px 9px 3px 8px;border-radius:999px;line-height:1.3;white-space:nowrap;vertical-align:middle}.smx .smx-badge svg{width:11px;height:11px;fill:currentColor}.smx .smx-badge--MB{background:var(--gold);color:var(--noir)}.smx .smx-badge--SB{background:transparent;color:var(--teal);box-shadow:inset 0 0 0 1.3px var(--teal)}.smx .smx-badge--RB{background:transparent;color:var(--copper);box-shadow:inset 0 0 0 1.3px var(--copper)}.smx .smx-badge--PV{background:transparent;color:var(--muted);box-shadow:inset 0 0 0 1.3px rgba(107,122,112,.7)}.smx-spine{position:relative;padding:26px 0 54px;user-select:none;overflow-x:clip}.smx-spine__acts{position:relative;height:18px;margin-bottom:8px}.smx-spine__acts span{position:absolute;top:0;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);white-space:nowrap;padding-left:6px}.smx-spine__acts b{color:var(--noir);font-weight:700}.smx-spine__acts em{font-style:normal}.smx-spine__track{position:relative;height:30px;border-radius:6px;overflow:hidden;background:rgba(23,35,30,.06)}.smx a.smx-spine__band{position:absolute;top:0;bottom:0;background:var(--pc);opacity:.88;display:flex;align-items:center;justify-content:center;text-decoration:none!important;color:#fff;font-size:10.5px;font-weight:600;letter-spacing:.04em;overflow:hidden;transition:opacity .2s,filter .2s;border-right:1px solid rgba(255,255,255,.35)}.smx a.smx-spine__band span{white-space:nowrap;overflow:hidden;text-overflow:clip;padding:0 2px}.smx a.smx-spine__band:hover,.smx a.smx-spine__band.is-active{opacity:1;filter:brightness(1.08)}.smx-spine__act{position:absolute;top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:var(--noir);opacity:.65}.smx-spine__beats{position:relative;height:30px}.smx a.smx-spine__beat{position:absolute;top:4px;width:22px;height:22px;margin-left:-11px;display:flex;align-items:center;justify-content:center;z-index:1;text-decoration:none!important}.smx .smx-spine__d{display:block;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.6px var(--noir);transition:transform .15s,background .2s}.smx a.smx-spine__beat--MB .smx-spine__d{width:14px;height:14px;border-radius:2px;transform:rotate(45deg);background:var(--noir);box-shadow:0 0 0 2px var(--gold)}.smx a.smx-spine__beat.is-done .smx-spine__d{background:var(--teal);box-shadow:0 0 0 1.6px var(--teal)}.smx a.smx-spine__beat--MB.is-done .smx-spine__d{background:var(--gold);box-shadow:0 0 0 2px var(--noir)}.smx a.smx-spine__beat:hover{z-index:3}.smx a.smx-spine__beat:hover .smx-spine__d{transform:scale(1.35)}.smx a.smx-spine__beat--MB:hover .smx-spine__d{transform:rotate(45deg) scale(1.25)}.smx .smx-spine__lbl{position:absolute;top:26px;left:50%;transform:translateX(-50%);background:var(--noir);color:var(--creme);font-size:11.5px;white-space:nowrap;padding:4px 8px;border-radius:5px;opacity:0;pointer-events:none;transition:opacity .15s}.smx a.smx-spine__beat:nth-last-child(-n+3) .smx-spine__lbl{left:auto;right:0;transform:none}.smx a.smx-spine__beat:nth-child(-n+2) .smx-spine__lbl{left:-4px;transform:none}.smx a.smx-spine__beat:hover .smx-spine__lbl,.smx a.smx-spine__beat:focus-visible .smx-spine__lbl{opacity:1}.smx-braid{width:100%;height:90px;display:block;overflow:visible}.smx-braid__p{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.2s ease}.smx-braid__p1{transition-delay:.25s}.smx-braid__p2{transition-delay:.5s}.is-in .smx-braid__p{stroke-dashoffset:0}@media (prefers-reduced-motion:reduce){.smx-braid__p{stroke-dashoffset:0;transition:none}}@media (max-width:720px){.smx a.smx-spine__band span{display:none}.smx-spine__acts span{font-size:9.5px;letter-spacing:.06em}.smx-spine__acts span em{display:none}}#smx-ws [hidden]{display:none!important}#smx-ws{background:var(--paper);position:relative;padding-bottom:40px}#smx-ws .ws-wrap{max-width:1060px;margin:0 auto;padding:0 24px}#smx-ws .ws-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}html.smx-noscroll{overflow:hidden}#smx-ws .ws-btn{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:6px;border:0;background:var(--noir);color:var(--creme)!important;font-size:13.5px;font-weight:600;text-decoration:none!important;white-space:nowrap;transition:background .15s,transform .15s,box-shadow .15s}#smx-ws .ws-btn:hover{background:#2b3d35}#smx-ws .ws-btn--ghost{background:transparent;color:var(--creme)!important;box-shadow:inset 0 0 0 1px rgba(240,238,230,.28)}#smx-ws .ws-btn--ghost:hover{background:rgba(240,238,230,.09)}#smx-ws .ws-btn--icon{width:36px;padding:0;justify-content:center}#smx-ws .ws-btn--icon svg{width:18px;height:18px;fill:currentColor}#smx-ws .ws-btn--gold{background:var(--gold);color:var(--noir)!important}#smx-ws .ws-btn--gold:hover{background:var(--gold-lt);box-shadow:0 6px 18px rgba(23,35,30,.18);transform:translateY(-1px)}#smx-ws .ws-btn--line{background:transparent;color:var(--noir)!important;box-shadow:inset 0 0 0 1.3px rgba(23,35,30,.35)}#smx-ws .ws-btn--line:hover{background:rgba(23,35,30,.05)}#smx-ws .ws-btn--line:disabled{opacity:.4;cursor:default}#smx-ws .ws-btn--danger{background:#9a3b2c;color:#fff!important}#smx-ws .ws-bar{position:sticky;top:var(--smx-top,0px);z-index:50;background:var(--noir);color:var(--creme);width:100vw;margin-left:calc(50% - 50vw);box-shadow:0 1px 0 rgba(184,146,86,.4),0 8px 24px rgba(10,18,15,.12)}#smx-ws .ws-bar__in{max-width:1200px;margin:0 auto;padding:9px 20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}#smx-ws .ws-bar__brand{display:flex;align-items:center;gap:9px;font-family:'Libre Baskerville',Georgia,serif;font-size:15px;color:var(--creme);white-space:nowrap}#smx-ws .ws-bar__brand b{color:var(--gold-lt);font-weight:400}#smx-ws .ws-bar__brand sup{font-size:.55em}#smx-ws .ws-bar__mark{width:24px;height:24px;color:var(--gold)}#smx-ws .ws-bar__proj{position:relative;display:flex;align-items:center;gap:4px}#smx-ws .ws-select{height:36px;max-width:220px;background:rgba(240,238,230,.08);color:var(--creme);border:1px solid rgba(240,238,230,.22);border-radius:6px;padding:0 28px 0 10px;font:600 13.5px 'Open Sans',sans-serif;appearance:none;-webkit-appearance:none;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23d4b67a' stroke-width='1.5'/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:right 10px center;background-size:10px}#smx-ws .ws-select option{color:#17231e}#smx-ws .ws-save{font-size:12px;color:#8fbdaa;min-width:120px}#smx-ws .ws-save.is-saving{color:var(--gold-lt)}#smx-ws .ws-save.is-unsaved,#smx-ws .ws-save.is-full{color:#e8a58b}#smx-ws .ws-seg{display:inline-flex;background:rgba(240,238,230,.08);border-radius:7px;padding:3px;margin-left:auto}#smx-ws .ws-seg button{border:0;background:transparent;color:rgba(240,238,230,.75);font-size:12.5px;font-weight:600;padding:6px 11px;border-radius:5px}#smx-ws .ws-seg button[aria-checked=\"true\"]{background:var(--creme);color:var(--noir)}#smx-ws .ws-bar__right{display:flex;gap:6px;align-items:center}#smx-ws .ws-exp{position:relative}#smx-ws .ws-bar .ws-btn[data-act=\"expmenu\"]{background:var(--gold);color:var(--noir)!important}#smx-ws .ws-menu{position:absolute;top:42px;left:0;min-width:240px;background:#fff;border-radius:10px;box-shadow:0 18px 50px rgba(10,18,15,.28);padding:6px;z-index:60;color:var(--ink)}#smx-ws .ws-menu--r{left:auto;right:0;width:280px}#smx-ws .ws-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:9px 12px;border-radius:6px;font-size:14px;color:var(--noir)}#smx-ws .ws-menu button:hover,#smx-ws .ws-menu button:focus-visible{background:rgba(24,101,110,.08);outline:none}#smx-ws .ws-menu button b{display:block;font-weight:600}#smx-ws .ws-menu button small{display:block;color:var(--muted);font-size:12px}#smx-ws .ws-menu .is-danger{color:#9a3b2c}#smx-ws .ws-menu hr{border:0;border-top:1px solid var(--rule);margin:5px 6px}#smx-ws .ws-obj{max-width:1200px;margin:0 auto;padding:0 20px;max-height:0;overflow:hidden;transition:max-height .3s,padding .3s;font-size:13px;color:#d8d4c6;white-space:nowrap;text-overflow:ellipsis}#smx-ws .ws-obj.is-on{max-height:40px;padding:0 20px 9px}#smx-ws .ws-obj .smx-eyebrow{color:var(--gold-lt);font-size:10px;margin-right:6px}#smx-ws .ws-obj__t{overflow:hidden;text-overflow:ellipsis}#smx-ws .ws-hero{padding:56px 0 18px;background:radial-gradient(ellipse 60% 70% at 85% 0%,rgba(184,146,86,.13),transparent 70%)}#smx-ws .ws-hero h1{font-size:clamp(34px,5vw,52px);margin:8px 0 14px}#smx-ws .ws-hero__lede{font-size:18px;max-width:720px;color:#3a4a40}#smx-ws .ws-how{max-width:760px;margin:18px 0 6px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}#smx-ws .ws-how summary{cursor:pointer;padding:12px 0;font-weight:600;color:var(--teal);list-style:none;display:flex;align-items:center;gap:8px}#smx-ws .ws-how summary::-webkit-details-marker{display:none}#smx-ws .ws-how summary::before{content:'+';display:inline-flex;width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1.3px var(--teal);align-items:center;justify-content:center;font-size:15px;line-height:1}#smx-ws .ws-how[open] summary::before{content:'–'}#smx-ws .ws-how ul{padding:0 0 6px 28px}#smx-ws .ws-how li{position:relative;margin-bottom:9px;font-size:15.5px}#smx-ws .ws-how li::after{content:'';position:absolute;left:-18px;top:.7em;width:6px;height:6px;transform:rotate(45deg);background:var(--gold)}#smx-ws .ws-how__note{font-size:14px;color:var(--muted);padding-left:28px}#smx-ws .ws-hero__store{font-size:13px;color:var(--muted);margin-top:12px}#smx-ws .ws-found{margin-top:18px}#smx-ws .ws-card{background:#fff;border-radius:14px;box-shadow:0 1px 2px rgba(23,35,30,.06),0 10px 30px rgba(23,35,30,.06);padding:30px 32px 32px;border:1px solid rgba(23,35,30,.06)}#smx-ws .ws-card__head h2{font-size:26px}#smx-ws .ws-card__head p{color:var(--muted);margin:4px 0 20px}#smx-ws .ws-card__sub{margin:30px 0 14px;padding-top:24px;border-top:1px dashed rgba(23,35,30,.16)}#smx-ws .ws-card__sub h3{font-size:19px}#smx-ws .ws-card__sub p{color:var(--muted);margin:4px 0 0;font-size:15px}#smx-ws .ws-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 20px}#smx-ws .ws-grid--threads{grid-template-columns:repeat(2,1fr)}#smx-ws .ws-field--wide{grid-column:1/-1}#smx-ws .ws-field label{display:block;font-size:11.5px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--noir);margin-bottom:6px}#smx-ws .ws-field small{display:block;color:var(--muted);font-size:12px;margin-top:5px}#smx-ws .ws-field--inner label{color:#8a6a2f}#smx-ws .ws-field--shadow label{color:var(--copper)}#smx-ws .ws-in{width:100%;border:1px solid rgba(23,35,30,.16);border-radius:8px;background:#fcfbf8;padding:10px 12px;font:15.5px/1.5 'Open Sans',sans-serif;color:var(--noir);transition:border-color .15s,box-shadow .15s,background .15s;resize:none;margin:0;min-height:0;height:auto}#smx-ws .ws-in:focus{outline:none;border-color:var(--teal);background:#fff;box-shadow:0 0 0 3px rgba(24,101,110,.14)}#smx-ws .ws-in::placeholder,#smx-ws textarea::placeholder{color:#9aa59f}#smx-ws .ws-in--sm{width:120px;padding:6px 9px;font-size:14px;display:inline-block;margin-left:6px}#smx-ws .ws-spinewrap{margin-top:26px}#smx-ws .ws-spinecard{background:#fff;border-radius:14px;padding:18px 26px 6px;box-shadow:0 1px 2px rgba(23,35,30,.06),0 10px 30px rgba(23,35,30,.07);border:1px solid rgba(23,35,30,.06)}#smx-ws .ws-spinecard__head{display:flex;justify-content:space-between;gap:20px;align-items:flex-start}#smx-ws .ws-spinecard__sub{font-size:13px;color:var(--muted);margin:2px 0 0}#smx-ws .ws-prog{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);white-space:nowrap}#smx-ws .ws-prog svg{width:34px;height:34px;transform:rotate(-90deg)}#smx-ws .ws-prog circle{fill:none;stroke-width:3.4}#smx-ws .ws-prog .bg{stroke:rgba(23,35,30,.1)}#smx-ws .ws-prog .fg{stroke:var(--teal);stroke-linecap:round;transition:stroke-dasharray .5s}#smx-ws .ws-prog b{color:var(--noir);font-size:15px}#smx-ws .smx-spine{padding:12px 0 34px}#smx-ws .ws-pin{position:absolute;top:40px;bottom:14px;width:2px;margin-left:-1px;background:var(--copper);z-index:4;pointer-events:none}#smx-ws .ws-pin span{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:8px;background:var(--copper);color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.04em;padding:2px 7px;border-radius:4px;white-space:nowrap;margin-bottom:2px}#smx-ws .ws-pin::after{content:'';position:absolute;top:-5px;left:-4px;width:10px;height:10px;border-radius:50%;background:var(--copper)}#smx-ws .ws-legend{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12px;color:var(--muted);padding:0 0 12px;align-items:center}#smx-ws .ws-legend span{display:inline-flex;align-items:center;gap:6px}#smx-ws .lg{width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px var(--noir);display:inline-block}#smx-ws .lg--mb{border-radius:1px;transform:rotate(45deg);background:var(--noir);box-shadow:0 0 0 1.5px var(--gold)}#smx-ws .lg--done{background:var(--teal);box-shadow:0 0 0 1.5px var(--teal)}#smx-ws .ws-legend__note{margin-left:auto;font-style:italic}#smx-ws .ws-next{display:flex;gap:12px;align-items:center;margin:0 0 14px;padding:10px 14px;border-radius:8px;background:rgba(170,102,65,.07);font-size:14px}#smx-ws .ws-next__ico{width:30px;height:30px;flex:0 0 30px}#smx-ws .ws-next a{font-weight:600}#smx-ws .ws-act{margin-top:56px}#smx-ws .ws-act__head{background:var(--noir);color:var(--creme);width:100vw;margin-left:calc(50% - 50vw);padding:42px 0 38px;position:relative;overflow:hidden}#smx-ws .ws-act__head::after{content:'';position:absolute;right:-60px;top:-60px;width:260px;height:260px;border-radius:50%;border:1px solid rgba(184,146,86,.22);box-shadow:0 0 0 30px rgba(184,146,86,.04),0 0 0 60px rgba(184,146,86,.03)}#smx-ws .ws-act__num{font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--jade-lt)}#smx-ws .ws-act__head h2{color:var(--gold-lt);font-size:clamp(30px,4vw,42px);margin:6px 0 8px}#smx-ws .ws-act__range{font-family:'Open Sans',sans-serif;font-size:15px;color:rgba(240,238,230,.6);letter-spacing:.04em;margin-left:8px;vertical-align:middle}#smx-ws .ws-act__mv{color:#e6e3d8;font-size:17px;max-width:720px;margin:0}#smx-ws .ws-act__mv .smx-term{--tc:#d4b67a}#smx-ws .ws-act__body{padding-top:34px}#smx-ws .ws-post{position:relative;margin-bottom:36px;padding-left:34px}#smx-ws .ws-post::before{content:'';position:absolute;left:11px;top:56px;bottom:8px;width:2px;background:linear-gradient(var(--pc),color-mix(in srgb,var(--pc) 15%,transparent))}#smx-ws .ws-post__band{display:flex;gap:18px;align-items:flex-start;margin:0 0 16px -34px}#smx-ws .ws-post__ico{flex:0 0 58px;width:58px;height:58px;border-radius:50%;background:var(--pc);color:#fff;padding:12px;box-shadow:0 0 0 5px color-mix(in srgb,var(--pc) 16%,transparent)}#smx-ws .ws-post__txt{padding-top:4px;max-width:780px}#smx-ws .ws-post__txt .smx-eyebrow{color:var(--pc)}#smx-ws .ws-post__txt p{margin:4px 0 0;font-size:16px;color:#3a4a40}#smx-ws .ws-post__txt strong{font-family:'Libre Baskerville',Georgia,serif;font-weight:400;font-size:19px;color:var(--pc)}#smx-ws .ws-beat{display:grid;grid-template-columns:104px 1fr;gap:0;background:#fff;border-radius:12px;margin:0 0 14px;box-shadow:0 1px 2px rgba(23,35,30,.05),0 6px 18px rgba(23,35,30,.05);border:1px solid rgba(23,35,30,.07);border-left:4px solid var(--pc);transition:box-shadow .2s,transform .2s;scroll-margin-top:140px}#smx-ws .ws-beat:focus-within{box-shadow:0 2px 4px rgba(23,35,30,.06),0 14px 34px rgba(23,35,30,.1)}#smx-ws .ws-beat.is-flash{animation:smxflash 1.4s ease}@keyframes smxflash{0%,100%{box-shadow:0 1px 2px rgba(23,35,30,.05)}30%{box-shadow:0 0 0 4px rgba(184,146,86,.55)}}#smx-ws .ws-beat__pos{padding:20px 0 16px 18px;display:flex;flex-direction:column;gap:4px;border-right:1px solid var(--rule);position:relative}#smx-ws .ws-beat__pct{font-family:'Libre Baskerville',Georgia,serif;font-size:22px;color:var(--pc);line-height:1.1}#smx-ws .ws-beat__wc{font-size:11.5px;color:var(--muted);line-height:1.4}#smx-ws .ws-beat__focus{margin-top:auto;width:30px;height:30px;border:0;border-radius:6px;background:transparent;color:var(--muted);display:flex;align-items:center;justify-content:center;opacity:.7;transition:opacity .15s,background .15s}#smx-ws .ws-beat__focus svg{width:16px;height:16px}#smx-ws .ws-beat__focus:hover{opacity:1;background:rgba(23,35,30,.06);color:var(--noir)}#smx-ws .ws-beat__main{padding:18px 22px 16px;min-width:0}#smx-ws .ws-beat__head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}#smx-ws .ws-beat__head h3{font-size:20px}#smx-ws .ws-beat__check{margin-left:auto;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(23,35,30,.18);transition:all .25s}#smx-ws .ws-beat.is-filled .ws-beat__check{background:var(--teal) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5 10.5l3.2 3L15 7' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/16px no-repeat;box-shadow:none}#smx-ws .ws-beat__fn{font-size:15.5px;color:#3a4a40;margin:0 0 6px}#smx-ws .ws-beat__prompt{display:flex;gap:8px;font-family:'Libre Baskerville',Georgia,serif;font-size:16px;color:var(--noir);margin:0 0 12px;line-height:1.55}#smx-ws .ws-q{flex:0 0 18px;width:18px;height:18px;color:var(--pc);margin-top:3px}#smx-ws .ws-q svg{width:100%;height:100%}#smx-ws textarea{font-family:'Open Sans',sans-serif}#smx-ws .ws-beat__text{width:100%;min-height:84px;border:1px solid rgba(23,35,30,.14);border-radius:9px;padding:12px 14px;font-size:16px;line-height:1.6;color:var(--noir);background:#fcfbf8 repeating-linear-gradient(transparent 0 calc(1.6em - 1px),rgba(24,101,110,.07) calc(1.6em - 1px) 1.6em);background-attachment:local;background-position:0 12px;resize:none;transition:border-color .15s,box-shadow .15s;margin:0;height:auto}#smx-ws .ws-beat__text:focus{outline:none;border-color:var(--pc);box-shadow:0 0 0 3px color-mix(in srgb,var(--pc) 18%,transparent);background-color:#fff}#smx-ws .ws-more{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}#smx-ws .ws-tog{display:inline-flex;align-items:center;gap:7px;border:0;background:rgba(23,35,30,.045);color:var(--noir);font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;transition:background .15s}#smx-ws .ws-tog:hover{background:rgba(23,35,30,.08)}#smx-ws .ws-tog::after{content:'';width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg) translate(-1px,-1px);transition:transform .2s;opacity:.6}#smx-ws .ws-tog[aria-expanded=\"true\"]::after{transform:rotate(-135deg) translate(-1px,-1px)}#smx-ws .ws-tog small{background:var(--pc);color:#fff;border-radius:999px;font-size:11px;padding:0 6px;line-height:17px}#smx-ws .ws-tog__dot{width:7px;height:7px;border-radius:50%;background:var(--gold);display:inline-block}#smx-ws .ws-lens{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}#smx-ws .ws-lens__f label{display:block;font-size:11px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;margin-bottom:5px}#smx-ws .ws-lens__f--outer label{color:var(--teal)}#smx-ws .ws-lens__f--inner label{color:#8a6a2f}#smx-ws .ws-lens__f--shadow label{color:var(--copper)}#smx-ws .ws-lens__f textarea{width:100%;min-height:46px;border:1px solid rgba(23,35,30,.13);border-top-width:3px;border-radius:8px;padding:8px 10px;font-size:14px;line-height:1.5;background:#fcfbf8;resize:none;color:var(--noir);margin:0;height:auto}#smx-ws .ws-lens__f--outer textarea{border-top-color:var(--teal)}#smx-ws .ws-lens__f--inner textarea{border-top-color:var(--gold)}#smx-ws .ws-lens__f--shadow textarea{border-top-color:var(--copper)}#smx-ws .ws-lens__f textarea:focus{outline:none;background:#fff;box-shadow:0 0 0 3px rgba(23,35,30,.07)}#smx-ws .ws-deep{margin-top:12px;padding:14px 16px;background:color-mix(in srgb,var(--pc) 7%,#fff);border-radius:9px;border:1px solid color-mix(in srgb,var(--pc) 20%,transparent)}#smx-ws .ws-deep__q+.ws-deep__q{margin-top:10px;padding-top:10px;border-top:1px solid color-mix(in srgb,var(--pc) 16%,transparent)}#smx-ws .ws-deep .smx-eyebrow{color:var(--pc);font-size:10.5px}#smx-ws .ws-deep p{margin:2px 0 0;font-family:'Libre Baskerville',Georgia,serif;font-size:15px;line-height:1.6}#smx-ws .ws-diag{display:none;margin-top:12px;padding:12px 14px;border-radius:9px;background:rgba(24,101,110,.05);border:1px dashed rgba(24,101,110,.3)}#smx-ws[data-mode=\"diagnose\"] .ws-diag{display:block}#smx-ws .ws-diag__row{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--muted)}#smx-ws .ws-diag__drift{font-size:13px;font-weight:600}#smx-ws .ws-diag__drift.is-ok{color:var(--teal)}#smx-ws .ws-diag__drift.is-near{color:#8a6a2f}#smx-ws .ws-diag__drift.is-far{color:var(--copper)}#smx-ws .ws-diag__status{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#smx-ws .ws-chip{border:0;font-size:12.5px;font-weight:600;padding:5px 11px;border-radius:999px;background:#fff;color:var(--muted);box-shadow:inset 0 0 0 1.2px rgba(23,35,30,.16)}#smx-ws .ws-chip--missing[aria-checked=\"true\"]{background:#9a3b2c;color:#fff;box-shadow:none}#smx-ws .ws-chip--weak[aria-checked=\"true\"]{background:var(--gold);color:var(--noir);box-shadow:none}#smx-ws .ws-chip--working[aria-checked=\"true\"]{background:var(--teal);color:#fff;box-shadow:none}#smx-ws[data-mode=\"diagnose\"] .ws-beat[data-status=\"missing\"]{border-left-style:dashed}#smx-ws .ws-beat--mb{background:var(--noir);border:1px solid rgba(184,146,86,.55);border-left:4px solid var(--gold);box-shadow:0 2px 4px rgba(23,35,30,.12),0 14px 34px rgba(23,35,30,.16)}#smx-ws .ws-beat--mb .ws-beat__pos{border-right-color:rgba(184,146,86,.3);background:linear-gradient(180deg,rgba(184,146,86,.14),transparent);border-radius:8px 0 0 8px}#smx-ws .ws-beat--mb .ws-beat__pct{color:var(--gold-lt);font-size:26px}#smx-ws .ws-beat--mb .ws-beat__wc{color:rgba(240,238,230,.6)}#smx-ws .ws-beat--mb .ws-beat__focus{color:rgba(240,238,230,.6)}#smx-ws .ws-beat--mb .ws-beat__focus:hover{background:rgba(240,238,230,.08);color:var(--creme)}#smx-ws .ws-beat--mb h3{color:var(--creme);font-size:23px}#smx-ws .ws-beat__gov{font-size:12px;color:var(--gold-lt);font-style:italic;font-family:'Libre Baskerville',Georgia,serif}#smx-ws .ws-beat--mb .ws-beat__fn{color:#d8d4c6}#smx-ws .ws-beat--mb .ws-beat__prompt{color:var(--creme)}#smx-ws .ws-beat--mb .ws-q{color:var(--gold)}#smx-ws .ws-beat--mb .smx-term{--tc:#d4b67a}#smx-ws .ws-beat--mb .ws-beat__text{background-color:rgba(240,238,230,.97)}#smx-ws .ws-beat--mb .ws-beat__text:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(184,146,86,.35)}#smx-ws .ws-beat--mb .ws-tog{background:rgba(240,238,230,.08);color:var(--creme)}#smx-ws .ws-beat--mb .ws-tog:hover{background:rgba(240,238,230,.14)}#smx-ws .ws-beat--mb .ws-tog small{background:var(--gold);color:var(--noir)}#smx-ws .ws-beat--mb .ws-lens__f label{filter:brightness(1.5)}#smx-ws .ws-beat--mb .ws-deep{background:rgba(240,238,230,.06);border-color:rgba(184,146,86,.3);color:var(--creme)}#smx-ws .ws-beat--mb .ws-deep .smx-eyebrow{color:var(--gold-lt)}#smx-ws .ws-beat--mb .ws-diag{background:rgba(240,238,230,.06);border-color:rgba(184,146,86,.4)}#smx-ws .ws-beat--mb .ws-diag__row{color:rgba(240,238,230,.7)}#smx-ws .ws-beat--mb.is-filled .ws-beat__check{background-color:var(--gold)}#smx-ws .ws-beat--mb .ws-beat__check{box-shadow:inset 0 0 0 1.5px rgba(240,238,230,.3)}#smx-ws .ws-read{margin-top:64px}#smx-ws .ws-read__head h2{font-size:30px;margin:6px 0 18px}#smx-ws .ws-tabs{display:flex;gap:4px;border-bottom:1px solid var(--rule);overflow-x:auto}#smx-ws .ws-tabs button{border:0;background:none;padding:10px 16px;font-size:14px;font-weight:600;color:var(--muted);border-bottom:2.5px solid transparent;margin-bottom:-1px;white-space:nowrap}#smx-ws .ws-tabs button[aria-selected=\"true\"]{color:var(--noir);border-bottom-color:var(--gold)}#smx-ws .ws-pane{padding:22px 0 8px}#smx-ws .ws-pane__intro{color:var(--muted);max-width:760px;font-size:15px}#smx-ws .ws-empty{color:#9aa59f;font-style:italic}#smx-ws .ws-chain{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;counter-reset:c;position:relative}#smx-ws .ws-chain li{background:var(--noir);color:var(--creme);border-radius:10px;padding:14px;border-top:3px solid var(--gold);position:relative}#smx-ws .ws-chain li:not(:last-child)::after{content:'';position:absolute;right:-9px;top:30px;width:8px;height:2px;background:var(--gold)}#smx-ws a.ws-chain__k{display:block;text-decoration:none!important;color:inherit}#smx-ws .ws-chain__pos{display:block;font-family:'Libre Baskerville',Georgia,serif;color:var(--gold-lt);font-size:18px}#smx-ws .ws-chain__k b{display:block;font-size:14px;margin:2px 0}#smx-ws .ws-chain__fn{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--jade-lt)}#smx-ws .ws-chain__t{font-size:13px;color:#d8d4c6;margin-top:10px;line-height:1.5;max-height:180px;overflow:auto}#smx-ws .ws-arc{display:flex;align-items:center;gap:16px;margin:4px 0 18px;padding:14px 18px;background:#fff;border-radius:10px;border:1px solid var(--rule)}#smx-ws .ws-arc>div{flex:1}#smx-ws .ws-arc b{display:block;font-weight:400;font-family:'Libre Baskerville',Georgia,serif;font-size:15px}#smx-ws .ws-arc svg{width:60px;color:var(--gold);flex:0 0 60px}#smx-ws .ws-thread li{display:grid;grid-template-columns:300px 1fr;gap:22px;padding:16px 0;border-top:1px solid var(--rule);position:relative}#smx-ws .ws-thread__k span{font-family:'Libre Baskerville',Georgia,serif;color:var(--pc);font-size:18px;margin-right:6px}#smx-ws .ws-thread__k a{font-weight:700;color:var(--noir);text-decoration:none}#smx-ws .ws-thread__k em{display:block;font-size:13.5px;color:var(--muted);margin-top:4px}#smx-ws .ws-thread__t{font-size:15px;border-left:3px solid var(--pc);padding-left:14px}#smx-ws .ws-thread__t small{display:block;color:var(--muted);font-size:11.5px;margin-top:4px}#smx-ws .ws-ends{display:grid;grid-template-columns:1fr 56px 1fr;gap:12px;align-items:stretch}#smx-ws .ws-ends__c{background:#fff;border-radius:12px;padding:20px 22px;border-top:4px solid var(--pc);box-shadow:0 6px 18px rgba(23,35,30,.06)}#smx-ws .ws-ends__ico{float:right;width:44px;height:44px;color:var(--pc)}#smx-ws .ws-ends__c .smx-eyebrow{color:var(--pc)}#smx-ws .ws-ends__c p{font-family:'Libre Baskerville',Georgia,serif;font-size:16px;margin-top:10px}#smx-ws .ws-ends__mid{display:flex;align-items:center;justify-content:center;color:var(--gold)}#smx-ws .ws-ends__mid svg{width:40px}#smx-ws .ws-ends__coda{text-align:center;font-family:'Libre Baskerville',Georgia,serif;color:var(--muted);margin-top:22px;font-size:15px}#smx-ws .ws-syn__bar{display:flex;justify-content:space-between;align-items:center;gap:12px}#smx-ws .ws-syn{background:#fff;border-radius:12px;padding:26px 30px;border:1px solid var(--rule);max-width:820px;margin-top:8px}#smx-ws .ws-syn h3{font-size:13px;font-family:'Open Sans',sans-serif!important;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin:16px 0 8px}#smx-ws .ws-syn h3:first-child{margin-top:0}#smx-ws .ws-syn p{font-family:'Libre Baskerville',Georgia,serif;font-size:15.5px;line-height:1.7}#smx-ws .ws-syn__k{font-family:'Open Sans',sans-serif;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-right:4px}#smx-ws .ws-foot{margin-top:64px}#smx-ws .ws-foot__card{display:flex;gap:28px;background:var(--noir);color:#e6e3d8;border-radius:16px;padding:38px 40px;position:relative;overflow:hidden}#smx-ws .ws-foot__ico{flex:0 0 76px;width:76px;height:76px;color:var(--gold)}#smx-ws .ws-foot h2{color:var(--gold-lt);font-size:28px;margin-bottom:12px}#smx-ws .ws-foot .smx-term{--tc:#d4b67a}#smx-ws .ws-foot__cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}#smx-ws .ws-foot .ws-btn--line{color:var(--creme)!important;box-shadow:inset 0 0 0 1.3px rgba(240,238,230,.35)}#smx-ws .ws-fine{font-size:12px;color:var(--muted);text-align:center;margin-top:18px}#smx-ws .ws-focus{position:fixed;inset:0;z-index:2147482000;background:rgba(23,35,30,.6);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px}#smx-ws .ws-focus[hidden]{display:none}#smx-ws .ws-focus__in{width:min(980px,100%);max-height:calc(100vh - 40px);overflow:auto;background:var(--paper);border-radius:16px;box-shadow:0 30px 80px rgba(0,0,0,.35);border-top:5px solid var(--pc);display:flex;flex-direction:column}#smx-ws .ws-focus__in.is-mb{border-top-color:var(--gold)}#smx-ws .ws-focus__top{display:flex;align-items:center;gap:14px;padding:14px 20px;border-bottom:1px solid var(--rule)}#smx-ws .ws-focus__step{font-size:12px;font-weight:700;color:var(--muted);letter-spacing:.1em}#smx-ws .ws-focus__dots{display:flex;gap:4px;flex:1;align-items:center}#smx-ws .ws-focus__dots i{width:8px;height:8px;border-radius:50%;background:rgba(23,35,30,.12);display:block}#smx-ws .ws-focus__dots i.is-done{background:var(--dc)}#smx-ws .ws-focus__dots i.is-mb{border-radius:1px;transform:rotate(45deg);width:9px;height:9px}#smx-ws .ws-focus__dots i.is-cur{box-shadow:0 0 0 2px var(--paper),0 0 0 3.5px var(--noir)}#smx-ws .ws-focus__x{border:0;background:none;font-size:28px;line-height:1;color:var(--muted);width:36px;height:36px;border-radius:6px}#smx-ws .ws-focus__x:hover{background:rgba(23,35,30,.06);color:var(--noir)}#smx-ws .ws-focus__body{display:grid;grid-template-columns:190px 1fr;gap:0;flex:1}#smx-ws .ws-focus__side{padding:28px 20px;border-right:1px solid var(--rule);display:flex;flex-direction:column;align-items:flex-start;gap:4px}#smx-ws .ws-focus__ico{width:72px;height:72px;border-radius:50%;background:var(--pc);color:#fff;padding:15px;margin-bottom:12px}#smx-ws .ws-focus__side .smx-eyebrow{color:var(--pc)}#smx-ws .ws-focus__pn{font-family:'Libre Baskerville',Georgia,serif;font-weight:400;font-size:19px;color:var(--noir)}#smx-ws .ws-focus__pct{font-family:'Libre Baskerville',Georgia,serif;font-size:34px;color:var(--pc);margin-top:auto}#smx-ws .ws-focus__main{padding:26px 30px}#smx-ws .ws-focus__main h2{font-size:28px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}#smx-ws .ws-focus__fn{color:#3a4a40}#smx-ws .ws-focus__prompt{font-family:'Libre Baskerville',Georgia,serif;font-size:18px;color:var(--noir);border-left:3px solid var(--pc);padding-left:14px}#smx-ws .ws-focus__text{width:100%;min-height:220px;border:1px solid rgba(23,35,30,.15);border-radius:10px;padding:16px 18px;font-size:17px;line-height:1.7;background:#fff;resize:vertical;color:var(--noir);margin:6px 0 0}#smx-ws .ws-focus__text:focus{outline:none;border-color:var(--pc);box-shadow:0 0 0 3px color-mix(in srgb,var(--pc) 18%,transparent)}#smx-ws .ws-focus__deep{margin-top:14px}#smx-ws .ws-focus__deep summary{cursor:pointer;font-weight:600;color:var(--teal);font-size:14px}#smx-ws .ws-focus__deep p{font-family:'Libre Baskerville',Georgia,serif;font-size:15px;margin-top:10px}#smx-ws .ws-focus__nav{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 20px;border-top:1px solid var(--rule)}#smx-ws .ws-focus__hint{font-size:12px;color:var(--muted)}#smx-ws .ws-modal{position:fixed;inset:0;z-index:2147482500;background:rgba(23,35,30,.55);display:flex;align-items:center;justify-content:center;padding:20px}#smx-ws .ws-modal[hidden]{display:none}#smx-ws .ws-modal__in{background:#fff;border-radius:14px;padding:26px 28px;width:min(440px,100%);box-shadow:0 30px 80px rgba(0,0,0,.3)}#smx-ws .ws-modal__in h2{font-size:21px;margin-bottom:12px}#smx-ws .ws-modal__in p{color:var(--muted);font-size:15px}#smx-ws .ws-modal__btns{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}#smx-ws .ws-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);background:var(--noir);color:var(--creme);padding:12px 18px;border-radius:9px;font-size:14px;box-shadow:0 14px 40px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:all .25s;z-index:2147483100;max-width:calc(100vw - 40px);border-left:3px solid var(--gold)}#smx-ws .ws-toast.is-on{opacity:1;transform:translate(-50%,0)}@media (max-width:900px){#smx-ws .ws-chain{grid-template-columns:repeat(3,1fr)}#smx-ws .ws-chain li::after{display:none}#smx-ws .ws-thread li{grid-template-columns:1fr;gap:8px}#smx-ws .ws-save{display:none}#smx-ws .ws-legend__note{margin-left:0}}@media (max-width:720px){#smx-ws .ws-wrap{padding:0 16px}#smx-ws .ws-bar__in{padding:8px 12px;gap:8px}#smx-ws .ws-bar__brand span:last-child{display:none}#smx-ws .ws-select{max-width:150px}#smx-ws .ws-seg{margin-left:0;order:5;width:100%}#smx-ws .ws-seg button{flex:1}#smx-ws .ws-bar__right{margin-left:auto}#smx-ws .ws-bar__right a.ws-btn,#smx-ws .ws-bar__right [data-act=\"focus0\"]{display:none}#smx-ws .ws-card{padding:22px 18px}#smx-ws .ws-grid,#smx-ws .ws-grid--threads{grid-template-columns:1fr}#smx-ws .ws-spinewrap{position:relative;top:auto}#smx-ws .ws-spinecard{padding:14px 14px 4px}#smx-ws .ws-spinecard__head{flex-direction:column;gap:8px}#smx-ws .ws-post{padding-left:0}#smx-ws .ws-post::before{display:none}#smx-ws .ws-post__band{margin-left:0}#smx-ws .ws-post__ico{flex-basis:46px;width:46px;height:46px;padding:9px}#smx-ws .ws-beat{grid-template-columns:1fr}#smx-ws .ws-beat__pos{flex-direction:row;align-items:baseline;gap:10px;border-right:0;border-bottom:1px solid var(--rule);padding:12px 16px 8px}#smx-ws .ws-beat__wc br{display:none}#smx-ws .ws-beat__focus{margin:0 34px 0 auto}#smx-ws .ws-beat{position:relative}#smx-ws .ws-beat__check{position:absolute;right:14px;top:13px}#smx-ws .ws-act__body{padding-top:40px}#smx-ws .ws-beat__main{padding:14px 16px}#smx-ws .ws-lens{grid-template-columns:1fr}#smx-ws .ws-chain{grid-template-columns:1fr 1fr}#smx-ws .ws-ends{grid-template-columns:1fr}#smx-ws .ws-ends__mid{transform:rotate(90deg);height:40px}#smx-ws .ws-foot__card{flex-direction:column;padding:28px 22px}#smx-ws .ws-focus{padding:0}#smx-ws .ws-focus__in{max-height:100vh;height:100%;border-radius:0}#smx-ws .ws-focus__body{grid-template-columns:1fr}#smx-ws .ws-focus__side{flex-direction:row;align-items:center;gap:10px;padding:14px 18px;border-right:0;border-bottom:1px solid var(--rule);flex-wrap:wrap}#smx-ws .ws-focus__ico{width:42px;height:42px;padding:8px;margin:0}#smx-ws .ws-focus__pct{margin:0 0 0 auto;font-size:22px}#smx-ws .ws-focus__main{padding:18px}#smx-ws .ws-focus__hint{display:none}#smx-ws .ws-focus__nav .ws-btn{max-width:48%;overflow:hidden;text-overflow:ellipsis}}@media print{#smx-ws .ws-bar,#smx-ws .ws-spinewrap{display:none}}#smx-ws .ws-mini{display:flex;height:5px;gap:1px;transition:height .2s}#smx-ws .ws-mini a{display:flex;align-items:center;justify-content:center;background:var(--pc);opacity:.45;text-decoration:none!important;color:#fff;font-size:10px;font-weight:600;overflow:hidden;transition:opacity .2s}#smx-ws .ws-mini a span{opacity:0;white-space:nowrap;transition:opacity .2s}#smx-ws .ws-mini a.is-active{opacity:1}#smx-ws .ws-bar:hover .ws-mini{height:18px}#smx-ws .ws-bar:hover .ws-mini a span{opacity:1}#smx-ws .ws-bar:hover .ws-mini a{opacity:.85}#smx-ws .ws-bar:hover .ws-mini a.is-active{opacity:1;box-shadow:inset 0 -2px 0 #fff}#smx-ws .ws-post{scroll-margin-top:110px}#smx-ws .ws-beat[data-beat=\"lastbeat\"] .ws-beat__pct{font-size:18px}@media (max-width:720px){#smx-ws .ws-bar:hover .ws-mini{height:5px}#smx-ws .ws-bar:hover .ws-mini a span{opacity:0}}#smx-ws .ws-focus__pct small{display:block;font-family:'Open Sans',sans-serif;font-size:12px;color:var(--muted)}",tries=0;
function boot(){if(!document.getElementById("smx-ws"))return;if(!window.SMX){if(++tries<200)setTimeout(boot,50);return}if(!document.getElementById("smx-css-ws")){var st=document.createElement("style");st.id="smx-css-ws";st.textContent=CSS;document.head.appendChild(st)}
var SMXUI = (function (SM) {
var ICONS = {
sleeper: '<path d="M27 7a16 16 0 1 0 13 25A13.5 13.5 0 0 1 27 7Z"/><path d="M37.5 8.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z"/><circle cx="33" cy="19" r=".9" class="f"/><circle cx="41" cy="20" r=".7" class="f"/>',
skeptic: '<path d="M13 43V7h22v36"/><path d="M8 43h32"/><path d="M13 7l9 3v31l-9 2Z"/><circle cx="19" cy="26" r="1" class="f"/><path d="M26 17l6-2M26 25h7M26 33l6 2" class="l"/>',
orphan: '<circle cx="24" cy="6.5" r="2.2"/><path d="M18 14h12l-2.5-4.5h-7Z"/><rect x="16" y="14" width="16" height="21" rx="2"/><path d="M15 35h18l-2 4.5H17Z"/><path d="M24 31c-3.2-2.6-2.6-6.6 0-10 2.6 3.4 3.2 7.4 0 10Z" class="fl"/><path d="M20 18v13M28 18v13" class="l"/>',
wanderer: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="12.5" class="l"/><path d="M24 11.5 28.5 24 24 36.5 19.5 24Z"/><path d="M24 11.5 28.5 24h-9Z" class="f"/><path d="M24 4v3.5M24 40.5V44M4 24h3.5M40.5 24H44"/>',
initiate: '<circle cx="14" cy="24" r="8"/><circle cx="14" cy="24" r="3"/><path d="M22 24h21M37 24v6M42 24v5M32 24v3.5"/>',
seeker: '<path d="M7 27 33 15l2.6 5.6-26 12Z"/><path d="M33 15l6.5-3 2.6 5.6-6.5 3"/><path d="M22 26.5 15.5 43M22 26.5 28.5 43M22 26.5V43"/><path d="M41 4.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
warrior: '<path d="M24 4 27 9v21h-6V9Z"/><path d="M24 9.5v18" class="l"/><path d="M15 30h18"/><path d="M22 30h4v8.5h-4Z"/><circle cx="24" cy="41.5" r="2.4"/>',
shadowdancer: '<path d="M5 18c6-3.5 13-3.5 19 .8 6-4.3 13-4.3 19-.8 0 9.5-5 15.5-10.5 15.5-4 0-6.3-2.8-8.5-6-2.2 3.2-4.5 6-8.5 6C10 33.5 5 27.5 5 18Z"/><path d="M11 22.5c2.2-1.8 5.4-1.8 7.6 0-2.2 2.6-5.4 2.6-7.6 0ZM29.4 22.5c2.2-1.8 5.4-1.8 7.6 0-2.2 2.6-5.4 2.6-7.6 0Z"/><path d="M39 31l5 13" class="l"/>',
sophomore: '<path d="M9 35.5Q8 27 3.5 24.5Q12 21 17.5 27Q19 15 24 8.5Q29 15 30.5 27Q36 21 44.5 24.5Q40 27 39 35.5Z"/><path d="M9 35.5h30v5.5H9Z"/><circle cx="3.6" cy="27" r="2.3"/><circle cx="24" cy="6" r="2.3"/><circle cx="44.4" cy="27" r="2.3"/><path d="M16 38.2h.01M24 38.2h.01M32 38.2h.01" class="dot"/>',
seer: '<path d="M4 26c5-8 12-12 20-12s15 4 20 12c-5 8-12 12-20 12S9 34 4 26Z"/><circle cx="24" cy="26" r="6.5"/><circle cx="24" cy="26" r="2.4" class="f"/><path d="M24 4v5M12 8l2.6 4.2M36 8l-2.6 4.2" class="l"/>',
ascendant: '<path d="M16.5 24a7.5 7.5 0 0 1 15 0"/><path d="M24 9.5V13M14 14l2.3 2.3M34 14l-2.3 2.3M10 22h3M35 22h3" class="l"/><path d="M3 42 17 25l7 8.5 7.5-10L45 42Z"/><path d="M28.2 28l3.3-4.5 3.4 4.6" class="l"/>',
wayfinder: '<path d="M24 3.5 27.6 20.4 44.5 24 27.6 27.6 24 44.5 20.4 27.6 3.5 24 20.4 20.4Z"/><path d="M13 13l5 5M35 13l-5 5M13 35l5-5M35 35l-5-5" class="l"/><circle cx="24" cy="24" r="2.2" class="f"/>',
storyteller: '<path d="M24 18c-6-4-13-4-19-2v24c6-2 13-2 19 2 6-4 13-4 19-2V16c-6-2-13-2-19 2Z"/><path d="M24 18v24"/><path d="M44 3.5c-8 2-13.5 9-15.5 18l2.2 1c3.3-7 8.4-12.5 13.3-19Z"/><path d="M28.5 21.5 26.8 26" class="l"/>'
};
function icon(id, cls) {
return '<svg class="smx-ico ' + (cls || '') + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + (ICONS[id] || '') + '</svg>';
}
var GLYPH = {
star: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>',
quill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 2.5C14 4 9.5 9.5 7.5 17l1.8.8C11.8 12 15.8 7 21 2.5Z" fill="currentColor"/><path d="M7.5 17 5.8 21.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>'
};
var entries = [], byKey = {};
SM.glossary.forEach(function (g) {
var key = SM.slug(g.t);
byKey[key] = g; g.key = key;
[g.t].concat(g.a || []).forEach(function (form) { entries.push({ form: form, key: key, strict: g.strict }); });
});
entries.sort(function (a, b) { return b.form.length - a.form.length; });
function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
var rx = new RegExp('(^|[^A-Za-z\\-])(' + entries.map(function (e) { return reEsc(e.form); }).join('|') + ')(?![A-Za-z\\-])', 'g');
var formMap = {}; entries.forEach(function (e) { formMap[e.form] = e; });
function linkify(root, opts) {
opts = opts || {};
var scopes = root.querySelectorAll('[data-gloss]');
if (root.hasAttribute && root.hasAttribute('data-gloss')) scopes = [root].concat([].slice.call(scopes));
[].forEach.call(scopes, function (scope) {
var seen = {}; var skip = (scope.getAttribute('data-gloss-skip') || '').split(',');
skip.forEach(function (k) { if (k) seen[k] = 1; });
var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
acceptNode: function (n) {
var p = n.parentNode;
while (p && p !== scope) {
if (p.nodeType === 1 && (p.classList.contains('smx-term') || /^(TEXTAREA|INPUT|BUTTON|SELECT|SCRIPT|STYLE|H1|H2|A)$/.test(p.tagName) || p.hasAttribute('data-nogloss') || (p !== scope && p.hasAttribute('data-gloss')))) return NodeFilter.FILTER_REJECT;
p = p.parentNode;
}
return NodeFilter.FILTER_ACCEPT;
}
});
var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
nodes.forEach(function (node) {
var text = node.nodeValue; if (!text || text.length < 2) return;
rx.lastIndex = 0; var m, last = 0, frag = null;
while ((m = rx.exec(text))) {
var form = m[2], e = formMap[form]; if (!e) continue;
var start = m.index + m[1].length;
if (seen[e.key]) continue;
if (e.strict && (start === 0 || /[.!?]\s*$/.test(text.slice(0, start)))) continue;
seen[e.key] = 1;
frag = frag || document.createDocumentFragment();
frag.appendChild(document.createTextNode(text.slice(last, start)));
var span = document.createElement('span');
span.className = 'smx-term'; span.tabIndex = 0; span.setAttribute('role', 'button');
span.setAttribute('data-term', e.key); span.textContent = form;
var g = byKey[e.key]; if (g.posture) span.style.setProperty('--tc', SM.postureById(g.posture).color);
frag.appendChild(span); last = start + form.length;
}
if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
});
});
}
var tip, tipFor = null, hideT = null, showT = null, refHref = '';
function ensureTip(host) {
if (tip) return tip;
tip = document.createElement('div');
tip.className = 'smx-tip'; tip.id = 'smx-tip'; tip.setAttribute('role', 'tooltip');
host.appendChild(tip);
tip.addEventListener('mouseenter', function () { clearTimeout(hideT); });
tip.addEventListener('mouseleave', function () { hideTip(120); });
return tip;
}
function showTip(el) {
var g = byKey[el.getAttribute('data-term')]; if (!g) return;
clearTimeout(hideT);
var pc = g.posture ? SM.postureById(g.posture) : null;
tip.style.setProperty('--tc', pc ? pc.color : '#b89256');
tip.innerHTML = (pc ? '<span class="smx-tip__ico">' + icon(pc.id) + '</span>' : '') +
'<span class="smx-tip__k">' + SM.esc(g.k) + '</span><span class="smx-tip__t">' + SM.esc(g.t) + '</span>' +
'<span class="smx-tip__d">' + SM.esc(g.d) + '</span>' +
(refHref ? '<a class="smx-tip__more" href="' + refHref + '#' + (g.posture ? 'p-' + g.posture : 'g-' + g.key) + '">Open in the reference →</a>' : '');
tip.classList.add('is-on'); tipFor = el; el.setAttribute('aria-describedby', 'smx-tip');
var r = el.getBoundingClientRect(), tw = Math.min(330, window.innerWidth - 24);
tip.style.width = tw + 'px';
var left = Math.max(12, Math.min(window.innerWidth - tw - 12, r.left + r.width / 2 - tw / 2));
var th = tip.offsetHeight, below = r.bottom + 10 + th < window.innerHeight || r.top < th + 20;
tip.style.left = left + 'px';
tip.style.top = (below ? r.bottom + 10 : r.top - th - 10) + 'px';
tip.classList.toggle('is-above', !below);
tip.style.setProperty('--ax', Math.max(14, Math.min(tw - 14, r.left + r.width / 2 - left)) + 'px');
}
function hideTip(delay) {
clearTimeout(hideT);
hideT = setTimeout(function () { if (tip) tip.classList.remove('is-on'); if (tipFor) tipFor.removeAttribute('aria-describedby'); tipFor = null; }, delay || 0);
}
function initTips(root, opts) {
opts = opts || {}; refHref = opts.refHref || '';
ensureTip(document.body);
var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
root.addEventListener('mouseover', function (e) {
if (touch) return; var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
clearTimeout(showT); clearTimeout(hideT); showT = setTimeout(function () { showTip(t); }, 90);
});
root.addEventListener('mouseout', function (e) {
if (touch) return; var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
clearTimeout(showT); hideTip(160);
});
root.addEventListener('click', function (e) {
var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
e.preventDefault(); if (tipFor === t && tip.classList.contains('is-on')) hideTip(); else showTip(t);
});
root.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('smx-term')) showTip(e.target); });
root.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('smx-term')) hideTip(150); });
root.addEventListener('keydown', function (e) {
if (e.target.classList && e.target.classList.contains('smx-term') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showTip(e.target); }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
document.addEventListener('click', function (e) { if (tipFor && !e.target.closest('.smx-term') && !e.target.closest('.smx-tip')) hideTip(); });
window.addEventListener('scroll', function () { if (tipFor && !touch) hideTip(); else if (tipFor) showTip(tipFor); }, { passive: true });
}
function badge(type) {
if (!type) return '';
return '<span class="smx-badge smx-badge--' + type + '" data-nogloss>' + (type === 'MB' ? GLYPH.star : '') + SM.esc(SM.typeNames[type]) + '</span>';
}
function spine(opts) {
opts = opts || {};
var h = '<div class="smx-spine" role="img" aria-label="Story spine: four acts, thirteen archetypal postures and twenty key beats from 1% to 100%">';
h += '<div class="smx-spine__acts">' + SM.acts.map(function (a) {
return '<span style="left:' + ((a.n - 1) * 25) + '%"><b>Act ' + a.roman + '</b> <em>' + a.name + '</em></span>';
}).join('') + '</div>';
h += '<div class="smx-spine__track">';
SM.postures.forEach(function (p) {
var from = p.from - 1, w = p.to - from;
h += '<a class="smx-spine__band" href="#' + (opts.bandHref ? opts.bandHref(p) : 'p-' + p.id) + '" style="left:' + from + '%;width:' + w + '%;--pc:' + p.color + '" data-posture="' + p.id + '" title="' + SM.esc(p.name + ' · ' + p.range) + '"><span>' + SM.esc(p.short) + '</span></a>';
});
[25, 50, 75].forEach(function (x) { h += '<i class="smx-spine__act" style="left:' + x + '%"></i>'; });
h += '</div><div class="smx-spine__beats">';
SM.beats.forEach(function (b) {
h += '<a class="smx-spine__beat smx-spine__beat--' + (b.type || 'x') + '" href="#' + (opts.beatHref ? opts.beatHref(b) : 'b-' + b.id) + '" style="left:' + b.pct + '%" data-beat="' + b.id + '" aria-label="' + SM.esc(b.pos + ' ' + b.name) + '"><i class="smx-spine__d"></i><span class="smx-spine__lbl">' + SM.esc(b.pos) + ' · ' + SM.esc(b.name) + '</span></a>';
});
h += '</div>' + (opts.extra || '') + '</div>';
return h;
}
function braid(w, hgt) {
w = w || 640; hgt = hgt || 90;
var cols = ['#18656e', '#b89256', '#aa6641'], out = '';
for (var k = 0; k < 3; k++) {
var d = '', ph = k * 2 * Math.PI / 3;
for (var x = 0; x <= w; x += 8) {
var y = hgt / 2 + Math.sin(x / w * Math.PI * 4 + ph) * (hgt / 2 - 10);
d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
}
out += '<path pathLength="1" d="' + d + '" stroke="' + cols[k] + '" class="smx-braid__p smx-braid__p' + k + '"/>';
}
return '<svg class="smx-braid" viewBox="0 0 ' + w + ' ' + hgt + '" preserveAspectRatio="none" aria-hidden="true">' + out + '</svg>';
}
function safeStore() {
try { var k = '__smx_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { return null; }
}
return { icon: icon, GLYPH: GLYPH, linkify: linkify, initTips: initTips, badge: badge, spine: spine, braid: braid, byKey: byKey, safeStore: safeStore };
})(SMX);
(function (SM, UI) {
var root = document.getElementById('smx-ws');
if (!root || root.__smx) return; root.__smx = 1;
var esc = SM.esc, md = SM.md;
var KEY = 'smx-beatsheet-v1';
var LS = UI.safeStore();
var store, P, saveT, focusIdx = -1;
function blankProject(title) {
var id = 'm' + Date.now().toString(36);
return { id: id, created: Date.now(), updated: Date.now(), mode: 'plan',
meta: { title: title || '', protagonist: '', objective: '', genre: '', target: '', current: '', chapters: '' },
threads: { armor: '', ghost: '', essence: '', catalyst: '', villain: '', uber: '' }, beats: {} };
}
function load() {
var raw = null; try { raw = LS && LS.getItem(KEY); } catch (e) {}
try { store = raw ? JSON.parse(raw) : null; } catch (e) { store = null; }
if (!store || !store.projects) { var p = blankProject(); store = { v: 1, current: p.id, projects: {} }; store.projects[p.id] = p; }
if (!store.projects[store.current]) store.current = Object.keys(store.projects)[0];
P = store.projects[store.current];
}
function persist() {
P.updated = Date.now();
if (!LS) { status('unsaved'); return; }
try { LS.setItem(KEY, JSON.stringify(store)); status('saved'); } catch (e) { status('full'); }
}
function queueSave() { status('saving'); clearTimeout(saveT); saveT = setTimeout(persist, 450); }
function bdata(id) { return P.beats[id] || (P.beats[id] = {}); }
function num(v) { var n = parseFloat(String(v || '').replace(/[^0-9.]/g, '')); return isFinite(n) && n > 0 ? n : 0; }
function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
function round100(n) { return Math.round(n / 100) * 100; }
function filled(id) { var b = P.beats[id]; return !!(b && b.text && b.text.trim()); }
function postureAt(pct) { for (var i = 0; i < SM.postures.length; i++) { var p = SM.postures[i]; if (pct <= p.to + .5) return p; } return SM.postures[SM.postures.length - 1]; }
function beatQs(b) {
var p = SM.postureById(b.posture), out = [];
var bare = b.name.replace(/^The /, ''), short = b.name.split(' / ').pop();
(p.beatQs || []).forEach(function (q) {
var qn = q.beat.replace(/^The /, '');
if (qn === bare || q.beat === b.name || q.beat === short) { q.qs.forEach(function (x) { out.push({ k: 'Beat-specific', t: x }); }); if (q.aka) out.push({ k: 'Or put another way', t: q.aka }); }
});
(p.authorQs || []).forEach(function (x) { out.push({ k: 'For the ' + p.short, t: x }); });
return out;
}
function field(group, key, label, ph, opts) {
opts = opts || {};
var v = (group === 'meta' ? P.meta : P.threads)[key] || '';
var id = 'ws-' + group + '-' + key;
var input = opts.area
? '<textarea id="' + id + '" class="ws-in ws-in--area" data-g="' + group + '" data-k="' + key + '" rows="2" placeholder="' + esc(ph) + '">' + esc(v) + '</textarea>'
: '<input id="' + id + '" class="ws-in" data-g="' + group + '" data-k="' + key + '" ' + (opts.numeric ? 'inputmode="numeric" ' : '') + 'value="' + esc(v) + '" placeholder="' + esc(ph) + '" autocomplete="off">';
return '<div class="ws-field' + (opts.wide ? ' ws-field--wide' : '') + (opts.cls ? ' ' + opts.cls : '') + '"><label for="' + id + '" data-gloss>' + label + '</label>' + input + (opts.hint ? '<small>' + opts.hint + '</small>' : '') + '</div>';
}
function beatCard(b, i) {
var p = SM.postureById(b.posture), d = bdata(b.id), mb = b.type === 'MB';
var qs = beatQs(b);
var h = '<article class="ws-beat' + (mb ? ' ws-beat--mb' : '') + '" id="b-' + b.id + '" data-beat="' + b.id + '" style="--pc:' + p.color + '">';
h += '<div class="ws-beat__pos"><span class="ws-beat__pct">' + esc(b.pos) + '</span><span class="ws-beat__wc" data-wc="' + b.id + '"></span>' +
'<button class="ws-beat__focus" type="button" data-focus="' + i + '" aria-label="Open ' + esc(b.name) + ' in focus view" title="Focus view">' +
'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
h += '<div class="ws-beat__main"><header class="ws-beat__head"><h3>' + esc(b.name) + '</h3>' + UI.badge(b.type) +
(mb ? '<span class="ws-beat__gov">' + esc(b.fnLabel) + '</span>' : '') + '<span class="ws-beat__check" aria-hidden="true"></span></header>';
h += '<p class="ws-beat__fn" data-gloss>' + md(b.fn) + '</p>';
h += '<p class="ws-beat__prompt" data-gloss><span class="ws-q" aria-hidden="true">' + UI.GLYPH.quill + '</span><em>' + md(b.prompt) + '</em></p>';
h += '<label class="ws-sr" for="ws-t-' + b.id + '">Your ' + esc(b.name) + '</label>';
h += '<textarea id="ws-t-' + b.id + '" class="ws-beat__text" data-b="' + b.id + '" data-f="text" rows="3" placeholder="' + esc(phFor(b)) + '">' + esc(d.text || '') + '</textarea>';
h += '<div class="ws-diag" data-diag="' + b.id + '"><div class="ws-diag__row">' +
'<label>Lands in my draft at word <input class="ws-in ws-in--sm" inputmode="numeric" data-b="' + b.id + '" data-f="at" value="' + esc(d.at || '') + '" placeholder="e.g. 14,200"></label>' +
'<label>Chapter / scene <input class="ws-in ws-in--sm" data-b="' + b.id + '" data-f="where" value="' + esc(d.where || '') + '" placeholder="e.g. Ch. 4"></label>' +
'<span class="ws-diag__drift" data-drift="' + b.id + '"></span></div>' +
'<div class="ws-diag__status" role="radiogroup" aria-label="How is this beat working in your draft?">' +
[['missing', 'Not in the draft yet'], ['weak', 'There, but not earning its weight'], ['working', 'Working']].map(function (s) {
return '<button type="button" role="radio" aria-checked="' + (d.status === s[0]) + '" class="ws-chip ws-chip--' + s[0] + '" data-b="' + b.id + '" data-status="' + s[0] + '">' + s[1] + '</button>';
}).join('') + '</div></div>';
h += '<div class="ws-more"><button type="button" class="ws-tog" aria-expanded="false" data-tog="lens-' + b.id + '"><span>Braided Trifecta lens</span>' + (d.outer || d.inner || d.shadow ? '<i class="ws-tog__dot"></i>' : '') + '</button>' +
(qs.length ? '<button type="button" class="ws-tog" aria-expanded="false" data-tog="deep-' + b.id + '"><span>Go deeper</span><small>' + qs.length + '</small></button>' : '') + '</div>';
h += '<div class="ws-lens" id="lens-' + b.id + '" hidden>' + ['outer', 'inner', 'shadow'].map(function (k) {
var nm = { outer: 'Outer Journey', inner: 'Inner Journey', shadow: 'Shadow Arc' }[k];
return '<div class="ws-lens__f ws-lens__f--' + k + '"><label for="ws-' + k + '-' + b.id + '" data-gloss>' + nm + '</label><textarea id="ws-' + k + '-' + b.id + '" rows="2" data-b="' + b.id + '" data-f="' + k + '" data-ph="' + k + '">' + esc(d[k] || '') + '</textarea></div>';
}).join('') + '</div>';
if (qs.length) h += '<div class="ws-deep" id="deep-' + b.id + '" hidden data-gloss>' + qs.map(function (q) {
return '<div class="ws-deep__q"><span class="smx-eyebrow">' + esc(q.k) + '</span><p>' + md(q.t) + '</p></div>';
}).join('') + '</div>';
h += '</div></article>';
return h;
}
function phFor(b) {
var map = { opening: 'Where do we meet them, and what are they doing when the story opens?', inciting: 'What happens that the Status Quo can’t absorb?', climax: 'The decisive action. What do they do that they couldn’t have done in Act I?', lastbeat: 'The final image, gesture, or choice.' };
return map[b.id] || 'What happens here? A sentence, a scene list, or a page.';
}
function lensPh(k) {
var m = P.meta, t = P.threads;
if (k === 'outer') return m.objective ? 'How does this beat move the pursuit of: ' + m.objective.slice(0, 80) + '?' : 'Goals, obstacles, stakes. What changes in the pursuit?';
if (k === 'inner') return t.armor ? 'What does this do to their armor (' + t.armor.slice(0, 50) + ') and what does it show of their Essence?' : 'What does this do to their Armored Identity? What glimpse of Essence?';
return t.villain ? 'What does this reveal about ' + t.villain.slice(0, 50) + ' or the deeper opposition?' : 'What does this reveal about the opposition?';
}
function render() {
var h = '';
h += '<div class="ws-bar" role="toolbar" aria-label="Worksheet tools"><div class="ws-bar__in">' +
'<div class="ws-bar__brand"><span class="ws-bar__mark">' + UI.icon('wayfinder') + '</span><span>Storymetrics<sup>™</sup> <b>Worksheet</b></span></div>' +
'<div class="ws-bar__proj"><label class="ws-sr" for="ws-proj">Manuscript</label><select id="ws-proj" class="ws-select"></select>' +
'<button type="button" class="ws-btn ws-btn--ghost ws-btn--icon" data-act="projmenu" aria-haspopup="true" aria-expanded="false" title="Manuscript options"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>' +
'<div class="ws-menu" id="ws-projmenu" hidden><button type="button" data-act="new">New manuscript</button><button type="button" data-act="rename">Rename</button><button type="button" data-act="dupe">Duplicate</button><button type="button" data-act="import">Restore from a backup file…</button><hr><button type="button" data-act="delete" class="is-danger">Delete this manuscript…</button></div></div>' +
'<span class="ws-save" id="ws-save" aria-live="polite"></span>' +
'<div class="ws-seg" role="radiogroup" aria-label="Worksheet mode"><button type="button" role="radio" data-mode="plan">Plan</button><button type="button" role="radio" data-mode="diagnose">Diagnose a draft</button></div>' +
'<div class="ws-bar__right"><button type="button" class="ws-btn ws-btn--ghost" data-act="focus0">Focus</button>' +
'<div class="ws-exp"><button type="button" class="ws-btn" data-act="expmenu" aria-haspopup="true" aria-expanded="false">Export</button>' +
'<div class="ws-menu ws-menu--r" id="ws-expmenu" hidden><button type="button" data-act="print"><b>Print or save as PDF</b><small>A clean beat sheet with your entries</small></button>' +
'<button type="button" data-act="word"><b>Word document</b><small>Downloads a .doc you can edit</small></button>' +
'<button type="button" data-act="gdoc"><b>Copy for Google Docs</b><small>Paste into a doc, formatting included</small></button><hr>' +
'<button type="button" data-act="backup"><b>Download a backup</b><small>Move your work to another device</small></button></div></div>' +
'<a class="ws-btn ws-btn--ghost" href="' + SM.urls.reference + '" target="_blank" rel="noopener">Reference ↗</a></div></div>' +
'<div class="ws-obj" id="ws-obj" data-nogloss></div>' +
'<nav class="ws-mini" aria-label="Jump to a posture">' + SM.postures.map(function (p) { return '<a href="#p-' + p.id + '" data-posture="' + p.id + '" style="flex:' + (p.to - p.from + 1) + ';--pc:' + p.color + '"><span>' + esc(p.short) + '</span></a>'; }).join('') + '</nav></div>';
h += '<header class="ws-hero"><div class="ws-wrap"><p class="smx-eyebrow">Storymetrics<sup>™</sup> · Universal Key Beats</p>' +
'<h1>Your beat sheet</h1><p class="ws-hero__lede" data-gloss>A practical Four-Act story structure for fiction writers. Map the key turning points of your story from the Opening to the Aftermath. Use the included prompts to write-by-the-seat-of-your-pants, outline a new manuscript or diagnose a draft that isn’t quite working yet.</p>' +
'<details class="ws-how"><summary>How to use this beat sheet</summary><ul data-gloss>' + SM.howTo.map(function (t) { return '<li>' + md(t) + '</li>'; }).join('') +
'</ul><p class="ws-how__note" data-gloss><strong>Major Beat:</strong> a foundational structural reference point. Hover any underlined term for its definition. For the full Sector Beats and Archetypal Postures, open the <a href="' + SM.urls.reference + '" target="_blank" rel="noopener">Storymetrics Master Reference</a>.</p></details>' +
'<p class="ws-hero__store" id="ws-store"></p></div></header>';
h += '<section class="ws-wrap ws-found" aria-labelledby="ws-found-h"><div class="ws-card"><div class="ws-card__head"><h2 id="ws-found-h">Start with your protagonist</h2><p data-gloss>…and their Primary Objective: the central conflict and desired outcome.</p></div>' +
'<div class="ws-grid">' +
field('meta', 'title', 'Working title', 'Untitled manuscript', {}) +
field('meta', 'protagonist', 'Protagonist', 'Name, and who they are when we meet them', {}) +
field('meta', 'genre', 'Genre', 'e.g. Romantic high fantasy', {}) +
field('meta', 'objective', 'Primary Objective', 'What they consciously want, and what’s in the way', { wide: true, area: true }) +
field('meta', 'target', 'Target word count', 'e.g. 100,000', { numeric: true, hint: 'Shows where each beat lands in words.' }) +
field('meta', 'chapters', 'Planned chapters', 'optional', { numeric: true, hint: 'Adds an approximate chapter to each beat.' }) +
field('meta', 'current', 'Words drafted so far', 'optional', { numeric: true, hint: 'Puts a “you are here” pin on the spine.' }) +
'</div><div class="ws-card__sub"><h3>The threads beneath the plot</h3><p data-gloss>The Inner Journey and Shadow Arc you’ll braid through every beat. Rough answers are fine; they sharpen as you go.</p></div>' +
'<div class="ws-grid ws-grid--threads">' +
field('threads', 'armor', 'Armored Identity', 'The protective self they’ve built', { area: true, cls: 'ws-field--inner' }) +
field('threads', 'ghost', 'Ghost Narrative', 'The past wound or belief driving it', { area: true, cls: 'ws-field--inner' }) +
field('threads', 'essence', 'Essence', 'Who they are beneath the armor', { area: true, cls: 'ws-field--inner' }) +
field('threads', 'catalyst', 'Catalyst', 'The person, experience, or influence that challenges the armor', { area: true, cls: 'ws-field--inner' }) +
field('threads', 'villain', 'Villain', 'The face of the opposition', { area: true, cls: 'ws-field--shadow' }) +
field('threads', 'uber', 'Uber-Antagonist', 'The deeper force underneath it all', { area: true, cls: 'ws-field--shadow' }) +
'</div></div></section>';
h += '<section class="ws-wrap ws-spinewrap" aria-label="Story spine"><div class="ws-spinecard"><div class="ws-spinecard__head"><div><span class="smx-eyebrow">The story spine</span><p class="ws-spinecard__sub">Click a band or a beat to jump there. Filled markers are beats you’ve written.</p></div>' +
'<div class="ws-prog" id="ws-prog"></div></div>' + UI.spine({ extra: '<div class="ws-pin" id="ws-pin" hidden><span></span></div>' }) +
'<div class="ws-legend" data-nogloss><span><i class="lg lg--mb"></i>Major Beat</span><span><i class="lg"></i>Key beat</span><span><i class="lg lg--done"></i>Written</span><span class="ws-legend__note">Percentages are approximate positions, not hard and fast rules; dramatic function comes first.</span></div>' +
'<p class="ws-next" id="ws-next" hidden></p></div></section>';
var bi = 0;
SM.acts.forEach(function (a) {
h += '<section class="ws-act" id="act-' + a.n + '" aria-labelledby="act-h-' + a.n + '"><div class="ws-act__head"><div class="ws-wrap"><span class="ws-act__num">Act ' + a.roman + '</span>' +
'<h2 id="act-h-' + a.n + '">' + a.name + ' <span class="ws-act__range">' + a.range + '</span></h2><p class="ws-act__mv" data-gloss><em>' + md(a.movement) + '</em></p></div></div><div class="ws-wrap ws-act__body">';
SM.postures.filter(function (p) { return p.act === a.n; }).forEach(function (p) {
var pb = SM.beats.filter(function (b) { return b.posture === p.id; });
h += '<div class="ws-post" id="p-' + p.id + '" style="--pc:' + p.color + '"><div class="ws-post__band"><span class="ws-post__ico">' + UI.icon(p.id) + '</span>' +
'<div class="ws-post__txt"><span class="smx-eyebrow">' + esc(p.label) + ' · ' + esc(p.range) + '</span><p data-gloss data-gloss-skip="' + SM.slug(p.name) + '">' + md(p.lead) + '</p></div></div>';
pb.forEach(function (b) { h += beatCard(b, SM.beats.indexOf(b)); bi++; });
h += '</div>';
});
h += '</div></section>';
});
h += '<section class="ws-wrap ws-read" aria-labelledby="ws-read-h"><div class="ws-read__head"><span class="smx-eyebrow">Read it back</span><h2 id="ws-read-h">See the shape of what you’ve written</h2></div>' +
'<div class="ws-tabs" role="tablist">' + [['chain', 'Major Beat chain'], ['thread', 'Transformation thread'], ['ends', 'Bookends'], ['syn', 'Full synopsis']].map(function (t, i) {
return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-controls="pane-' + t[0] + '" aria-selected="' + (i === 0) + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
}).join('') + '</div><div class="ws-pane" id="ws-pane" role="tabpanel"></div></section>';
h += '<footer class="ws-wrap ws-foot"><div class="ws-foot__card"><span class="ws-foot__ico">' + UI.icon('storyteller') + '</span><div><h2>Beyond the beat sheet</h2>' +
SM.beyond.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') +
'<p class="ws-foot__cta"><a class="ws-btn ws-btn--gold" href="' + SM.urls.reference + '" target="_blank" rel="noopener">Open the Master Reference</a><a class="ws-btn ws-btn--line" href="/story-strategy-session">Talk it through with a story coach</a></p></div></div>' +
'<p class="ws-fine">Storymetrics™ and Story Clock™ · © StoryCraft Academy, Inc. Your entries stay in this browser on this device unless you export them.</p></footer>';
h += '<div class="ws-focus" id="ws-focus" hidden role="dialog" aria-modal="true" aria-labelledby="ws-focus-h"></div>';
h += '<div class="ws-modal" id="ws-modal" hidden role="dialog" aria-modal="true"></div>';
h += '<div class="ws-toast" id="ws-toast" role="status" aria-live="polite"></div><input type="file" id="ws-file" accept=".json,application/json" hidden>';
root.innerHTML = h;
UI.linkify(root);
UI.initTips(root, { refHref: SM.urls.reference });
hydrate();
}
function hydrate() {
var sel = root.querySelector('#ws-proj');
sel.innerHTML = Object.keys(store.projects).map(function (k) { var p = store.projects[k]; return '<option value="' + k + '"' + (k === store.current ? ' selected' : '') + '>' + esc(p.meta.title || 'Untitled manuscript') + '</option>'; }).join('');
root.setAttribute('data-mode', P.mode || 'plan');
[].forEach.call(root.querySelectorAll('[data-mode]'), function (b) { if (b.tagName === 'BUTTON') b.setAttribute('aria-checked', b.getAttribute('data-mode') === (P.mode || 'plan')); });
root.querySelector('#ws-store').innerHTML = LS ? 'Your work saves automatically in this browser on this device. Use <b>Export → Download a backup</b> to move it.' : '<b>This browser is blocking storage,</b> so nothing will be kept after you leave. Export before you close the page.';
[].forEach.call(root.querySelectorAll('textarea'), grow);
[].forEach.call(root.querySelectorAll('[data-ph]'), function (t) { t.placeholder = lensPh(t.getAttribute('data-ph')); });
refresh(); tab(currentTab); status(LS ? 'idle' : 'unsaved');
}
function refresh() {
var target = num(P.meta.target), cur = num(P.meta.current), ch = num(P.meta.chapters), done = 0;
SM.beats.forEach(function (b) {
var f = filled(b.id); if (f) done++;
var card = root.querySelector('#b-' + b.id); if (card) card.classList.toggle('is-filled', f);
var dot = root.querySelector('.smx-spine__beat[data-beat="' + b.id + '"]'); if (dot) dot.classList.toggle('is-done', f);
var wc = root.querySelector('[data-wc="' + b.id + '"]');
if (wc) {
var s = '';
if (target) s += '≈ ' + fmt(round100(target * Math.min(b.pct, 100) / 100)) + ' words';
if (ch) s += (s ? '<br>' : '') + 'ch. ' + Math.max(1, Math.ceil(ch * Math.min(b.pct, 100) / 100));
wc.innerHTML = s;
}
var dr = root.querySelector('[data-drift="' + b.id + '"]'), d = P.beats[b.id] || {};
if (dr) {
var at = num(d.at), base = cur || target;
if (at && base) {
var lp = at / base * 100, diff = lp - b.pct, a = Math.abs(diff), cls = a <= 3 ? 'ok' : a <= 8 ? 'near' : 'far';
dr.className = 'ws-diag__drift is-' + cls;
dr.textContent = 'Lands at ' + lp.toFixed(0) + '% · ' + (a < 1 ? 'right on cadence' : a.toFixed(0) + ' pts ' + (diff < 0 ? 'early' : 'late')) + (cls === 'far' ? ' — check its dramatic function' : '');
} else { dr.className = 'ws-diag__drift'; dr.textContent = base ? '' : 'Add your draft’s word count above to see where this lands.'; }
}
});
var tot = SM.beats.length, prog = root.querySelector('#ws-prog');
prog.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" class="bg"/><circle cx="18" cy="18" r="15.5" class="fg" style="stroke-dasharray:' + (97.4 * done / tot).toFixed(1) + ' 97.4"/></svg><span><b>' + done + '</b> of ' + tot + ' beats written</span>';
var pin = root.querySelector('#ws-pin'), next = root.querySelector('#ws-next');
if (cur && target) {
var pct = Math.min(100, cur / target * 100), p = postureAt(pct), nb = null;
for (var i = 0; i < SM.beats.length; i++) if (SM.beats[i].pct > pct) { nb = SM.beats[i]; break; }
pin.hidden = false; pin.style.left = pct + '%';
pin.querySelector('span').textContent = 'You are here · ' + pct.toFixed(0) + '%';
next.hidden = false;
next.innerHTML = '<span class="ws-next__ico" style="color:' + p.color + '">' + UI.icon(p.id) + '</span><span>At ' + fmt(cur) + ' of ' + fmt(target) + ' words your protagonist is in <b style="color:' + p.color + '">' + esc(p.name) + '</b> territory.' +
(nb ? ' Next up: <a href="#b-' + nb.id + '">' + esc(nb.name) + '</a> at ≈ ' + fmt(round100(target * nb.pct / 100)) + ' words, about ' + fmt(Math.max(0, round100(target * nb.pct / 100 - cur))) + ' words away.' : ' You’re into the Aftermath.') + '</span>';
} else { pin.hidden = true; next.hidden = true; }
var obj = root.querySelector('#ws-obj');
obj.innerHTML = P.meta.objective ? '<span class="smx-eyebrow">Primary Objective</span> <span class="ws-obj__t">' + esc(P.meta.objective) + '</span>' : '';
obj.classList.toggle('is-on', !!P.meta.objective);
}
function grow(t) { t.style.height = 'auto'; t.style.height = Math.max(t.scrollHeight + 2, t.classList.contains('ws-beat__text') ? 84 : 46) + 'px'; }
function status(s) {
var el = root.querySelector('#ws-save'); if (!el) return;
var t = new Date(P.updated || Date.now()).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
var m = { idle: 'Saved on this device', saving: 'Saving…', saved: 'Saved · ' + t, unsaved: 'Not saving — export before leaving', full: 'Browser storage is full — download a backup' };
el.textContent = m[s] || ''; el.className = 'ws-save is-' + s;
}
function toast(msg) {
var t = root.querySelector('#ws-toast'); t.textContent = msg; t.classList.add('is-on');
clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('is-on'); }, 3600);
}
var currentTab = 'chain';
function txt(id, k) { var d = P.beats[id] || {}; return (d[k || 'text'] || '').trim(); }
function para(s, emptyMsg) { return s ? esc(s).replace(/\n+/g, '<br>') : '<span class="ws-empty">' + emptyMsg + '</span>'; }
function tab(name) {
currentTab = name;
[].forEach.call(root.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === name); });
var pane = root.querySelector('#ws-pane'), h = '';
pane.setAttribute('aria-labelledby', 'tab-' + name);
if (name === 'chain') {
h += '<p class="ws-pane__intro" data-gloss>' + md(SM.considerations.majorIntro) + '</p><ol class="ws-chain">';
SM.beats.filter(function (b) { return b.type === 'MB'; }).forEach(function (b) {
h += '<li><a href="#b-' + b.id + '" class="ws-chain__k"><span class="ws-chain__pos">' + esc(b.pos) + '</span><b>' + esc(b.name) + '</b><span class="ws-chain__fn">' + esc(b.fnLabel) + '</span></a><div class="ws-chain__t">' + para(txt(b.id), 'Not written yet') + '</div></li>';
});
h += '</ol>';
} else if (name === 'thread') {
h += '<p class="ws-pane__intro" data-gloss>' + md(SM.considerations.armor[2]) + '</p>' +
(P.threads.armor || P.threads.essence ? '<div class="ws-arc"><div><span class="smx-eyebrow">From</span><b>' + para(P.threads.armor, 'Armored Identity') + '</b></div><svg viewBox="0 0 60 12" aria-hidden="true"><path d="M2 6h52M48 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div><span class="smx-eyebrow">Toward</span><b>' + para(P.threads.essence, 'Essence') + '</b></div></div>' : '') +
'<ol class="ws-thread">';
SM.considerations.armorSteps.forEach(function (s) {
var b = SM.beatById(s[0]);
h += '<li style="--pc:' + SM.postureById(b.posture).color + '"><div class="ws-thread__k"><span>' + esc(b.pos) + '</span><a href="#b-' + b.id + '">' + esc(b.name) + '</a><em data-gloss>' + md(s[1]) + '</em></div><div class="ws-thread__t">' + para(txt(b.id, 'inner') || txt(b.id), 'Not written yet') + (txt(b.id, 'inner') ? '<small>From your Inner Journey lens</small>' : '') + '</div></li>';
});
h += '</ol>';
} else if (name === 'ends') {
var o = SM.beatById('opening'), l = SM.beatById('lastbeat');
h += '<p class="ws-pane__intro"><em>' + md(l.prompt) + '</em></p><div class="ws-ends"><div class="ws-ends__c" style="--pc:' + SM.postureById('sleeper').color + '"><span class="ws-ends__ico">' + UI.icon('sleeper') + '</span><span class="smx-eyebrow">' + esc(o.pos) + ' · ' + esc(o.name) + '</span><p>' + para(txt('opening'), 'Your opening isn’t written yet') + '</p></div>' +
'<div class="ws-ends__mid" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M8 20a12 12 0 0 1 24 0M32 20a12 12 0 0 1-24 0" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M29 16l3 4 3-4M11 24l-3-4-3 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></div>' +
'<div class="ws-ends__c" style="--pc:' + SM.postureById('storyteller').color + '"><span class="ws-ends__ico">' + UI.icon('storyteller') + '</span><span class="smx-eyebrow">' + esc(l.pos) + ' · ' + esc(l.name) + '</span><p>' + para(txt('lastbeat'), 'Your last beat isn’t written yet') + '</p></div></div>' +
'<p class="ws-ends__coda"><em>' + esc(SM.considerations.coda[0]) + '</em><br><em>' + esc(SM.considerations.coda[1]) + '</em></p>';
} else {
var any = SM.beats.some(function (b) { return txt(b.id); });
h += '<div class="ws-syn__bar"><p class="ws-pane__intro">Every beat you’ve written, in order, as one read-through.</p><button type="button" class="ws-btn ws-btn--line" data-act="copysyn"' + (any ? '' : ' disabled') + '>Copy synopsis</button></div><div class="ws-syn">';
if (!any) h += '<p class="ws-empty">Nothing written yet. Your beats will gather here as you fill them in.</p>';
SM.acts.forEach(function (a) {
var bs = SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n && txt(b.id); });
if (!bs.length) return;
h += '<h3>Act ' + a.roman + ' · ' + a.name + '</h3>';
bs.forEach(function (b) { h += '<p><span class="ws-syn__k" style="color:' + SM.postureById(b.posture).color + '">' + esc(b.name) + '</span> ' + para(txt(b.id), '') + '</p>'; });
});
h += '</div>';
}
pane.innerHTML = h; UI.linkify(pane);
}
function synopsisText() {
var out = [(P.meta.title || 'Untitled') + ' — synopsis', ''];
SM.acts.forEach(function (a) {
var bs = SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n && txt(b.id); });
if (!bs.length) return; out.push('ACT ' + a.roman + ' · ' + a.name.toUpperCase());
bs.forEach(function (b) { out.push(b.name + ': ' + txt(b.id)); }); out.push('');
});
return out.join('\n');
}
function openFocus(i) {
focusIdx = Math.max(0, Math.min(SM.beats.length - 1, i));
var b = SM.beats[focusIdx], p = SM.postureById(b.posture), d = bdata(b.id), qs = beatQs(b), fo = root.querySelector('#ws-focus');
var h = '<div class="ws-focus__in' + (b.type === 'MB' ? ' is-mb' : '') + '" style="--pc:' + p.color + '"><div class="ws-focus__top">' +
'<span class="ws-focus__step">' + (focusIdx + 1) + ' / ' + SM.beats.length + '</span><div class="ws-focus__dots" aria-hidden="true">' +
SM.beats.map(function (x, j) { return '<i class="' + (j === focusIdx ? 'is-cur ' : '') + (filled(x.id) ? 'is-done ' : '') + (x.type === 'MB' ? 'is-mb' : '') + '" style="--dc:' + SM.postureById(x.posture).color + '"></i>'; }).join('') +
'</div><button type="button" class="ws-focus__x" data-act="closefocus" aria-label="Close focus view">×</button></div>' +
'<div class="ws-focus__body"><div class="ws-focus__side"><span class="ws-focus__ico">' + UI.icon(p.id) + '</span><span class="smx-eyebrow">' + esc(p.label) + '</span><b class="ws-focus__pn">' + esc(p.name) + '</b><span class="ws-focus__pct">' + esc(b.pos) + '</span></div>' +
'<div class="ws-focus__main"><h2 id="ws-focus-h">' + esc(b.name) + ' ' + UI.badge(b.type) + '</h2><p class="ws-focus__fn" data-gloss>' + md(b.fn) + '</p><p class="ws-focus__prompt" data-gloss><em>' + md(b.prompt) + '</em></p>' +
'<label class="ws-sr" for="ws-ft">Your ' + esc(b.name) + '</label><textarea id="ws-ft" class="ws-focus__text" data-b="' + b.id + '" data-f="text" placeholder="' + esc(phFor(b)) + '">' + esc(d.text || '') + '</textarea>' +
(qs.length ? '<details class="ws-focus__deep"><summary>Go deeper · ' + qs.length + ' question' + (qs.length > 1 ? 's' : '') + '</summary><div data-gloss>' + qs.map(function (q) { return '<p><span class="smx-eyebrow">' + esc(q.k) + '</span><br>' + md(q.t) + '</p>'; }).join('') + '</div></details>' : '') +
'</div></div><div class="ws-focus__nav"><button type="button" class="ws-btn ws-btn--line" data-act="fprev"' + (focusIdx ? '' : ' disabled') + '>← ' + (focusIdx ? esc(SM.beats[focusIdx - 1].name) : '') + '</button>' +
'<span class="ws-focus__hint">Alt + ← / → to move · Esc to close</span>' +
'<button type="button" class="ws-btn ws-btn--gold" data-act="fnext">' + (focusIdx < SM.beats.length - 1 ? esc(SM.beats[focusIdx + 1].name) + ' →' : 'Done') + '</button></div></div>';
fo.innerHTML = h; fo.hidden = false; document.documentElement.classList.add('smx-noscroll');
UI.linkify(fo);
var ta = fo.querySelector('#ws-ft'); setTimeout(function () { ta.focus(); ta.selectionStart = ta.selectionEnd = ta.value.length; }, 30);
}
function closeFocus() {
var fo = root.querySelector('#ws-focus'); if (fo.hidden) return;
fo.hidden = true; document.documentElement.classList.remove('smx-noscroll');
var b = SM.beats[focusIdx]; var card = root.querySelector('#b-' + b.id);
if (card) { card.scrollIntoView({ block: 'center' }); var t = card.querySelector('.ws-beat__text'); if (t) { t.value = bdata(b.id).text || ''; grow(t); } }
refresh();
}
function modal(opts) {
var m = root.querySelector('#ws-modal');
m.innerHTML = '<div class="ws-modal__in"><h2>' + esc(opts.title) + '</h2>' + (opts.body ? '<p>' + opts.body + '</p>' : '') +
(opts.input != null ? '<input class="ws-in" id="ws-modal-in" value="' + esc(opts.input) + '" autocomplete="off">' : '') +
'<div class="ws-modal__btns"><button type="button" class="ws-btn ws-btn--line" data-m="no">Cancel</button><button type="button" class="ws-btn ' + (opts.danger ? 'ws-btn--danger' : 'ws-btn--gold') + '" data-m="ok">' + esc(opts.ok || 'OK') + '</button></div></div>';
m.hidden = false;
var inp = m.querySelector('#ws-modal-in'); setTimeout(function () { (inp || m.querySelector('[data-m="ok"]')).focus(); if (inp) inp.select(); }, 20);
function done(ok) { m.hidden = true; m.onclick = null; m.onkeydown = null; if (ok) opts.onOk(inp ? inp.value.trim() : true); }
m.onclick = function (e) { var b = e.target.closest('[data-m]'); if (b) done(b.getAttribute('data-m') === 'ok'); else if (e.target === m) done(false); };
m.onkeydown = function (e) { if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); };
}
function docHTML(forWord) {
var m = P.meta, t = P.threads, mode = P.mode === 'diagnose';
var css = 'body{font-family:Georgia,serif;color:#17231e;line-height:1.5;font-size:11.5pt;max-width:720px;margin:0 auto;padding:24px}h1{font-size:24pt;font-weight:normal;margin:0 0 4px}h2{font-size:15pt;font-weight:normal;border-bottom:1.5px solid #b89256;padding-bottom:4px;margin:26px 0 10px;color:#17231e}h3{font-size:12pt;margin:16px 0 2px}.k{font-family:Arial,sans-serif;font-size:8.5pt;letter-spacing:1.5px;text-transform:uppercase;color:#6b7a70}.mb{color:#8a6a2f}.p{font-style:italic;color:#4a5a52;margin:2px 0 6px}.t{margin:4px 0 10px;white-space:pre-wrap}.e{color:#9aa59f;font-style:italic}table{border-collapse:collapse;width:100%;margin:6px 0 4px}td{padding:5px 8px;vertical-align:top;border:1px solid #ddd8c8;font-size:10.5pt}td.l{width:30%;font-family:Arial,sans-serif;font-size:8.5pt;letter-spacing:1px;text-transform:uppercase;color:#6b7a70}.lens{margin:2px 0 10px 14px;font-size:10.5pt}.foot{margin-top:30px;font-size:8.5pt;color:#6b7a70;font-family:Arial,sans-serif}';
function row(l, v) { return v ? '<tr><td class="l">' + esc(l) + '</td><td>' + esc(v).replace(/\n/g, '<br>') + '</td></tr>' : ''; }
var h = '<h1>' + esc(m.title || 'Untitled manuscript') + '</h1><div class="k">Storymetrics™ Beat Sheet · Universal Key Beats</div>';
var rows = row('Protagonist', m.protagonist) + row('Primary Objective', m.objective) + row('Genre', m.genre) + row('Target word count', m.target) + row('Words drafted', m.current) +
row('Armored Identity', t.armor) + row('Ghost Narrative', t.ghost) + row('Essence', t.essence) + row('Catalyst', t.catalyst) + row('Villain', t.villain) + row('Uber-Antagonist', t.uber);
if (rows) h += '<table>' + rows + '</table>';
var target = num(m.target);
SM.acts.forEach(function (a) {
h += '<h2>Act ' + a.roman + ' · ' + a.name + ' <span class="k">' + a.range + '</span></h2>';
SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n; }).forEach(function (b) {
var d = P.beats[b.id] || {}, p = SM.postureById(b.posture);
h += '<h3' + (b.type === 'MB' ? ' class="mb"' : '') + '>' + esc(b.pos) + ' · ' + esc(b.name) + (b.type ? ' <span class="k">' + SM.typeNames[b.type] + '</span>' : '') + '</h3>';
h += '<div class="k">' + esc(p.name) + (target ? ' · ≈ ' + fmt(round100(target * Math.min(b.pct, 100) / 100)) + ' words' : '') + '</div>';
h += '<div class="p">' + esc(b.prompt) + '</div>';
h += '<div class="t">' + (d.text ? esc(d.text) : '<span class="e">—</span>') + '</div>';
var lens = [['Outer Journey', d.outer], ['Inner Journey', d.inner], ['Shadow Arc', d.shadow]].filter(function (x) { return x[1]; });
if (lens.length) h += '<div class="lens">' + lens.map(function (x) { return '<b>' + x[0] + ':</b> ' + esc(x[1]); }).join('<br>') + '</div>';
if (mode && (d.at || d.where || d.status)) h += '<div class="lens"><b>In the draft:</b> ' + esc([d.where, d.at ? 'word ' + d.at : '', { missing: 'not in the draft yet', weak: 'there, but not earning its weight', working: 'working' }[d.status]].filter(Boolean).join(' · ')) + '</div>';
});
});
h += '<p class="foot">Storymetrics™ and Story Clock™ · StoryCraft Academy, Inc. · storycraftacademy.org</p>';
var head = '<meta charset="utf-8"><title>' + esc(m.title || 'Beat sheet') + '</title><style>' + css + '</style>';
if (forWord) return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head>' + head + '</head><body>' + h + '</body></html>';
return '<!DOCTYPE html><html><head>' + head + '<style>@page{margin:18mm}body{padding:0}</style></head><body>' + h + '</body></html>';
}
function fname(ext) { return ((P.meta.title || 'Beat sheet').replace(/[^\p{L}\p{N} ._-]/gu, '').trim() || 'Beat sheet') + ' - Storymetrics Beat Sheet.' + ext; }
function download(content, type, name) {
var blob = new Blob([content], { type: type }), a = document.createElement('a');
a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function doPrint() {
var f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
document.body.appendChild(f); var w = f.contentWindow; w.document.open(); w.document.write(docHTML(false)); w.document.close();
setTimeout(function () { try { w.focus(); w.print(); } catch (e) { toast('Printing was blocked. Try the Word export instead.'); } setTimeout(function () { f.remove(); }, 1500); }, 350);
}
function copyRich() {
var html = docHTML(false), plain = synopsisText();
if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([plain], { type: 'text/plain' }) })])
.then(function () { toast('Copied. Open a Google Doc and paste: the headings and formatting come with it.'); }, fallback);
} else fallback();
function fallback() {
var d = document.createElement('div'); d.contentEditable = 'true'; d.style.cssText = 'position:fixed;left:-9999px;top:0'; d.innerHTML = html.replace(/^[\s\S]*<body>|<\/body>[\s\S]*$/g, '');
document.body.appendChild(d); var r = document.createRange(); r.selectNodeContents(d); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} s.removeAllRanges(); d.remove();
toast(ok ? 'Copied. Paste it into a Google Doc.' : 'Your browser blocked copying. Use the Word export and open it in Google Docs.');
}
}
function copyText(s, msg) {
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(function () { toast(msg); }, function () { toast('Copy was blocked by the browser.'); });
else toast('Copy isn’t available in this browser.');
}
function importFile(file) {
var r = new FileReader();
r.onload = function () {
try {
var data = JSON.parse(r.result), list = data.projects ? Object.keys(data.projects).map(function (k) { return data.projects[k]; }) : (data.meta ? [data] : []);
if (!list.length) throw 0;
list.forEach(function (p) { var np = blankProject(); np.meta = Object.assign(np.meta, p.meta || {}); np.threads = Object.assign(np.threads, p.threads || {}); np.beats = p.beats || {}; np.mode = p.mode || 'plan'; store.projects[np.id] = np; store.current = np.id; });
P = store.projects[store.current]; persist(); render(); toast('Restored ' + list.length + ' manuscript' + (list.length > 1 ? 's' : '') + ' from your backup.');
} catch (e) { toast('That file isn’t a Storymetrics worksheet backup.'); }
};
r.readAsText(file);
}
function closeMenus(except) { [].forEach.call(root.querySelectorAll('.ws-menu'), function (m) { if (m !== except) { m.hidden = true; var b = m.previousElementSibling; if (b) b.setAttribute('aria-expanded', 'false'); } }); }
function toggleMenu(id, btn) { var m = root.querySelector(id); closeMenus(m); m.hidden = !m.hidden; btn.setAttribute('aria-expanded', String(!m.hidden)); if (!m.hidden) m.querySelector('button').focus(); }
root.addEventListener('input', function (e) {
var t = e.target;
if (t.tagName === 'TEXTAREA') grow(t);
var g = t.getAttribute('data-g'), b = t.getAttribute('data-b'), f = t.getAttribute('data-f');
if (g) { (g === 'meta' ? P.meta : P.threads)[t.getAttribute('data-k')] = t.value;
if (t.getAttribute('data-k') === 'title') { var o = root.querySelector('#ws-proj option[value="' + store.current + '"]'); if (o) o.textContent = t.value || 'Untitled manuscript'; }
if (g === 'threads' || t.getAttribute('data-k') === 'objective') [].forEach.call(root.querySelectorAll('[data-ph]'), function (x) { x.placeholder = lensPh(x.getAttribute('data-ph')); });
}
if (b && f) { bdata(b)[f] = t.value; if (f !== 'text' && f !== 'at' && f !== 'where') { var card = root.querySelector('#b-' + b + ' .ws-tog[data-tog="lens-' + b + '"]'); if (card && !card.querySelector('.ws-tog__dot')) card.insertAdjacentHTML('beforeend', '<i class="ws-tog__dot"></i>'); } }
refresh(); queueSave();
});
root.addEventListener('change', function (e) {
if (e.target.id === 'ws-proj') { store.current = e.target.value; P = store.projects[store.current]; persist(); render(); }
if (e.target.id === 'ws-file' && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ''; }
});
root.addEventListener('click', function (e) {
var t = e.target.closest('button,a'); if (!t || !root.contains(t)) { closeMenus(); return; }
var act = t.getAttribute('data-act');
if (!t.closest('.ws-menu') && act !== 'projmenu' && act !== 'expmenu') closeMenus();
if (t.hasAttribute('data-mode') && t.tagName === 'BUTTON') { P.mode = t.getAttribute('data-mode'); hydrate(); queueSave(); return; }
if (t.hasAttribute('data-tog')) {
var pane = root.querySelector('#' + t.getAttribute('data-tog')), open = pane.hidden; pane.hidden = !open; t.setAttribute('aria-expanded', String(open));
if (open) [].forEach.call(pane.querySelectorAll('textarea'), grow); return;
}
if (t.hasAttribute('data-status')) {
var bid = t.getAttribute('data-b'), st = t.getAttribute('data-status'), d = bdata(bid); d.status = d.status === st ? '' : st;
[].forEach.call(t.parentNode.children, function (c) { c.setAttribute('aria-checked', String(c.getAttribute('data-status') === d.status)); });
root.querySelector('#b-' + bid).setAttribute('data-status', d.status || ''); queueSave(); return;
}
if (t.hasAttribute('data-focus')) { openFocus(+t.getAttribute('data-focus')); return; }
if (t.hasAttribute('data-tab')) { tab(t.getAttribute('data-tab')); return; }
var href = t.getAttribute('href');
if (href && href.charAt(0) === '#' && href.length > 1) {
var tgt = root.querySelector(href); if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior: 'smooth', block: href.indexOf('#b-') === 0 ? 'center' : 'start' }); tgt.classList.add('is-flash'); setTimeout(function () { tgt.classList.remove('is-flash'); }, 1600); var ta = tgt.querySelector && tgt.querySelector('.ws-beat__text'); if (ta) setTimeout(function () { ta.focus({ preventScroll: true }); }, 500); }
return;
}
switch (act) {
case 'projmenu': toggleMenu('#ws-projmenu', t); break;
case 'expmenu': toggleMenu('#ws-expmenu', t); break;
case 'new': closeMenus(); modal({ title: 'New manuscript', input: '', ok: 'Create', onOk: function (v) { var p = blankProject(v || 'Untitled manuscript'); store.projects[p.id] = p; store.current = p.id; P = p; persist(); render(); toast('Started a fresh beat sheet.'); } }); break;
case 'rename': closeMenus(); modal({ title: 'Rename manuscript', input: P.meta.title, ok: 'Rename', onOk: function (v) { P.meta.title = v || 'Untitled manuscript'; persist(); render(); } }); break;
case 'dupe': closeMenus(); var c = JSON.parse(JSON.stringify(P)), np = blankProject(); c.id = np.id; c.meta.title = (P.meta.title || 'Untitled') + ' (copy)'; store.projects[c.id] = c; store.current = c.id; P = c; persist(); render(); toast('Duplicated. You’re now editing the copy.'); break;
case 'import': closeMenus(); root.querySelector('#ws-file').click(); break;
case 'delete': closeMenus(); modal({ title: 'Delete “' + (P.meta.title || 'Untitled') + '”?', body: 'This removes the manuscript and all its beats from this browser. Download a backup first if you might want it later.', ok: 'Delete', danger: true, onOk: function () {
delete store.projects[store.current]; var ks = Object.keys(store.projects); if (!ks.length) { var p = blankProject(); store.projects[p.id] = p; ks = [p.id]; } store.current = ks[0]; P = store.projects[ks[0]]; persist(); render(); toast('Deleted.'); } }); break;
case 'print': closeMenus(); doPrint(); break;
case 'word': closeMenus(); download(docHTML(true), 'application/msword', fname('doc')); toast('Downloaded a Word document.'); break;
case 'gdoc': closeMenus(); copyRich(); break;
case 'backup': closeMenus(); download(JSON.stringify({ app: 'storymetrics-worksheet', v: 1, exported: new Date().toISOString(), projects: store.projects }, null, 1), 'application/json', 'Storymetrics worksheet backup ' + new Date().toISOString().slice(0, 10) + '.json'); toast('Backup downloaded. Restore it from the ⋯ menu on any device.'); break;
case 'focus0': var first = 0; for (var i = 0; i < SM.beats.length; i++) if (!filled(SM.beats[i].id)) { first = i; break; } openFocus(first); break;
case 'closefocus': closeFocus(); break;
case 'fprev': openFocus(focusIdx - 1); break;
case 'fnext': if (focusIdx < SM.beats.length - 1) openFocus(focusIdx + 1); else closeFocus(); break;
case 'copysyn': copyText(synopsisText(), 'Synopsis copied.'); break;
}
});
root.addEventListener('focusout', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-b') && currentTab) { clearTimeout(root.__tt); root.__tt = setTimeout(function () { tab(currentTab); }, 200); } });
document.addEventListener('keydown', function (e) {
var fo = root.querySelector('#ws-focus');
if (fo && !fo.hidden) {
if (e.key === 'Escape') { e.preventDefault(); closeFocus(); }
if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); if (focusIdx < SM.beats.length - 1) openFocus(focusIdx + 1); }
if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); if (focusIdx > 0) openFocus(focusIdx - 1); }
} else if (e.key === 'Escape') closeMenus();
});
document.addEventListener('click', function (e) { if (!root.contains(e.target)) closeMenus(); });
window.addEventListener('storage', function (e) { if (e.key === KEY && document.activeElement && !root.contains(document.activeElement)) { load(); render(); } });
function spy() {
var bands = root.querySelectorAll('.smx-spine__band,.ws-mini a'), best = null, y = window.innerHeight * .35;
SM.postures.forEach(function (p) { var el = root.querySelector('#p-' + p.id); if (el) { var r = el.getBoundingClientRect(); if (r.top < y && r.bottom > y) best = p.id; } });
[].forEach.call(bands, function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === best); });
}
window.addEventListener('scroll', function () { if (!spy.t) spy.t = requestAnimationFrame(function () { spy.t = 0; spy(); }); }, { passive: true });
load(); render();
})(SMX, SMXUI);
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot()}();
