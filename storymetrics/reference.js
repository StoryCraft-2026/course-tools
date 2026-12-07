/* Storymetrics reference (design + behaviour). Built from storymetrics/src by build.js. Edit src, not this file. */
!function(){var CSS="@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap');.smx{--noir:#17231e;--noir2:#22322b;--gold:#b89256;--gold-lt:#d4b67a;--jade:#639984;--jade-lt:#8fbdaa;--creme:#f0eee6;--paper:#f7f5ef;--copper:#aa6641;--teal:#18656e;--ink:#2c3a33;--muted:#6b7a70;--rule:rgba(23,35,30,.13);font-family:'Open Sans',system-ui,sans-serif!important;color:var(--ink);font-size:16.5px;line-height:1.65;-webkit-font-smoothing:antialiased;text-align:left;box-sizing:border-box}.smx *,.smx *::before,.smx *::after{box-sizing:border-box}.smx h1,.smx h2,.smx h3,.smx h4{font-family:'Libre Baskerville',Georgia,serif!important;color:var(--noir);font-weight:400;margin:0;line-height:1.25;letter-spacing:-.005em;text-transform:none}.smx p{margin:0 0 .85em}.smx ul,.smx ol{margin:0;padding:0}.smx ul li,.smx ol li{list-style:none!important;padding-left:0;margin:0}.smx ul li::before,.smx ol li::before{content:none!important;display:none!important}.smx a{color:var(--teal)}.smx button{font-family:inherit;cursor:pointer}.smx .smx-eyebrow{font-size:11.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}.smx-ico{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:block}.smx-ico .f{fill:currentColor;stroke:none}.smx-ico .fl{fill:currentColor;fill-opacity:.22}.smx-ico .l{stroke-width:1.2;opacity:.75}.smx-ico .dot{stroke-width:2.6}.smx .smx-term{--tc:var(--gold);border-bottom:1.5px dotted color-mix(in srgb,var(--tc) 85%,transparent);cursor:help;transition:background .15s,border-color .15s;border-radius:2px;outline:none}.smx .smx-term:hover,.smx .smx-term:focus-visible{background:color-mix(in srgb,var(--tc) 16%,transparent);border-bottom-style:solid}.smx-tip{position:fixed;z-index:2147483000;left:0;top:0;width:320px;background:#17231e;color:#f0eee6;border-radius:10px;padding:14px 16px 13px;box-shadow:0 14px 40px rgba(10,18,15,.32);font:14px/1.55 'Open Sans',system-ui,sans-serif;opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity .16s,transform .16s;border-top:3px solid var(--tc,#b89256);text-align:left}.smx-tip.is-on{opacity:1;transform:none;pointer-events:auto}.smx-tip::after{content:'';position:absolute;top:-9px;left:var(--ax,50%);margin-left:-6px;border:6px solid transparent;border-bottom-color:var(--tc,#b89256)}.smx-tip.is-above::after{top:auto;bottom:-12px;border-bottom-color:transparent;border-top-color:#17231e}.smx-tip__ico{float:right;width:34px;height:34px;color:var(--tc);margin:0 0 4px 10px;opacity:.95}.smx-tip__k{display:block;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#8fbdaa;font-weight:700}.smx-tip__t{display:block;font-family:'Libre Baskerville',Georgia,serif;font-size:17px;color:#d4b67a;margin:2px 0 6px}.smx-tip__d{display:block;color:#e6e3d8}.smx-tip__more{display:inline-block;margin-top:8px;color:#d4b67a!important;font-size:12.5px;font-weight:600;text-decoration:none!important}.smx-tip__more:hover{text-decoration:underline!important}.smx .smx-badge{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;padding:3px 9px 3px 8px;border-radius:999px;line-height:1.3;white-space:nowrap;vertical-align:middle}.smx .smx-badge svg{width:11px;height:11px;fill:currentColor}.smx .smx-badge--MB{background:var(--gold);color:var(--noir)}.smx .smx-badge--SB{background:transparent;color:var(--teal);box-shadow:inset 0 0 0 1.3px var(--teal)}.smx .smx-badge--RB{background:transparent;color:var(--copper);box-shadow:inset 0 0 0 1.3px var(--copper)}.smx .smx-badge--PV{background:transparent;color:var(--muted);box-shadow:inset 0 0 0 1.3px rgba(107,122,112,.7)}.smx-spine{position:relative;padding:26px 0 54px;user-select:none;overflow-x:clip}.smx-spine__acts{position:relative;height:18px;margin-bottom:8px}.smx-spine__acts span{position:absolute;top:0;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);white-space:nowrap;padding-left:6px}.smx-spine__acts b{color:var(--noir);font-weight:700}.smx-spine__acts em{font-style:normal}.smx-spine__track{position:relative;height:30px;border-radius:6px;overflow:hidden;background:rgba(23,35,30,.06)}.smx a.smx-spine__band{position:absolute;top:0;bottom:0;background:var(--pc);opacity:.88;display:flex;align-items:center;justify-content:center;text-decoration:none!important;color:#fff;font-size:10.5px;font-weight:600;letter-spacing:.04em;overflow:hidden;transition:opacity .2s,filter .2s;border-right:1px solid rgba(255,255,255,.35)}.smx a.smx-spine__band span{white-space:nowrap;overflow:hidden;text-overflow:clip;padding:0 2px}.smx a.smx-spine__band:hover,.smx a.smx-spine__band.is-active{opacity:1;filter:brightness(1.08)}.smx-spine__act{position:absolute;top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:var(--noir);opacity:.65}.smx-spine__beats{position:relative;height:30px}.smx a.smx-spine__beat{position:absolute;top:4px;width:22px;height:22px;margin-left:-11px;display:flex;align-items:center;justify-content:center;z-index:1;text-decoration:none!important}.smx .smx-spine__d{display:block;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.6px var(--noir);transition:transform .15s,background .2s}.smx a.smx-spine__beat--MB .smx-spine__d{width:14px;height:14px;border-radius:2px;transform:rotate(45deg);background:var(--noir);box-shadow:0 0 0 2px var(--gold)}.smx a.smx-spine__beat.is-done .smx-spine__d{background:var(--teal);box-shadow:0 0 0 1.6px var(--teal)}.smx a.smx-spine__beat--MB.is-done .smx-spine__d{background:var(--gold);box-shadow:0 0 0 2px var(--noir)}.smx a.smx-spine__beat:hover{z-index:3}.smx a.smx-spine__beat:hover .smx-spine__d{transform:scale(1.35)}.smx a.smx-spine__beat--MB:hover .smx-spine__d{transform:rotate(45deg) scale(1.25)}.smx .smx-spine__lbl{position:absolute;top:26px;left:50%;transform:translateX(-50%);background:var(--noir);color:var(--creme);font-size:11.5px;white-space:nowrap;padding:4px 8px;border-radius:5px;opacity:0;pointer-events:none;transition:opacity .15s}.smx a.smx-spine__beat:nth-last-child(-n+3) .smx-spine__lbl{left:auto;right:0;transform:none}.smx a.smx-spine__beat:nth-child(-n+2) .smx-spine__lbl{left:-4px;transform:none}.smx a.smx-spine__beat:hover .smx-spine__lbl,.smx a.smx-spine__beat:focus-visible .smx-spine__lbl{opacity:1}.smx-braid{width:100%;height:90px;display:block;overflow:visible}.smx-braid__p{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.2s ease}.smx-braid__p1{transition-delay:.25s}.smx-braid__p2{transition-delay:.5s}.is-in .smx-braid__p{stroke-dashoffset:0}@media (prefers-reduced-motion:reduce){.smx-braid__p{stroke-dashoffset:0;transition:none}}@media (max-width:720px){.smx a.smx-spine__band span{display:none}.smx-spine__acts span{font-size:9.5px;letter-spacing:.06em}.smx-spine__acts span em{display:none}}#smx-ref [hidden]{display:none!important}#smx-ref{background:var(--paper);position:relative}#smx-ref .rf-wrap{max-width:1120px;margin:0 auto;padding:0 28px}#smx-ref .rf-sec{padding-top:72px;padding-bottom:10px}#smx-ref h2{font-size:clamp(28px,3.6vw,38px);margin:6px 0 14px}#smx-ref .rf-sub{font-size:18px;color:#3a4a40;max-width:760px}#smx-ref .rf-h3{font-size:21px;margin:38px 0 14px}#smx-ref .rf-btn{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 20px;border-radius:7px;border:0;font-size:15px;font-weight:700;text-decoration:none!important;transition:transform .15s,box-shadow .15s,background .15s;white-space:nowrap}#smx-ref .rf-btn--gold{background:var(--gold);color:var(--noir)!important}#smx-ref .rf-btn--gold:hover{background:var(--gold-lt);transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.2)}#smx-ref .rf-btn--ghost{background:transparent;color:var(--creme)!important;box-shadow:inset 0 0 0 1.3px rgba(240,238,230,.35)}#smx-ref .rf-btn--ghost:hover{background:rgba(240,238,230,.08)}#smx-ref kbd{font:600 11px 'Open Sans',sans-serif;border:1px solid currentColor;border-radius:4px;padding:1px 5px;opacity:.7}#smx-ref .rf-hero{background:var(--noir);color:var(--creme);width:100vw;margin-left:calc(50% - 50vw);padding:80px 0 0;position:relative;overflow:hidden}#smx-ref .rf-hero::before{content:'';position:absolute;left:50%;top:-420px;width:1100px;height:1100px;margin-left:-550px;border-radius:50%;border:1px solid rgba(184,146,86,.16);box-shadow:0 0 0 70px rgba(184,146,86,.025),0 0 0 140px rgba(184,146,86,.02)}#smx-ref .rf-hero .rf-wrap{position:relative;text-align:center}#smx-ref .rf-hero__eb{color:var(--jade-lt)!important}#smx-ref .rf-hero h1{color:var(--creme);font-size:clamp(34px,5.4vw,60px);line-height:1.12;margin:14px auto 20px;max-width:900px}#smx-ref .rf-hero h1 span{color:var(--gold-lt);font-style:italic}#smx-ref .rf-hero h1 sup,#smx-ref .rf-hero__eb sup{font-size:.4em;vertical-align:super}#smx-ref .rf-hero__lede{font-size:19px;color:#d8d4c6;max-width:720px;margin:0 auto}#smx-ref .rf-hero__lede strong{color:var(--gold-lt);font-weight:600}#smx-ref .rf-hero .smx-term{--tc:#d4b67a}#smx-ref .rf-hero__cta{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:30px 0 0}#smx-ref .rf-proc{display:flex;justify-content:center;gap:0;max-width:1180px;margin:64px auto 0;padding:0 20px 34px;position:relative}#smx-ref .rf-proc::before{content:'';position:absolute;left:4%;right:4%;top:31px;height:1px;background:linear-gradient(90deg,transparent,rgba(184,146,86,.5) 8%,rgba(184,146,86,.5) 92%,transparent)}#smx-ref .rf-proc li{flex:1;position:relative;opacity:0;transform:translateY(14px);transition:opacity .5s,transform .5s;transition-delay:calc(var(--i) * 70ms)}#smx-ref .rf-hero.is-in .rf-proc li{opacity:1;transform:none}#smx-ref .rf-proc a{display:flex;flex-direction:column;align-items:center;gap:10px;text-decoration:none!important}#smx-ref .rf-proc__m{width:62px;height:62px;border-radius:50%;background:var(--pc);color:#fff;padding:13px;box-shadow:0 0 0 4px var(--noir),0 0 0 5px rgba(184,146,86,.35);transition:transform .2s,box-shadow .2s}#smx-ref .rf-proc a:hover .rf-proc__m{transform:translateY(-5px);box-shadow:0 0 0 4px var(--noir),0 0 0 6px var(--gold)}#smx-ref .rf-proc__n{font-size:11.5px;color:#cfcbbd;letter-spacing:.02em;text-align:center;line-height:1.3}#smx-ref .rf-proc a:hover .rf-proc__n{color:var(--gold-lt)}#smx-ref .rf-nav{position:sticky;top:var(--smx-top,0px);z-index:40;background:rgba(247,245,239,.97);backdrop-filter:blur(8px);width:100vw;margin-left:calc(50% - 50vw);border-bottom:1px solid var(--rule);transition:box-shadow .2s}#smx-ref .rf-nav.is-stuck{box-shadow:0 8px 24px rgba(23,35,30,.08)}#smx-ref .rf-nav__in{max-width:1180px;margin:0 auto;padding:10px 24px 0;display:grid;grid-template-columns:1fr auto;gap:6px 14px;align-items:center}#smx-ref .rf-nav__acts{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}#smx-ref .rf-nav__acts a{font-size:13px;font-weight:600;color:var(--muted);text-decoration:none!important;padding:5px 11px;border-radius:999px;white-space:nowrap;transition:background .15s,color .15s}#smx-ref .rf-nav__acts a:hover{color:var(--noir);background:rgba(23,35,30,.05)}#smx-ref .rf-nav__acts a.is-active{background:var(--noir);color:var(--gold-lt)}#smx-ref .rf-nav__search{grid-row:1;grid-column:2;width:36px;height:36px;border-radius:50%;border:0;background:var(--noir);color:var(--gold-lt);display:flex;align-items:center;justify-content:center}#smx-ref .rf-nav__search svg,#smx-ref .rf-search__bar svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}#smx-ref .rf-nav__bar{grid-column:1/-1;display:flex;gap:2px;height:8px;margin-top:4px;transition:height .2s}#smx-ref .rf-nav__bar a{background:var(--pc);opacity:.35;border-radius:2px 2px 0 0;display:flex;align-items:center;justify-content:center;overflow:hidden;text-decoration:none!important;color:#fff;font-size:10.5px;font-weight:600;transition:opacity .2s}#smx-ref .rf-nav__bar a span{opacity:0;white-space:nowrap;transition:opacity .2s}#smx-ref .rf-nav__bar a.is-active{opacity:1}#smx-ref .rf-nav:hover .rf-nav__bar{height:20px}#smx-ref .rf-nav:hover .rf-nav__bar a{opacity:.8}#smx-ref .rf-nav:hover .rf-nav__bar a.is-active{opacity:1}#smx-ref .rf-nav:hover .rf-nav__bar a span{opacity:1}#smx-ref .rf-two{display:grid;grid-template-columns:5fr 6fr;gap:48px;align-items:start}#smx-ref .rf-two--top{grid-template-columns:1fr 1fr}#smx-ref .rf-how li{display:flex;gap:16px;padding:14px 0;border-bottom:1px solid var(--rule)}#smx-ref .rf-how li:first-child{padding-top:4px}#smx-ref .rf-how__n{flex:0 0 30px;height:30px;border-radius:50%;background:var(--noir);color:var(--gold-lt);font-family:'Libre Baskerville',Georgia,serif;font-size:14px;display:flex;align-items:center;justify-content:center}#smx-ref .rf-how p{margin:0;font-size:15.5px}#smx-ref .rf-des{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}#smx-ref .rf-des__c{background:#fff;border-radius:12px;padding:18px;border:1px solid var(--rule)}#smx-ref .rf-des__c--MB{background:var(--noir);border-color:rgba(184,146,86,.5);color:#e6e3d8}#smx-ref .rf-des__c--MB .smx-term{--tc:#d4b67a}#smx-ref .rf-des__c p{margin:12px 0 0;font-size:14.5px}#smx-ref .rf-spinecard{margin-top:34px;background:#fff;border-radius:14px;padding:20px 26px 6px;border:1px solid var(--rule)}#smx-ref .rf-spinecard__h{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}#smx-ref .rf-spinecard__n{font-size:12.5px;color:var(--muted)}#smx-ref .rf-tri{padding-bottom:40px}#smx-ref .rf-tri__braid{max-width:1200px;margin:10px auto 0;padding:0 20px}#smx-ref .rf-tri__cols{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:6px}#smx-ref .rf-tri__c{background:#fff;border-radius:14px;padding:24px 24px 18px;border:1px solid var(--rule);border-top:4px solid var(--tc)}#smx-ref .rf-tri__c h3{font-size:22px;color:var(--tc)}#smx-ref .rf-tri__def{font-size:15px;margin:8px 0 14px;color:#3a4a40}#smx-ref .rf-tri__c dl{margin:0}#smx-ref .rf-tri__c dl>div{padding:10px 0;border-top:1px solid var(--rule)}#smx-ref .rf-tri__c dt{font-weight:700;font-size:14px;color:var(--noir)}#smx-ref .rf-tri__c dd{margin:2px 0 0;font-size:14px;color:#4a5a52}#smx-ref .rf-tri__close{font-family:'Libre Baskerville',Georgia,serif;font-size:14.5px;color:var(--tc);margin:12px 0 0;padding-top:12px;border-top:1px solid var(--rule)}#smx-ref .rf-agency{display:flex;gap:20px;margin-top:22px;padding:22px 26px;background:rgba(184,146,86,.1);border-radius:14px;border:1px solid rgba(184,146,86,.3)}#smx-ref .rf-agency__ico{flex:0 0 46px;height:46px;color:var(--gold)}#smx-ref .rf-agency p{font-size:15.5px}#smx-ref .rf-agency p:last-child{margin:0}#smx-ref .rf-act{margin-top:70px}#smx-ref .rf-act__head{background:var(--noir);color:#e6e3d8;width:100vw;margin-left:calc(50% - 50vw);padding:60px 0 54px;position:relative;overflow:hidden;scroll-margin-top:60px}#smx-ref .rf-act__head::after{content:'';position:absolute;right:-140px;bottom:-200px;width:420px;height:420px;border-radius:50%;border:1px solid rgba(184,146,86,.2);box-shadow:0 0 0 40px rgba(184,146,86,.03),0 0 0 80px rgba(184,146,86,.02)}#smx-ref .rf-act__grid{display:grid;grid-template-columns:3fr 2fr;gap:56px;position:relative;z-index:1}#smx-ref .rf-act__num{font-size:12.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--jade-lt)}#smx-ref .rf-act__head h2{color:var(--gold-lt);font-size:clamp(36px,5vw,54px);margin:4px 0 16px}#smx-ref .rf-act__head h2 span{font-family:'Open Sans',sans-serif;font-size:16px;color:rgba(240,238,230,.55);letter-spacing:.04em;vertical-align:middle;margin-left:6px}#smx-ref .rf-act__mv{font-family:'Libre Baskerville',Georgia,serif;font-size:18.5px;color:var(--creme);line-height:1.55;margin-bottom:18px}#smx-ref .rf-act__mv span{display:block;font-family:'Open Sans',sans-serif;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--jade-lt);margin-bottom:4px;font-style:normal}#smx-ref .rf-act__head .smx-term{--tc:#d4b67a}#smx-ref .rf-act__kb{background:rgba(240,238,230,.05);border:1px solid rgba(184,146,86,.25);border-radius:14px;padding:20px 22px}#smx-ref .rf-act__kb .smx-eyebrow{color:var(--jade-lt)}#smx-ref .rf-act__kb ul{margin:10px 0 16px}#smx-ref .rf-act__kb li a{display:flex;gap:10px;align-items:baseline;padding:7px 0;color:var(--creme);text-decoration:none!important;border-bottom:1px solid rgba(240,238,230,.08);font-size:15px}#smx-ref .rf-act__kb li a:hover{color:var(--gold-lt)}#smx-ref .rf-act__kb li a span{flex:0 0 64px;font-family:'Libre Baskerville',Georgia,serif;color:rgba(240,238,230,.55);font-size:14px}#smx-ref .rf-act__kb li a i{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.1em;color:rgba(240,238,230,.55);margin-left:auto}#smx-ref .rf-act__kb li.is-mb a{color:var(--gold-lt);font-weight:600}#smx-ref .rf-act__kb li.is-mb a i{color:var(--noir);background:var(--gold);padding:1px 6px;border-radius:999px}#smx-ref .rf-act__trail{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px}#smx-ref .rf-act__trail a{color:#fff!important;background:var(--pc);padding:3px 10px;border-radius:999px;text-decoration:none!important;font-weight:600}#smx-ref .rf-act__trail b{color:var(--gold);font-weight:400}#smx-ref .rf-plate{display:grid;grid-template-columns:230px 1fr;gap:44px;padding:64px 0 20px;border-bottom:1px solid var(--rule);scroll-margin-top:80px}#smx-ref .rf-plate:last-child{border-bottom:0}#smx-ref .rf-plate__sticky{position:sticky;top:calc(var(--smx-top,0px) + 100px);display:flex;flex-direction:column;align-items:flex-start;gap:4px}#smx-ref .rf-medal{width:108px;height:108px;border-radius:50%;background:var(--pc);color:#fff;padding:24px;box-shadow:0 0 0 7px var(--paper),0 0 0 8.5px color-mix(in srgb,var(--pc) 45%,transparent),0 18px 40px color-mix(in srgb,var(--pc) 30%,transparent);margin-bottom:16px;transform:scale(.9);opacity:.5;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .6s}#smx-ref .rf-plate.is-in .rf-medal{transform:none;opacity:1}#smx-ref .rf-plate__side .smx-eyebrow{color:var(--pc)}#smx-ref .rf-plate__side h3{font-size:30px;color:var(--noir);line-height:1.15}#smx-ref .rf-aka{display:block;font-size:16px;font-style:italic;color:var(--muted);margin-top:2px}#smx-ref .rf-range{font-family:'Libre Baskerville',Georgia,serif;font-size:20px;color:var(--pc);margin-top:6px}#smx-ref .rf-meter{display:block;position:relative;width:100%;height:6px;border-radius:3px;background:rgba(23,35,30,.08);margin:10px 0 16px}#smx-ref .rf-meter i{position:absolute;top:0;bottom:0;background:var(--pc);border-radius:3px;min-width:5px}#smx-ref .rf-plate__ws{font-size:13.5px;font-weight:700;color:var(--pc)!important;text-decoration:none!important;border-bottom:1.5px solid currentColor;padding-bottom:1px}#smx-ref .rf-lead{font-family:'Libre Baskerville',Georgia,serif;font-size:20px;line-height:1.6;color:var(--noir);margin-bottom:22px;padding-left:20px;border-left:3px solid var(--pc)}#smx-ref .rf-lead strong{font-weight:400;color:var(--pc)}#smx-ref .rf-body p{font-size:16.5px;color:#3a4a40}#smx-ref .rf-threads{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--rule);border:1px solid var(--rule);border-radius:12px;overflow:hidden;margin:24px 0 18px}#smx-ref .rf-th{background:#fff;padding:16px 18px}#smx-ref .rf-th__k{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;margin-bottom:6px}#smx-ref .rf-th p{margin:0;font-size:14.5px;color:#3a4a40}#smx-ref .rf-th--outer .rf-th__k{color:var(--teal)}#smx-ref .rf-th--inner .rf-th__k{color:#8a6a2f}#smx-ref .rf-th--shadow .rf-th__k{color:var(--copper)}#smx-ref .rf-th--agency .rf-th__k{color:var(--noir)}#smx-ref .rf-th--outer{box-shadow:inset 3px 0 0 var(--teal)}#smx-ref .rf-th--inner{box-shadow:inset 3px 0 0 var(--gold)}#smx-ref .rf-th--shadow{box-shadow:inset 3px 0 0 var(--copper)}#smx-ref .rf-th--agency{box-shadow:inset 3px 0 0 var(--noir)}#smx-ref .rf-extra{padding:14px 18px;border-radius:10px;background:color-mix(in srgb,var(--pc) 8%,#fff);margin-bottom:12px}#smx-ref .rf-extra .smx-eyebrow{color:var(--pc)}#smx-ref .rf-extra p{margin:4px 0 0;font-size:15px}#smx-ref .rf-turn{padding:16px 20px;border-radius:10px;background:#fff;border:1px solid var(--rule);border-left:4px solid var(--pc);margin-bottom:12px}#smx-ref .rf-turn__l{display:block;font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--pc)}#smx-ref .rf-turn b{font-family:'Libre Baskerville',Georgia,serif;font-weight:400;font-size:18px;color:var(--noir)}#smx-ref .rf-turn p{margin:6px 0 0;font-size:15px}#smx-ref .rf-turn--mb{background:var(--noir);border-color:rgba(184,146,86,.5);border-left-color:var(--gold);color:#e6e3d8}#smx-ref .rf-turn--mb .rf-turn__l{color:var(--gold-lt)}#smx-ref .rf-turn--mb b{color:var(--creme)}#smx-ref .rf-turn--mb .smx-term{--tc:#d4b67a}#smx-ref .rf-beats{margin:30px 0 6px}#smx-ref .rf-beats>.smx-eyebrow{display:block;margin-bottom:10px}#smx-ref .rf-beat{display:grid;grid-template-columns:92px 1fr;background:#fff;border-radius:12px;margin-bottom:10px;border:1px solid var(--rule);border-left:4px solid var(--pc);scroll-margin-top:110px}#smx-ref .rf-beat__pos{padding:18px 0 0 16px;font-family:'Libre Baskerville',Georgia,serif;font-size:21px;color:var(--pc);border-right:1px solid var(--rule)}#smx-ref .rf-beat__main{padding:16px 20px 6px}#smx-ref .rf-beat__head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}#smx-ref .rf-beat__head h4{font-size:19px}#smx-ref .rf-beat__main p{font-size:15px;color:#3a4a40}#smx-ref .rf-beat__prompt{display:flex;gap:8px;font-family:'Libre Baskerville',Georgia,serif;color:var(--noir)!important;font-size:15.5px!important}#smx-ref .rf-q{flex:0 0 17px;width:17px;height:17px;color:var(--pc);margin-top:3px}#smx-ref .rf-q svg{width:100%;height:100%}#smx-ref .rf-beat__gov{font-family:'Libre Baskerville',Georgia,serif;font-style:italic;font-size:13px;color:var(--gold-lt)}#smx-ref .rf-beat--mb{background:var(--noir);border:1px solid rgba(184,146,86,.55);border-left:4px solid var(--gold);box-shadow:0 12px 30px rgba(23,35,30,.15)}#smx-ref .rf-beat--mb .rf-beat__pos{color:var(--gold-lt);border-right-color:rgba(184,146,86,.3);font-size:24px;background:linear-gradient(180deg,rgba(184,146,86,.14),transparent);border-radius:8px 0 0 8px}#smx-ref .rf-beat--mb h4{color:var(--creme);font-size:21px}#smx-ref .rf-beat--mb .rf-beat__main p{color:#d8d4c6}#smx-ref .rf-beat--mb .rf-beat__prompt{color:var(--creme)!important}#smx-ref .rf-beat--mb .rf-q{color:var(--gold)}#smx-ref .rf-beat--mb .smx-term{--tc:#d4b67a}#smx-ref .rf-qs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:22px}#smx-ref .rf-qs__col{background:color-mix(in srgb,var(--pc) 7%,#fff);border-radius:12px;padding:16px 18px;border:1px solid color-mix(in srgb,var(--pc) 18%,transparent)}#smx-ref .rf-qs__k{display:block;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--pc);margin-bottom:6px}#smx-ref .rf-qs__col p{font-family:'Libre Baskerville',Georgia,serif;font-size:15px;line-height:1.6;margin:0 0 8px}#smx-ref .rf-qs__aka{font-size:14px!important;color:var(--muted)}#smx-ref .rf-qs__aka span{font-family:'Open Sans',sans-serif;font-size:10.5px;font-weight:700;letter-spacing:.14em;color:var(--pc)}#smx-ref .rf-note{margin-top:20px;padding:18px 22px;border-radius:12px;background:#fff;border:1px dashed rgba(23,35,30,.25)}#smx-ref .rf-note p{margin:6px 0 0;font-size:15px;color:#4a5a52}#smx-ref .is-flash{animation:rfflash 1.6s ease}@keyframes rfflash{0%,100%{box-shadow:none}25%{box-shadow:0 0 0 5px rgba(184,146,86,.55)}}#smx-ref .rf-struct p{font-size:15.5px}#smx-ref .rf-majors{display:grid;grid-template-columns:repeat(6,1fr);gap:0;margin:18px 0 22px;position:relative}#smx-ref .rf-majors::before{content:'';position:absolute;left:8%;right:8%;top:22px;height:2px;background:linear-gradient(90deg,var(--gold),var(--gold-lt))}#smx-ref .rf-majors li a{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;text-decoration:none!important;color:var(--noir);padding:0 6px}#smx-ref .rf-majors li a::before{content:'';width:22px;height:22px;transform:rotate(45deg);background:var(--noir);box-shadow:0 0 0 3px var(--gold),0 0 0 8px var(--paper);margin:11px 0 14px;position:relative}#smx-ref .rf-majors__p{font-family:'Libre Baskerville',Georgia,serif;color:#8a6a2f;font-size:18px}#smx-ref .rf-majors b{font-size:15px}#smx-ref .rf-majors__f{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}#smx-ref .rf-ladder{counter-reset:l;position:relative;padding-left:0}#smx-ref .rf-ladder li{display:flex;gap:16px;align-items:flex-start;padding:12px 0;position:relative;opacity:.2;transform:translateX(12px);transition:opacity .5s,transform .5s}#smx-ref .rf-ladder.is-in li{opacity:1;transform:none}#smx-ref .rf-ladder li:nth-child(2){transition-delay:.12s}#smx-ref .rf-ladder li:nth-child(3){transition-delay:.24s}#smx-ref .rf-ladder li:nth-child(4){transition-delay:.36s}#smx-ref .rf-ladder li:nth-child(5){transition-delay:.48s}#smx-ref .rf-ladder li:not(:last-child)::after{content:'';position:absolute;left:21px;top:56px;bottom:-8px;width:2px;background:linear-gradient(var(--pc),rgba(23,35,30,.1))}#smx-ref .rf-ladder__ico{flex:0 0 44px;height:44px;border-radius:50%;background:var(--pc);color:#fff;padding:9px}#smx-ref .rf-ladder__p{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--pc)}#smx-ref .rf-ladder p{margin:2px 0 0;font-family:'Libre Baskerville',Georgia,serif;font-size:16px}#smx-ref .rf-coda{display:flex;align-items:center;justify-content:center;gap:28px;margin:60px 0 10px;padding:40px 20px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}#smx-ref .rf-coda__ico{flex:0 0 54px;height:54px}#smx-ref .rf-coda blockquote{margin:0;text-align:center;font-family:'Libre Baskerville',Georgia,serif;font-size:clamp(18px,2.3vw,24px);line-height:1.5;color:var(--noir)}#smx-ref .rf-coda blockquote p{margin:0;font-size:inherit}#smx-ref .rf-gloss__head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}#smx-ref .rf-gloss__f{display:flex;flex-direction:column;gap:6px;width:min(320px,100%)}#smx-ref .rf-gloss__f input{height:42px;border:1px solid rgba(23,35,30,.18);border-radius:8px;padding:0 14px;font:15px 'Open Sans',sans-serif;background:#fff;color:var(--noir);margin:0}#smx-ref .rf-gloss__f input:focus{outline:none;border-color:var(--teal);box-shadow:0 0 0 3px rgba(24,101,110,.14)}#smx-ref .rf-gloss__grid{columns:2;column-gap:44px;margin-top:20px}#smx-ref .rf-gloss__g{break-inside:avoid;margin-bottom:26px}#smx-ref .rf-gloss__g h3{font-size:13px;font-family:'Open Sans',sans-serif!important;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);padding-bottom:6px;border-bottom:2px solid var(--gold);margin-bottom:4px}#smx-ref .rf-gloss__i{padding:10px 0;border-bottom:1px solid var(--rule);break-inside:avoid;scroll-margin-top:110px}#smx-ref .rf-gloss__i dt{font-weight:700;color:var(--noir);font-size:15px}#smx-ref .rf-gloss__i dt a{color:var(--pc,var(--noir));text-decoration:none}#smx-ref .rf-gloss__i dt small{font-weight:600;font-size:11.5px;color:var(--muted);margin-left:4px}#smx-ref .rf-gloss__i dd{margin:2px 0 0;font-size:14.5px;color:#4a5a52}#smx-ref .rf-gloss__none{color:var(--muted);font-style:italic}#smx-ref .rf-foot{padding:60px 0 40px}#smx-ref .rf-foot__card{background:var(--noir);border-radius:18px;padding:40px 44px;display:grid;grid-template-columns:3fr 2fr;gap:30px;align-items:center;color:#e6e3d8}#smx-ref .rf-foot__card h2{color:var(--gold-lt)}#smx-ref .rf-foot .smx-term{--tc:#d4b67a}#smx-ref .rf-foot__cta{display:flex;flex-direction:column;gap:10px;align-items:stretch}#smx-ref .rf-foot__cta .rf-btn{justify-content:center}#smx-ref .rf-fine{text-align:center;font-size:12px;color:var(--muted);margin-top:18px}#smx-ref .rf-search{position:fixed;inset:0;z-index:2147482000;background:rgba(23,35,30,.55);backdrop-filter:blur(3px);display:flex;justify-content:center;align-items:flex-start;padding:12vh 16px 16px}#smx-ref .rf-search__in{width:min(620px,100%);background:#fff;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden}#smx-ref .rf-search__bar{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid var(--rule);color:var(--muted)}#smx-ref .rf-search__bar input{flex:1;border:0;outline:none;font:17px 'Open Sans',sans-serif;color:var(--noir);background:none;margin:0;padding:4px 0;height:auto;box-shadow:none}#smx-ref #rf-sr{max-height:60vh;overflow:auto;padding:6px}#smx-ref #rf-sr li{display:flex;gap:12px;align-items:center;padding:9px 12px;border-radius:8px;cursor:pointer}#smx-ref #rf-sr li[aria-selected=\"true\"],#smx-ref #rf-sr li:hover{background:rgba(24,101,110,.08)}#smx-ref #rf-sr li i{flex:0 0 30px;height:30px;border-radius:50%;color:#fff;padding:6px}#smx-ref #rf-sr li i.mb{border-radius:4px;transform:rotate(45deg) scale(.7);box-shadow:0 0 0 3px var(--gold)}#smx-ref #rf-sr li b{display:block;font-size:15px;color:var(--noir)}#smx-ref #rf-sr li small{display:block;font-size:12px;color:var(--muted)}#smx-ref .rf-sr__none{color:var(--muted);cursor:default!important}@media (max-width:980px){#smx-ref .rf-proc{flex-wrap:wrap;row-gap:22px}#smx-ref .rf-proc li{flex:0 0 calc(100%/7)}#smx-ref .rf-proc::before{display:none}#smx-ref .rf-two,#smx-ref .rf-two--top,#smx-ref .rf-act__grid,#smx-ref .rf-foot__card{grid-template-columns:1fr;gap:26px}#smx-ref .rf-des{grid-template-columns:1fr 1fr}#smx-ref .rf-tri__cols{grid-template-columns:1fr}#smx-ref .rf-plate{grid-template-columns:1fr;gap:20px}#smx-ref .rf-plate__sticky{position:static;display:grid;grid-template-columns:auto 1fr;column-gap:18px;align-items:center}#smx-ref .rf-medal{grid-row:span 4;width:84px;height:84px;padding:18px;margin:0}#smx-ref .rf-meter,#smx-ref .rf-plate__ws{grid-column:2}#smx-ref .rf-majors{grid-template-columns:repeat(3,1fr);row-gap:22px}#smx-ref .rf-majors::before{display:none}#smx-ref .rf-gloss__grid{columns:1}}@media (max-width:640px){#smx-ref .rf-wrap{padding:0 18px}#smx-ref .rf-hero{padding-top:54px}#smx-ref .rf-proc li{flex:0 0 25%}#smx-ref .rf-proc__m{width:50px;height:50px;padding:10px}#smx-ref .rf-des{grid-template-columns:1fr}#smx-ref .rf-threads{grid-template-columns:1fr}#smx-ref .rf-beat{grid-template-columns:1fr}#smx-ref .rf-beat__pos{border-right:0;padding:12px 16px 0}#smx-ref .rf-lead{font-size:18px}#smx-ref .rf-majors{grid-template-columns:1fr 1fr}#smx-ref .rf-coda{gap:14px;padding:28px 0}#smx-ref .rf-coda__ico{flex-basis:36px;height:36px}#smx-ref .rf-foot__card{padding:28px 22px}#smx-ref .rf-nav:hover .rf-nav__bar{height:8px}#smx-ref .rf-nav:hover .rf-nav__bar a span{opacity:0}#smx-ref .rf-hero__cta .rf-btn{width:100%;justify-content:center}}@media (prefers-reduced-motion:reduce){#smx-ref .rf-proc li,#smx-ref .rf-medal,#smx-ref .rf-ladder li{opacity:1!important;transform:none!important;transition:none!important}}@media print{#smx-ref .rf-nav,#smx-ref .rf-search,#smx-ref .rf-foot__cta,#smx-ref .rf-hero__cta,#smx-ref .rf-plate__ws{display:none!important}#smx-ref .rf-hero,#smx-ref .rf-act__head{-webkit-print-color-adjust:exact;print-color-adjust:exact}#smx-ref .rf-plate{break-inside:auto;padding-top:30px}#smx-ref .rf-beat,#smx-ref .rf-turn,#smx-ref .rf-th{break-inside:avoid}#smx-ref .rf-medal,#smx-ref .rf-proc li,#smx-ref .rf-ladder li{opacity:1!important;transform:none!important}#smx-ref .rf-plate__sticky{position:static}}#smx-ref input[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;display:none}@media (max-width:640px){#smx-ref .rf-proc{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;gap:6px;padding:0 18px 26px;margin-top:40px;scrollbar-width:none}#smx-ref .rf-proc::-webkit-scrollbar{display:none}#smx-ref .rf-proc li{flex:0 0 76px;scroll-snap-align:start}}",tries=0;
function boot(){if(!document.getElementById("smx-ref"))return;if(!window.SMX){if(++tries<200)setTimeout(boot,50);return}if(!document.getElementById("smx-css-ref")){var st=document.createElement("style");st.id="smx-css-ref";st.textContent=CSS;document.head.appendChild(st)}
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
var root = document.getElementById('smx-ref');
if (!root || root.__smx) return; root.__smx = 1;
var esc = SM.esc, md = SM.md;
function beatRow(b) {
var p = SM.postureById(b.posture);
return '<li class="rf-beat' + (b.type === 'MB' ? ' rf-beat--mb' : '') + '" id="b-' + b.id + '" style="--pc:' + p.color + '"><div class="rf-beat__pos">' + esc(b.pos) + '</div><div class="rf-beat__main">' +
'<div class="rf-beat__head"><h4>' + esc(b.name) + '</h4>' + UI.badge(b.type) + (b.type === 'MB' ? '<span class="rf-beat__gov">' + esc(b.fnLabel) + '</span>' : '') + '</div>' +
'<p data-gloss>' + md(b.fn) + '</p><p class="rf-beat__prompt" data-gloss><span class="rf-q">' + UI.GLYPH.quill + '</span><em>' + md(b.prompt) + '</em></p></div></li>';
}
function threadCell(k, name, text) {
return '<div class="rf-th rf-th--' + k + '"><span class="rf-th__k" data-gloss>' + name + '</span><p data-gloss>' + md(text) + '</p></div>';
}
function plate(p) {
var bs = SM.beats.filter(function (b) { return b.posture === p.id; });
var h = '<article class="rf-plate" id="p-' + p.id + '" style="--pc:' + p.color + '" data-posture="' + p.id + '">';
h += '<aside class="rf-plate__side"><div class="rf-plate__sticky"><span class="rf-medal">' + UI.icon(p.id) + '</span>' +
'<span class="smx-eyebrow">' + esc(p.label) + '</span><h3>' + esc(p.name) + (p.aka ? ' <span class="rf-aka">(' + esc(p.aka) + ')</span>' : '') + '</h3>' +
'<span class="rf-range">' + esc(p.range) + '</span><span class="rf-meter" aria-hidden="true"><i style="left:' + (p.from - 1) + '%;width:' + (p.to - p.from + 1) + '%"></i></span>' +
'<a class="rf-plate__ws" href="' + SM.urls.worksheet + '#p-' + p.id + '">Write these beats →</a></div></aside>';
h += '<div class="rf-plate__main"><p class="rf-lead" data-gloss data-gloss-skip="' + SM.slug(p.name) + '">' + md(p.lead) + '</p>';
h += '<div class="rf-body" data-gloss data-gloss-skip="' + SM.slug(p.name) + '">' + p.body.map(function (t) { return '<p>' + md(t) + '</p>'; }).join('') + '</div>';
h += '<div class="rf-threads">' + threadCell('outer', 'Outer Journey', p.outer) + threadCell('inner', 'Inner Journey', p.inner) + threadCell('shadow', 'Shadow Arc', p.shadow) + threadCell('agency', 'Agency', p.agency) + '</div>';
(p.extra || []).forEach(function (x) { h += '<div class="rf-extra"><span class="smx-eyebrow">' + esc(x.label) + '</span><p data-gloss>' + md(x.text) + '</p></div>'; });
p.turns.forEach(function (t) {
var mb = /MB\)/.test(t.beat);
h += '<div class="rf-turn' + (mb ? ' rf-turn--mb' : '') + '"><span class="rf-turn__l">' + esc(t.label) + '</span><b>' + esc(t.beat) + '</b><p data-gloss>' + md(t.text) + '</p></div>';
});
if (bs.length) h += '<div class="rf-beats"><span class="smx-eyebrow">Key beats in this ' + (p.num ? 'sector' : 'posture') + '</span><ol>' + bs.map(beatRow).join('') + '</ol></div>';
h += '<div class="rf-qs"><div class="rf-qs__col"><span class="rf-qs__k">⇥ Author-facing question' + (p.authorQs.length > 1 ? 's' : '') + '</span>' +
p.authorQs.map(function (q) { return '<p data-gloss>' + md(q) + '</p>'; }).join('') + '</div>';
p.beatQs.forEach(function (q) {
h += '<div class="rf-qs__col"><span class="rf-qs__k">⇥ Beat-specific question — ' + esc(q.beat) + '</span>' + q.qs.map(function (x) { return '<p data-gloss>' + md(x) + '</p>'; }).join('') +
(q.aka ? '<p class="rf-qs__aka" data-gloss><span>AKA</span> ' + md(q.aka) + '</p>' : '') + '</div>';
});
h += '</div>';
if (p.note) h += '<aside class="rf-note"><span class="smx-eyebrow">Nota bene</span><p data-gloss><em>' + md(p.note) + '</em></p></aside>';
h += '</div></article>';
return h;
}
function render() {
var h = '';
h += '<header class="rf-hero"><div class="rf-wrap"><p class="smx-eyebrow rf-hero__eb">Storymetrics<sup>™</sup> · Master Reference</p>' +
'<h1>The Universal Key Beats<br><span>&amp; the Story Clock<sup>™</sup> Archetypes</span></h1>' +
'<p class="rf-hero__lede" data-gloss>The <strong>Story Clock</strong> maps the progressive evolution of a protagonist through four Acts and thirteen archetypal postures, beginning with the Sleeper in the Status Quo and culminating with the Storyteller in Sector XII.</p>' +
'<div class="rf-hero__cta"><a class="rf-btn rf-btn--gold" href="' + SM.urls.worksheet + '">Open your beat sheet worksheet</a><button type="button" class="rf-btn rf-btn--ghost" data-act="search">Find a term or beat <kbd>/</kbd></button></div></div>' +
'<ol class="rf-proc" aria-label="The thirteen archetypal postures">' + SM.postures.map(function (p, i) {
return '<li style="--pc:' + p.color + ';--i:' + i + '"><a href="#p-' + p.id + '"><span class="rf-proc__m">' + UI.icon(p.id) + '</span><span class="rf-proc__n">' + (p.num ? p.num + '. ' : '') + esc(p.short) + '</span></a></li>';
}).join('') + '</ol></header>';
h += '<nav class="rf-nav" aria-label="Reference navigation"><div class="rf-nav__in"><div class="rf-nav__acts">' +
'<a href="#rf-start">Start</a><a href="#rf-trifecta">Trifecta</a>' + SM.acts.map(function (a) { return '<a href="#act-' + a.n + '" data-act-link="' + a.n + '">Act ' + a.roman + '</a>'; }).join('') +
'<a href="#rf-structure">Structure</a><a href="#rf-glossary">Glossary</a></div>' +
'<div class="rf-nav__bar">' + SM.postures.map(function (p) { return '<a href="#p-' + p.id + '" data-posture="' + p.id + '" style="flex:' + (p.to - p.from + 1) + ';--pc:' + p.color + '" title="' + esc(p.name + ' · ' + p.range) + '"><span>' + esc(p.short) + '</span></a>'; }).join('') + '</div>' +
'<button type="button" class="rf-nav__search" data-act="search" aria-label="Search the reference"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg></button></div></nav>';
h += '<section class="rf-wrap rf-sec" id="rf-start"><div class="rf-two"><div><span class="smx-eyebrow">Start here</span><h2>How to use this reference</h2>' +
'<p class="rf-sub" data-gloss>A practical Four-Act story structure for fiction writers. Map the key turning points of your story from the Opening to the Aftermath, then use the prompts to outline, free-write toward a milestone, or diagnose a draft.</p></div>' +
'<ul class="rf-how" data-gloss>' + SM.howTo.map(function (t, i) { return '<li><span class="rf-how__n">' + (i + 1) + '</span><p>' + md(t) + '</p></li>'; }).join('') + '</ul></div>' +
'<h3 class="rf-h3">Key Beat Designations</h3><div class="rf-des">' + SM.designations.map(function (d) {
return '<div class="rf-des__c rf-des__c--' + d.code + '">' + UI.badge(d.code) + '<p data-gloss data-gloss-skip="' + SM.slug(d.code === 'PV' ? 'Pivot Beat' : d.name) + '">' + md(d.def) + '</p></div>';
}).join('') + '</div>' +
'<div class="rf-spinecard"><div class="rf-spinecard__h"><span class="smx-eyebrow">All twenty key beats at a glance</span><span class="rf-spinecard__n">Hover a marker for its name · click to jump</span></div>' + UI.spine() + '</div></section>';
var T = SM.trifecta;
h += '<section class="rf-sec rf-tri" id="rf-trifecta"><div class="rf-wrap"><span class="smx-eyebrow">The three threads</span><h2>The Braided Trifecta</h2><p class="rf-sub" data-gloss data-gloss-skip="braided-trifecta">' + md(T.intro).replace(':', '.') + '</p></div>' +
'<div class="rf-tri__braid" id="rf-braid">' + UI.braid(1200, 90) + '</div><div class="rf-wrap"><div class="rf-tri__cols">' + T.threads.map(function (t) {
return '<div class="rf-tri__c" style="--tc:' + t.color + '"><h3>' + esc(t.name) + '</h3><p class="rf-tri__def" data-gloss data-gloss-skip="' + SM.slug(t.name) + '">' + md(t.def) + '</p><dl>' + t.parts.map(function (x) {
return '<div id="g-' + SM.slug(x[0]) + '-t"><dt>' + esc(x[0]) + '</dt><dd data-gloss data-gloss-skip="' + SM.slug(x[0]) + '">' + md(x[1]) + '</dd></div>';
}).join('') + '</dl><p class="rf-tri__close" data-gloss><em>' + md(t.close) + '</em></p></div>';
}).join('') + '</div><div class="rf-agency"><span class="rf-agency__ico">' + UI.icon('wayfinder') + '</span><div><p data-gloss data-gloss-skip="agency-arc">' + md(T.agency) + '</p>' + T.after.map(function (x) { return '<p data-gloss>' + md(x) + '</p>'; }).join('') + '</div></div></div></section>';
SM.acts.forEach(function (a) {
var kb = SM.beats.filter(function (b) { return SM.postureById(b.posture).act === a.n; });
h += '<section class="rf-act" id="act-' + a.n + '"><div class="rf-act__head"><div class="rf-wrap"><div class="rf-act__grid"><div><span class="rf-act__num">Act ' + a.roman + '</span><h2>' + a.name.toUpperCase().charAt(0) + a.name.slice(1) + ' <span>' + esc(a.rangeRef) + '</span></h2>' +
'<p class="rf-act__mv"><span>Macro-movement</span> <em>' + md(a.movement) + '</em></p>' + a.overview.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div>' +
'<div class="rf-act__kb"><span class="smx-eyebrow">Key Beats</span><ul>' + kb.map(function (b) {
return '<li class="' + (b.type === 'MB' ? 'is-mb' : '') + '"><a href="#b-' + b.id + '"><span>' + esc(b.pos) + '</span>' + esc(b.name) + (b.type && b.type !== 'PV' ? ' <i>' + b.type + '</i>' : b.type === 'PV' ? ' <i>Pivot</i>' : '') + '</a></li>';
}).join('') + '</ul><span class="rf-act__trail">' + SM.postures.filter(function (p) { return p.act === a.n; }).map(function (p) { return '<a href="#p-' + p.id + '" style="--pc:' + p.color + '">' + esc(p.short) + '</a>'; }).join('<b>→</b>') + '</span></div></div></div></div>' +
'<div class="rf-wrap">' + SM.postures.filter(function (p) { return p.act === a.n; }).map(plate).join('') + '</div></section>';
});
var C = SM.considerations;
h += '<section class="rf-sec rf-struct" id="rf-structure"><div class="rf-wrap"><span class="smx-eyebrow">Structural &amp; Transformational Considerations</span><h2>How the pieces relate</h2>' +
'<div class="rf-two rf-two--top"><div><h3 class="rf-h3">Archetypal Progression and Dramatic Cadence</h3>' + C.progression.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div>' +
'<div><h3 class="rf-h3">Archetypal Flexibility</h3>' + C.flexibility.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div></div>' +
'<h3 class="rf-h3" id="rf-majors">The Relationship Between the Major Beats</h3><p data-gloss>' + md(C.majorIntro) + '</p><ol class="rf-majors">' +
SM.beats.filter(function (b) { return b.type === 'MB'; }).map(function (b) { return '<li><a href="#b-' + b.id + '"><span class="rf-majors__p">' + esc(b.pos) + '</span><b>' + esc(b.name) + '</b><span class="rf-majors__f">' + esc(b.fnLabel) + '</span></a></li>'; }).join('') + '</ol>' +
C.majorAfter.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') +
'<h3 class="rf-h3">Armored Identity and Essence</h3><div class="rf-two rf-two--top"><div>' + C.armor.map(function (t) { return '<p data-gloss>' + md(t) + '</p>'; }).join('') + '</div><ol class="rf-ladder">' +
C.armorSteps.map(function (s) { var b = SM.beatById(s[0]), p = SM.postureById(b.posture); return '<li style="--pc:' + p.color + '"><span class="rf-ladder__ico">' + UI.icon(p.id) + '</span><div><span class="rf-ladder__p">' + esc(b.pos) + ' · ' + esc(p.short) + '</span><p data-gloss>' + md(s[1]) + '</p></div></li>'; }).join('') + '</ol></div>' +
'<figure class="rf-coda"><span class="rf-coda__ico" style="color:' + SM.postureById('sleeper').color + '">' + UI.icon('sleeper') + '</span><blockquote><p><em>' + esc(C.coda[0]) + '</em></p><p><em>' + esc(C.coda[1]) + '</em></p></blockquote><span class="rf-coda__ico" style="color:' + SM.postureById('storyteller').color + '">' + UI.icon('storyteller') + '</span></figure></div></section>';
var groups = [['Framework', 'The framework'], ['Outer Journey', 'Outer Journey'], ['Inner Journey', 'Inner Journey'], ['Shadow Arc', 'Shadow Arc'], ['Beat designation', 'Beat designations'], ['Diagnostic', 'Diagnostics'], ['Beat', 'Key beats'], ['Posture', 'Archetypal postures']];
h += '<section class="rf-sec rf-gloss" id="rf-glossary"><div class="rf-wrap"><div class="rf-gloss__head"><div><span class="smx-eyebrow">Glossary</span><h2>Every term, defined</h2></div><label class="rf-gloss__f"><span class="smx-eyebrow">Filter</span><input type="search" id="rf-gfilter" placeholder="Type a term…" autocomplete="off"></label></div><div class="rf-gloss__grid">';
groups.forEach(function (g) {
var items = SM.glossary.filter(function (x) { return g[0] === 'Beat' ? /^Beat ·/.test(x.k) : g[0] === 'Posture' ? !!x.posture : x.k === g[0]; });
h += '<div class="rf-gloss__g" data-group><h3>' + g[1] + '</h3><dl>' + items.map(function (x) {
var pc = x.posture ? SM.postureById(x.posture) : null;
return '<div class="rf-gloss__i" id="g-' + x.key + '" data-text="' + esc((x.t + ' ' + x.d).toLowerCase()) + '"' + (pc ? ' style="--pc:' + pc.color + '"' : '') + '><dt>' + (pc ? '<a href="#p-' + pc.id + '">' + esc(x.t) + '</a>' : esc(x.t)) + (/^Beat ·/.test(x.k) ? ' <small>' + esc(x.k.replace('Beat · ', '')) + '</small>' : '') + '</dt><dd>' + esc(x.d) + '</dd></div>';
}).join('') + '</dl></div>';
});
h += '</div><p class="rf-gloss__none" hidden>No terms match that filter.</p></div></section>';
h += '<footer class="rf-foot"><div class="rf-wrap"><div class="rf-foot__card"><div><h2>Put it to work</h2><p data-gloss>Storymetrics goes further than any beat sheet, helping writers explore the relationships between beats, diagnose narrative movement, and develop the architecture beneath the plot.</p></div>' +
'<div class="rf-foot__cta"><a class="rf-btn rf-btn--gold" href="' + SM.urls.worksheet + '">Open the worksheet</a><a class="rf-btn rf-btn--ghost" href="/story-strategy-session">Book a story strategy session</a><button type="button" class="rf-btn rf-btn--ghost" data-act="print">Print this reference</button></div></div>' +
'<p class="rf-fine">Storymetrics™ and Story Clock™ created by Luca Ceccarelli · © StoryCraft Academy, Inc.</p></div></footer>';
h += '<div class="rf-search" id="rf-search" hidden role="dialog" aria-modal="true" aria-label="Search the reference"><div class="rf-search__in"><div class="rf-search__bar"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg><input id="rf-sq" type="search" placeholder="Search postures, beats and terms…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="rf-sr"><kbd>Esc</kbd></div><ul id="rf-sr" role="listbox"></ul></div></div>';
root.innerHTML = h;
UI.linkify(root);
UI.initTips(root, { refHref: '' });
}
var index = [];
function buildIndex() {
SM.postures.forEach(function (p) { index.push({ t: p.name, s: p.label + ' · ' + p.range, h: '#p-' + p.id, c: p.color, i: p.id, ic: p.id, x: (p.name + ' ' + p.short + ' ' + (p.aka || '') + ' ' + p.lead).toLowerCase() }); });
SM.beats.forEach(function (b) { var p = SM.postureById(b.posture); index.push({ t: b.name, s: b.pos + (b.type ? ' · ' + SM.typeNames[b.type] : '') + ' · ' + p.short, h: '#b-' + b.id, c: p.color, ic: p.id, x: (b.name + ' ' + b.fn + ' ' + b.prompt).toLowerCase(), mb: b.type === 'MB' }); });
SM.acts.forEach(function (a) { index.push({ t: 'Act ' + a.roman + ' — ' + a.name, s: a.rangeRef, h: '#act-' + a.n, c: '#17231e', x: ('act ' + a.roman + ' ' + a.name + ' ' + a.movement).toLowerCase() }); });
SM.glossary.forEach(function (g) { if (g.posture || /^Beat ·/.test(g.k)) return; index.push({ t: g.t, s: g.k, h: '#g-' + g.key, c: '#b89256', x: (g.t + ' ' + (g.a || []).join(' ') + ' ' + g.d).toLowerCase() }); });
}
var sel = 0, results = [];
function runSearch(q) {
q = q.trim().toLowerCase();
results = !q ? index.filter(function (r) { return r.i; }) : index.map(function (r) {
var tl = r.t.toLowerCase(), sc = tl.indexOf(q) === 0 ? 3 : tl.indexOf(q) > -1 ? 2 : q.split(/\s+/).every(function (w) { return r.x.indexOf(w) > -1; }) ? 1 : 0;
return { r: r, sc: sc };
}).filter(function (o) { return o.sc; }).sort(function (a, b) { return b.sc - a.sc; }).map(function (o) { return o.r; }).slice(0, 12);
sel = 0; paint();
}
function paint() {
var ul = root.querySelector('#rf-sr');
ul.innerHTML = results.length ? results.map(function (r, i) {
return '<li role="option" id="rf-o' + i + '" aria-selected="' + (i === sel) + '" data-h="' + r.h + '"><i style="background:' + r.c + '"' + (r.mb ? ' class="mb"' : '') + '>' + (r.ic && !r.mb ? UI.icon(r.ic) : '') + '</i><span><b>' + esc(r.t) + '</b><small>' + esc(r.s) + '</small></span></li>';
}).join('') : '<li class="rf-sr__none">Nothing found. Try “armor”, “midpoint” or “villain”.</li>';
root.querySelector('#rf-sq').setAttribute('aria-activedescendant', results.length ? 'rf-o' + sel : '');
}
function openSearch() { var s = root.querySelector('#rf-search'); s.hidden = false; var i = root.querySelector('#rf-sq'); i.value = ''; runSearch(''); setTimeout(function () { i.focus(); }, 20); }
function closeSearch() { root.querySelector('#rf-search').hidden = true; }
function go(h) {
closeSearch(); var el = root.querySelector(h); if (!el) return;
var y = el.getBoundingClientRect().top + window.pageYOffset - 90;
window.scrollTo({ top: y, behavior: 'smooth' });
el.classList.add('is-flash'); setTimeout(function () { el.classList.remove('is-flash'); }, 1800);
if (history.replaceState) history.replaceState(null, '', h);
}
function bind() {
root.addEventListener('click', function (e) {
var a = e.target.closest('[data-act]');
if (a) { var act = a.getAttribute('data-act'); if (act === 'search') openSearch(); if (act === 'print') window.print(); return; }
var o = e.target.closest('#rf-sr li[data-h]'); if (o) { go(o.getAttribute('data-h')); return; }
if (e.target.id === 'rf-search') { closeSearch(); return; }
var l = e.target.closest('a[href^="#"]');
if (l && l.getAttribute('href').length > 1 && root.querySelector(l.getAttribute('href'))) { e.preventDefault(); go(l.getAttribute('href')); }
});
root.querySelector('#rf-sq').addEventListener('input', function (e) { runSearch(e.target.value); });
root.querySelector('#rf-sq').addEventListener('keydown', function (e) {
if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(results.length - 1, sel + 1); paint(); }
if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
if (e.key === 'Enter' && results[sel]) { e.preventDefault(); go(results[sel].h); }
});
document.addEventListener('keydown', function (e) {
var s = root.querySelector('#rf-search');
if (e.key === 'Escape' && !s.hidden) { closeSearch(); return; }
var tag = (document.activeElement && document.activeElement.tagName) || '';
if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && !/INPUT|TEXTAREA|SELECT/.test(tag) && !document.activeElement.isContentEditable) { e.preventDefault(); openSearch(); }
});
root.querySelector('#rf-gfilter').addEventListener('input', function (e) {
var q = e.target.value.trim().toLowerCase(), any = false;
[].forEach.call(root.querySelectorAll('.rf-gloss__i'), function (i) { var m = !q || i.getAttribute('data-text').indexOf(q) > -1; i.hidden = !m; if (m) any = true; });
[].forEach.call(root.querySelectorAll('[data-group]'), function (g) { g.hidden = !g.querySelector('.rf-gloss__i:not([hidden])'); });
root.querySelector('.rf-gloss__none').hidden = any;
});
var plates = [].slice.call(root.querySelectorAll('.rf-plate')), navBands = root.querySelectorAll('.rf-nav__bar a,.smx-spine__band'), actLinks = root.querySelectorAll('[data-act-link]'), nav = root.querySelector('.rf-nav');
function spy() {
var y = window.innerHeight * .3, cur = null;
plates.forEach(function (p) { var r = p.getBoundingClientRect(); if (r.top < y && r.bottom > y) cur = p.getAttribute('data-posture'); });
[].forEach.call(navBands, function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === cur); });
var act = cur ? SM.postureById(cur).act : 0;
[].forEach.call(actLinks, function (l) { l.classList.toggle('is-active', +l.getAttribute('data-act-link') === act); });
nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= 1);
}
window.addEventListener('scroll', function () { if (!spy.t) spy.t = requestAnimationFrame(function () { spy.t = 0; spy(); }); }, { passive: true }); spy();
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }); }, { threshold: .15 });
[].forEach.call(root.querySelectorAll('.rf-plate,#rf-braid,.rf-hero,.rf-ladder'), function (el) { io.observe(el); });
} else [].forEach.call(root.querySelectorAll('.rf-plate,#rf-braid,.rf-hero,.rf-ladder'), function (el) { el.classList.add('is-in'); });
if (location.hash && root.querySelector(location.hash)) setTimeout(function () { go(location.hash); }, 300);
}
render(); buildIndex(); bind();
})(SMX, SMXUI);
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot()}();
