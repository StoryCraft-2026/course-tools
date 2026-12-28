
 ! function() {
  var e = document.getElementById("spd-root");
  if (e) {
   var t, a = [], // agent cards, filled from the backend (LVL)
    s = [{
     id: "workshop",
     name: "Self-paced pitching course",
     price: 147,
     member: 132,
     desc: "Video lessons and worksheets: build a logline, choose comps, and shape a verbal pitch."
    }, {
     id: "practice",
     name: "Practice session with a story coach",
     price: 97,
     member: 87,
     desc: "A 30-minute practice pitch with a StoryCraft story coach, booked on the coach's calendar at a time that works for you before Pitch Day."
    }, {
     id: "bundle",
     name: "Pitch Package",
     price: 229,
     member: 206,
     desc: "The self-paced course plus a 30-minute practice session.",
     feature: !0
    }, {
     id: "feedbackinfo",
     name: "Live Pre-Read session",
     price: 25,
     member: 25,
     desc: "Hate having to perform on the spot? Send your query letter and first 5 pages ahead of time, and use your ten minutes for feedback and a request decision from the agent. Add it to any pitch in your cart. Files are due 7 days before Pitch Day, and sending them on time is up to you: no late files and no refund for a missed deadline.",
     info: !0
    }, {
     id: "wquery",
     name: "Written Query Letter feedback",
     price: 89,
     member: 89,
     group: "written",
     desc: "After Pitch Day, a participating agent reads your query letter and sends back written notes that make it stronger before you query."
    }, {
     id: "wpages",
     name: "Written First Pages feedback",
     price: 99,
     member: 99,
     group: "written",
     desc: "After Pitch Day, a participating agent reads your first 5 pages and sends back written notes. It isn't a full edit. It's feedback that makes your submission stronger."
    }],
    n = 25,
    SL = 24,
    PP = 49,
    PM = 39,
    GR = "Zoom (we email you the link 2 days before)",
    EV = [{
     id: "2027-05",
     days: ["2027-05-14", "2027-05-15"],
     slam: "2027-05-15T16:00:00Z",
     left: 7
    }, {
     id: "2027-06",
     days: ["2027-06-11", "2027-06-12"],
     slam: "2027-06-12T16:00:00Z",
     left: 10
    }, {
     id: "2027-10",
     days: ["2027-10-15", "2027-10-16"],
     slam: "2027-10-16T16:00:00Z",
     left: 10
    }, {
     id: "2027-11",
     days: ["2027-11-12", "2027-11-13"],
     slam: "2027-11-13T17:00:00Z",
     left: 10
    }].filter(function(e, k, all) { // a Pitch Day drops off once its Saturday is over; the last one stays
     return k === all.length - 1 || Date.parse(e.days[1] + "T23:59:59-08:00") > Date.now()
    }),
    i = [{
     id: "p1",
     date: "2027-05-15",
     label: "Session 1",
     startUTC: "2027-05-15T15:30:00Z"
    }, {
     id: "p2",
     date: "2027-05-15",
     label: "Session 2",
     startUTC: "2027-05-15T20:00:00Z"
    }, {
     id: "p3",
     date: "2027-06-12",
     label: "Session 1",
     startUTC: "2027-06-12T15:30:00Z"
    }, {
     id: "p4",
     date: "2027-06-12",
     label: "Session 2",
     startUTC: "2027-06-12T20:00:00Z"
    }, {
     id: "p7",
     date: "2027-10-16",
     label: "Session 1",
     startUTC: "2027-10-16T15:30:00Z"
    }, {
     id: "p8",
     date: "2027-10-16",
     label: "Session 2",
     startUTC: "2027-10-16T20:00:00Z"
    }, {
     id: "p5",
     date: "2027-11-13",
     label: "Session 1",
     startUTC: "2027-11-13T16:30:00Z"
    }, {
     id: "p6",
     date: "2027-11-13",
     label: "Session 2",
     startUTC: "2027-11-13T21:00:00Z"
    }],
    o = EV.map(function(e) {
     return e.id
    }),
    r = "https://www.storycraftacademy.org/offers/uKLHDvcK/checkout",
    d = "/login",
    l = {
     pitches: [],
     addons: {},
     slam: [],
     pif: !1,
     beg: !1,
     date: EV[0].id,
     member: !1,
     age: "",
     genre: ""
    },
    c = null,
    p = null,
    u = Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone",
    h = function(e) {
     return document.getElementById(e)
    },
    // The same lists agents tick on their sign-up form and in the Agent Portal.
    m = {
     age: ["Picture Book", "Middle Grade", "Young Adult", "New Adult", "Adult"],
     Fiction: ["Fantasy", "Romantasy", "Science Fiction", "Speculative", "Horror", "Thriller", "Suspense", "Mystery", "Crime", "Romance", "Rom-Com", "Historical", "Literary", "Upmarket / Book Club", "Women's Fiction", "Contemporary", "Magical Realism", "Dark Academia", "Retellings", "Graphic Novel", "LGBTQ+"],
     Nonfiction: ["Memoir", "Narrative Nonfiction", "True Crime", "History", "Self-Help", "Business", "Health & Wellness", "Pop Culture", "Science"]
    },
    f = [{
     who: "Agent A",
     hook: 4,
     stakes: ["Clear", "ok"],
     comps: ["On target", "ok"],
     cat: ["Fine", "ok"],
     fit: ["Fits my list", "ok"],
     work: "The archivist who erases memories for pay is a hook I could repeat to an editor tomorrow.",
     fix: "Name what she loses if she's caught in the first two lines of the pitch, not the last.",
     next: ["Send the full", "req"],
     how: 'Email the full manuscript as a Word file with "Pitch Day: The Salt Archivist" in the subject line.'
    }, {
     who: "Agent B",
     hook: 3,
     stakes: ["Clear", "ok"],
     comps: ["Dated", "warn"],
     cat: ["Long for category", "warn"],
     fit: ["Fits my list", "ok"],
     work: "Strong voice in the verbal pitch, and the coastal setting feels lived in.",
     fix: "Swap your 2011 comp for something from the last five years, and bring the word count under 90,000.",
     next: ["Send a partial", "req"],
     how: "Send the query and first 50 pages through QueryManager, noting Pitch Day in the first line."
    }, {
     who: "Agent C",
     hook: 3,
     stakes: ["Partly clear", "warn"],
     comps: ["Dated", "warn"],
     cat: ["Fine", "ok"],
     fit: ["Strong, not for my list", "no"],
     work: "The magic system has real costs, which makes the stakes feel earned.",
     fix: "Tell us who the antagonist is. The pitch says what she wants but not who is in her way.",
     next: ["No request this time", "no"],
     how: ""
    }],
    g = null,
    LV = {
     on: !1,
     api: "https://npvnnwusawhymxxznvrw.supabase.co/functions/v1/pitch-day",
     offers: {},
     events: {},
     mine: {},
     busy: !1,
     test: (function() {
      var m = /[?&]test=([\w-]{8,64})/.exec(location.search), v = null;
      try {
       m ? (sessionStorage.setItem("spd-test", m[1]), sessionStorage.setItem("mpd-test", m[1])) : v = sessionStorage.getItem("spd-test")
      } catch (x) {}
      return m ? m[1] : v || ""
     })(),
     restored: !1
    };
   e.addEventListener("click", function(e) {
     var t, s, n = e.target.closest("[data-spd-slot],[data-spd-agent],[data-spd-wait],[data-spd-addon],[data-spd-rmp],[data-spd-rma],[data-spd-open],[data-spd-close],[data-spd-close-drawer],[data-spd-tab],[data-spd-panel],[data-spd-pre],[data-spd-date],[data-spd-notify],[data-spd-slam],[data-spd-rms],[data-spd-rmb],[data-spd-pb]");
     if (n)
      if (n.hasAttribute("data-spd-date")) l.date = n.getAttribute("data-spd-date"), j(), n.hasAttribute("data-spd-jump") && h("spd-agents").scrollIntoView({
       behavior: "smooth",
       block: "start"
      });
      else if (n.hasAttribute("data-spd-notify")) ! function(e) {
      h("spd-m-wait-title").textContent = "Get notified", h("spd-m-wait-body").innerHTML = "<p>Agents for " + T(ER(e)) + ' are confirming now. Leave your email and we\'ll tell you as soon as their times open.</p><label for="spd-wait-email" style="font-weight:700;font-size:14px">Email</label><input id="spd-wait-email" class="spd-field" type="email" placeholder="you@example.com" autocomplete="email"><button class="spd-btn spd-btn-gold" type="button" id="spd-wait-go">Tell me when it opens</button>', B("spd-m-wait"), h("spd-wait-go").onclick = function() {
       PBW(e, "", "when agents for " + ER(e) + " are announced")
      }
     }(n.getAttribute("data-spd-notify"));
     else if (n.hasAttribute("data-spd-slot")) {
      var i = n.getAttribute("data-spd-slot").split("|");
      ! function(e, t) {
       var s = N(e),
        n = v(s)[t],
        mine = l.pitches.filter(function(a) {
         return a.agent === e
        }),
        i = l.pitches.findIndex(function(a) {
         return a.agent === e && a.idx === t
        });
       if (i > -1) {
        l.pitches.splice(i, 1);
        if (mine.some(function(a) {
          return a.idx > t
         }) && mine.some(function(a) {
          return a.idx < t
         })) l.pitches = l.pitches.filter(function(a) {
         return !(a.agent === e && a.idx > t)
        }), A("Removed " + R(n) + " and the times after it. Back-to-back times with " + s.name + " stay together.");
        else A("Removed " + R(n) + " with " + s.name);
        return j()
       }
       var o = l.pitches.filter(function(t) {
        return t.agent !== e && Math.abs(t.time - n.getTime()) < 9e5
       })[0];
       if (o) return void A("You have " + N(o.agent).name + " at " + w(new Date(o.time)) + ". Pick a different time.");
       var od = OD(s);
       if (od) return void A("You already have " + s.name + " on " + R(new Date(od.time)) + " that weekend. Book back-to-back times on that day, or pick " + s.name.split(" ")[0] + " again on a different weekend.");
       if (mine.length) {
        var sl = v(s),
         ix = mine.map(function(a) {
          return a.idx
         }),
         mn = Math.min.apply(null, ix),
         mx = Math.max.apply(null, ix);
        if (!(t === mx + 1 && sl[t] - sl[mx] == 9e5 || t === mn - 1 && sl[mn] - sl[t] == 9e5)) return void A("More time with " + s.name.split(" ")[0] + " has to be back-to-back. Pick the time right before or after the one you have, or book a different weekend.");
        A("Added " + R(n) + ": " + (mine.length + 1) + " back-to-back times with " + s.name)
       } else A("Added " + R(n) + " with " + s.name);
       l.pitches.push({
        agent: e,
        idx: t,
        time: n.getTime(),
        fb: !1,
        beg: !1,
        use: ""
       }), l.pitches.sort(function(e, t) {
        return e.time - t.time
       }), j(!0)
      }(i[0], +i[1])
     } else if (n.hasAttribute("data-spd-agent")) ! function(e) {
      var t = a.filter(function(t) {
       return t.id === e
      })[0];
      h("spd-m-agent-title").textContent = t.name, h("spd-m-agent-agency").textContent = t.agency;
      var s = "";
      t.sections.forEach(function(e) {
       s += "<h4>" + T(e[0]) + "</h4><ul>" + e[1].map(function(e) {
        return "<li>" + T(e) + "</li>"
       }).join("") + "</ul>"
      });
      t.links && t.links.length && (s += "<h4>Find " + T(t.name.split(/\s+/)[0]) + ' online</h4><p style="display:flex;flex-wrap:wrap;gap:6px 16px;margin:6px 0 14px">' + t.links.map(function(e) {
       return '<a href="' + T(e.u) + '" target="_blank" rel="noopener" style="text-decoration:underline">' + T(e.l) + "</a>"
      }).join("") + "</p>");
      var n = I(t);
      s += '<div class="spd-note">' + (n ? n + " of " + t.cap + " times open" + (!1 !== t.preread ? " · Live Pre-Read sessions available" : "") + (t.beginner ? " · Open to true beginners" : "") : "Sold out · waitlist open") + "</div>", s += t.src ? '<p class="spd-src">Summarized from: ' + T(t.src) + ". Check the agent's current submission page before querying.</p>" : "", s += '<div style="margin-top:16px"><a class="spd-btn spd-btn-gold" href="#spd-ag-' + t.id + '" data-spd-close>' + (n ? "Choose a time" : "Join the waitlist") + "</a></div>", h("spd-m-agent-body").innerHTML = s, B("spd-m-agent")
     }(n.getAttribute("data-spd-agent"));
     else if (n.hasAttribute("data-spd-wait")) h("spd-m-wait-title").textContent = "Join the waitlist", t = n.getAttribute("data-spd-wait"), s = a.filter(function(e) {
      return e.id === t
     })[0], h("spd-m-wait-body").innerHTML = "<p>" + T(s.name) + '\'s pitch times are full. Leave your email and you\'ll be first to hear if a time opens up.</p><label for="spd-wait-email" style="font-weight:700;font-size:14px">Email</label><input id="spd-wait-email" class="spd-field" type="email" placeholder="you@example.com" autocomplete="email"><button class="spd-btn spd-btn-gold" type="button" id="spd-wait-go">Join the waitlist</button>', B("spd-m-wait"), h("spd-wait-go").onclick = function() {
      PBW(EVO(s.date), s.slug, "if a time with " + s.name + " opens")
     };
     else if (n.hasAttribute("data-spd-addon")) ! function(e) {
      l.addons[e] ? (delete l.addons[e], A("Removed from cart"), j()) : ("bundle" === e && (delete l.addons.workshop, delete l.addons.practice), "workshop" === e && l.addons.practice || "practice" === e && l.addons.workshop ? (delete l.addons.workshop, delete l.addons.practice, l.addons.bundle = !0, A("Switched to the Pitch Package: you save " + y(SV())), j(!0)) : "workshop" !== e && "practice" !== e || !l.addons.bundle ? (l.addons[e] = !0, A("Added to cart"), j(!0)) : A("Already in your Pitch Package"))
     }(n.getAttribute("data-spd-addon"));
     else if (n.hasAttribute("data-spd-pre")) {
      var o = +n.getAttribute("data-spd-pre");
      if (!1 === N(l.pitches[o].agent).preread && !l.pitches[o].fb) return void A(N(l.pitches[o].agent).name + " isn't taking Live Pre-Reads this time");
      l.pitches[o].fb = !l.pitches[o].fb, A(l.pitches[o].fb ? "Made it a Live Pre-Read session" : "Back to a live pitch"), j(!0)
     } else if (n.hasAttribute("data-spd-panel")) ! function(e) {
      if (l.addons.panel === e) return delete l.addons.panel, A("Green Light Panel removed"), j();
      var t = S(e);
      C(t) ? A("That session overlaps a pitch you chose.") : (l.addons.panel = e, A("Green Light Panel: " + E(t)), j(!0))
     }(n.getAttribute("data-spd-panel"));
     else if (n.hasAttribute("data-spd-slam")) {
      var sv = n.getAttribute("data-spd-slam"),
       si = l.slam.indexOf(sv);
      si > -1 ? (l.slam.splice(si, 1), A("Slam page removed"), j()) : (l.slam.push(sv), A("First Pages Slam page added for " + ER(sv)), j(!0))
     } else if (n.hasAttribute("data-spd-rms")) l.slam.splice(l.slam.indexOf(n.getAttribute("data-spd-rms")), 1), j();
     else if (n.hasAttribute("data-spd-rmb")) {
      var rb = n.getAttribute("data-spd-rmb").split("|");
      l.pitches = l.pitches.filter(function(p) {
       return !(p.agent === rb[0] && p.idx >= +rb[1] && p.idx <= +rb[2])
      }), j()
     } else if (n.hasAttribute("data-spd-pb")) PB();
     else if (n.hasAttribute("data-spd-rmp")) l.pitches.splice(+n.getAttribute("data-spd-rmp"), 1), j();
     else if (n.hasAttribute("data-spd-rma")) delete l.addons[n.getAttribute("data-spd-rma")], j();
     else if (n.hasAttribute("data-spd-open")) {
      var r = n.getAttribute("data-spd-open");
      "spd-m-report" === r && Z("writer"), B(r)
     } else n.hasAttribute("data-spd-tab") ? Z(n.getAttribute("data-spd-tab")) : n.hasAttribute("data-spd-close-drawer") ? Y() : n.hasAttribute("data-spd-close") && G();
     else e.target.classList.contains("spd-modal") && G()
    }), e.addEventListener("change", function(e) {
     var g2 = e.target;
     g2.hasAttribute("data-spd-fb") && (l.pitches[+g2.getAttribute("data-spd-fb")].fb = g2.checked, j()), g2.hasAttribute("data-spd-begp") && (l.pitches[+g2.getAttribute("data-spd-begp")].beg = g2.checked, j()), g2.hasAttribute("data-spd-use") && (l.pitches[+g2.getAttribute("data-spd-use")].use = g2.value), "spd-beg-toggle" === g2.id && (l.beg = g2.checked, P()), "spd-pif" === g2.id && (l.pif = g2.checked, j())
    }), h("spd-cartbtn").onclick = function() {
     h("spd-drawer").classList.add("spd-open"), h("spd-scrim").classList.add("spd-open"), setTimeout(function() {
      var e = h("spd-drawer").querySelector(".spd-x");
      e && e.focus()
     }, 50)
    }, h("spd-scrim").onclick = Y, h("spd-checkout").onclick = function() {
     if (!CN() || !LV.on) return;
     if (!h("spd-co-ai").checked || !h("spd-co-coc").checked || PRC() && !h("spd-co-pre").checked) return CM('<div class="spd-note" style="background:#fbeaea">Check ' + (PRC() ? "all three" : "both") + " boxes to continue.</div>");
     LC()
    }, h("spd-co-ai").onchange = h("spd-co-coc").onchange = h("spd-co-pre").onchange = function() {
     CM("")
    }, RP(-1), RX(), JB(), document.addEventListener("keydown", function(e) {
     "Escape" === e.key && (G(), Y())
    }),
    function e() {
     h("spd-ages").innerHTML = [""].concat(m.age).map(function(a) {
      return '<button type="button" class="spd-chip" data-spd-age="' + a + '" aria-pressed="' + (l.age === a) + '">' + (a || "All ages") + "</button>"
     }).join("");
     h("spd-genre").innerHTML = '<option value="">All genres</option>' + ["Fiction", "Nonfiction"].map(function(g) {
      return '<optgroup label="' + g + '">' + m[g].map(function(x) {
       return '<option value="' + T(x) + '">' + T(x) + "</option>"
      }).join("") + "</optgroup>"
     }).join("");
     h("spd-ages").onclick = function(ev) {
      var b = ev.target.closest("[data-spd-age]");
      b && (l.age = b.getAttribute("data-spd-age"), FS(), P())
     };
     h("spd-genre").onchange = function() {
      l.genre = this.value, P()
     }
    }(), t = h("spd-faq"), [
     ["What am I paying for?", "You pay $49 per pitch ($39 for Academy members) and add only the prep you want. There's no registration fee and no conference ticket. Every pitch includes ten minutes with the agent, their answer on the call about whether they want pages, and a Pitch Report, whatever they decide. Every agent works at an established agency with a public submission page and a track record of sales."],
     ["Will an agent request my manuscript?", "Maybe, but no one can promise that. The agent tells you yes or no on the call, and their decision is final, so please don't email asking them to reconsider. Take the notes from your Pitch Report into your next draft. If the book needs work, the <a href=\"https://www.storycraftacademy.org/novel-lab\" target=\"_blank\" rel=\"noopener\">Storymetrics Six-Month Novel Lab</a> takes you through it. If the pitch does, book a <a href=\"#spd-addons\">practice session with a story coach</a>."],
     ["How does a pitch time work?", "Each time is 15 minutes. Join the StoryCraft Zoom at your start time: a producer checks your camera and mic in the green room, then moves you into your agent's room for 10 minutes. Keep your pitch to 5 minutes or less and use the rest for questions and feedback. To pitch a second book or talk longer, book back-to-back times with the same agent, or book them again on a different weekend. Each time is $49 ($39 for members)."],
     ["Can I get feedback instead of pitching?", "Yes. Add a Live Pre-Read session to any pitch in your cart (+$25). Send your query letter and first 5 pages ahead, and use your time with the agent for feedback and a request decision. You still get a Pitch Report. Your files are due when your schedule locks, 7 days before Pitch Day."],
     ["What if I miss the Live Pre-Read deadline?", "Getting your files in on time is your responsibility. Upload your query letter and first 5 pages in My Pitch Days by 11:59 PM Pacific on the Thursday of the week before Pitch Day. For May 14-15, that's Thursday, May 6. We email reminders beforehand, and My Pitch Days shows your exact date. If neither file is in by then, your pitch still goes ahead as a regular pitch, but the Live Pre-Read is dropped. The $25 isn't refunded or turned into a credit, because your agent set the time aside. If only one file is in, your agent reads that one. We can't take late files."],
     ["I'm brand new to this. Are StoryCraft Pitch Days for me?", "Yes. If you've never pitched an agent, or your manuscript isn't finished yet, you're a true beginner. Turn on \"Only show agents open to true beginners\" above the agent board, then tick \"I'm a true beginner\" in your cart. The agent will treat your time as practice or a conversation instead of a full pitch. You can also try your pitch out first in a <a href=\"#spd-addons\">practice session with a story coach</a>. Want to rewrite your draft so it's stronger than ever? The <a href=\"https://www.storycraftacademy.org/novel-lab\" target=\"_blank\" rel=\"noopener\">Storymetrics Six-Month Novel Lab</a> is a diagnostic program that shows you what the story needs."],
     ["What should I have ready?", "A finished or nearly finished manuscript. After you book, sign in to My Pitch Days on any device and add your title, genre, word count, logline, two comps, and a short bio. Your agents see them before you meet. My Pitch Days is also where you change times, upload pages for a Live Pre-Read or the First Pages Slam, and watch the welcome video. If the draft isn't there yet, start with the <a href=\"https://www.storycraftacademy.org/novel-lab\" target=\"_blank\" rel=\"noopener\">Storymetrics Six-Month Novel Lab</a>. If the book is ready and the pitch isn't, add a <a href=\"#spd-addons\">practice session</a>."],
     ["How should I format my query letter and pages?", "This goes for Live Pre-Reads, the First Pages Slam, and written feedback. Send a PDF or a Word (.docx) file. Your query letter should fit on one page: single-spaced, with a blank line between paragraphs. Your pages should be in standard manuscript format: 12-point Times New Roman or similar, double-spaced, 1-inch margins, left-aligned, half-inch paragraph indents, with your last name, the title, and a page number at the top of each page. Start where the book starts, with chapter one or the prologue if you have one. Leave out the cover letter, title page, table of contents, and synopsis. Live Pre-Reads and written feedback are your first 5 pages, and the Slam is your first page only. Files that are too long won't upload."],
     ["How do scholarship pitches work?", "Each Pitch Day has 10 slots available, one for each chosen applicant, and any writer can <button type=\"button\" class=\"spd-linkbtn\" data-spd-pb>apply</button>. Our team reads every complete application, decides based on the answers you give about your book, your experience, and cost, and emails you either way. The form has optional questions about how you identify. We use those only as data on who our scholarships reach: reviewers don't see them, and they aren't part of the decision. If you're chosen, you have 7 days to use your credit with any agent who has a scholarship opening, on either day. We hold times for scholarship writers, so there's always one to book. Agents won't know which pitches are scholarships. Applications close 14 days before each Pitch Day."],
     ["When are they, and what time zone are the times in?", "StoryCraft Pitch Days run four weekends in 2027, each on a Friday and Saturday: May 14-15, June 11-12, October 15-16, and November 12-13. Pitches run 8:00 AM to 8:00 PM Pacific (11:00 AM to 11:00 PM Eastern) both days, and this page shows them in your own time zone. Everyone takes the same short breaks, so you won't see times at 10:00 AM, 12:00 PM, 2:00 to 2:30 PM, 4:00 PM, or 6:00 PM Pacific. You can pitch on more than one weekend. Everything goes in one cart."],
     ["What is your cancellation policy?", "Pitches aren't refundable, but you can use them another way. Until your schedule locks 7 days before Pitch Day, sign in to My Pitch Days to pick another open time, switch to another agent, or save your pitch as a credit for a later Pitch Day. Credits are good for 12 months from purchase. A Live Pre-Read moves with your pitch until then, too. If its files aren't in by that deadline, the pre-read is dropped and the $25 isn't refunded or credited."],
     ["What if an agent cancels?", "If your agent cancels at any time, even on the day, you get a full refund for that time. We email you right away, and you ask for the refund in My Pitch Days. If you'd rather keep your pitch, you can use it as credit for another agent or Pitch Day instead."],
     ["Will agents put my pages into AI?", "No. Every agent we work with has committed not to put writers' query letters, pages, or pitches into AI tools. It's part of their agreement with us. We ask the same of writers: at checkout, you confirm the work you share is your own and not AI-generated."],
     ["Is there a code of conduct?", "Yes. It covers writers, agents, and our team, and everyone agrees to it before they take part. <button type=\"button\" class=\"spd-linkbtn\" data-spd-open=\"spd-m-coc\">Read the Pitch Days Code of Conduct</button>."]
    ].forEach(function(e, a) {
     var s = document.createElement("div");
     s.className = "spd-q", s.innerHTML = '<button type="button" aria-expanded="false" aria-controls="spd-a' + a + '">' + T(e[0]) + '</button><div class="spd-a" id="spd-a' + a + '">' + e[1] + "</div>", s.querySelector("button").onclick = function() {
      this.setAttribute("aria-expanded", "true" !== this.getAttribute("aria-expanded"))
     }, t.appendChild(s)
    }), h("spd-dates").innerHTML = EV.map(function(e) {
     var t = D(e.days[0]),
      a = D(e.days[1]),
      s = {
       timeZone: "UTC"
      };
     return '<button type="button" class="spd-dt" data-spd-date="' + e.id + '" data-spd-jump aria-label="' + T(KU(e.days[0]) + " and " + KU(e.days[1])) + '"><span>' + t.toLocaleDateString("en-US", {
      month: "short",
      timeZone: "UTC"
     }) + "</span><b>" + t.getUTCDate() + "&ndash;" + a.getUTCDate() + "</b><small>" + t.toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "UTC"
     }) + " + " + a.toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "UTC"
     }) + "</small></button>"
    }).join(""), h("spd-m-coc-body").innerHTML = COC(), j(), LVB()
  }

  function b(e) {
   return '<div class="spd-memnote"><p><b>Already a member?</b> Sign in to get these prices at checkout.</p><a class="spd-btn spd-btn-gold spd-btn-sm" href="' + d + '">Sign in</a><a class="spd-btn spd-btn-line spd-btn-sm" href="' + r + '" target="_blank" rel="noopener">Join the Academy</a></div>'
  }

  function bm() {
   return '<div class="spd-memnote"><p><b>Already a member?</b> Sign in to get these prices at checkout.</p><a class="spd-btn spd-btn-gold spd-btn-sm" href="' + d + '">Sign in</a></div>'
  }

  function y(e) {
   return "$" + e.toLocaleString()
  }

  function v(e) {
   if (e.live) return e.times;
   var t = [],
    a = GE(EVO(e.date)),
    s = new Date(a.slam).getTime(),
    n = a.days.indexOf(e.date),
    i = s - 36e5 - (1 === n ? 0 : 864e5),
    o = i + SCTimes.count * 36e5,
    r = Math.max(new Date(e.startUTC).getTime(), i);
   for (; t.length < e.cap;) {
    1 === n && r < s + 45e5 && r + 9e5 > s - 9e5 && (r = s + 45e5);
    for (; SCTimes.isBreak(r);) r += 9e5;
    if (r + 9e5 > o) break;
    t.push(new Date(r)), r += 9e5
   }
   return t
  }

  function PX() {
   return l.member ? PM : PP
  }

  // How many different agents: each agent has one entry per day, so someone taking both days counts once.
  function NA(x) {
   var r = {};
   return x.forEach(function(g) {
    r[g.slug || g.name] = 1
   }), Object.keys(r).length
  }

  function SV() {
   var e = function(e) {
    return O(s.filter(function(t) {
     return t.id === e
    })[0])
   };
   return e("workshop") + e("practice") - e("bundle")
  }

  function w(e) {
   return e.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
   })
  }

  function k(e) {
   return e.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric"
   })
  }

  function A(e) {
   var t = h("spd-toast");
   t.textContent = e, t.classList.add("spd-show"), clearTimeout(t._h), t._h = setTimeout(function() {
    t.classList.remove("spd-show")
   }, Math.max(2800, 55 * String(e).length))
  }

  function T(e) {
   return String(e).replace(/[&<>"]/g, function(e) {
    return {
     "&": "&amp;",
     "<": "&lt;",
     ">": "&gt;",
     '"': "&quot;"
    } [e]
   })
  }

  function S(e) {
   return i.filter(function(t) {
    return t.id === e
   })[0]
  }

  function L(e) {
   return new Date(e.startUTC).getTime()
  }

  function x(e, t) {
   var a = L(e);
   return t < a + 36e5 && t + 6e5 > a
  }

  function C(e) {
   return l.pitches.filter(function(t) {
    return x(e, t.time)
   })[0]
  }

  function E(e) {
   var t = new Date(L(e));
   return M(t) + " · " + e.label + " · " + w(t) + " to " + new Date(t.getTime() + 36e5).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
   })
  }

  // Does this agent take the chosen age category and genre? An agent who hasn't ticked any age still shows,
  // unless they marked the chosen one as not for them.
  function FM(g) {
   var y = g.takes;
   if (l.beg && !g.beginner) return !1;
   if (l.age && y.indexOf(l.age) < 0 && (g.passes.indexOf(l.age) > -1 || m.age.some(function(x) {
     return y.indexOf(x) > -1
    }))) return !1;
   return !l.genre || y.indexOf(l.genre) > -1
  }

  function FS() {
   [].forEach.call(h("spd-ages").children, function(b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-spd-age") === l.age)
   }), h("spd-genre").value = l.genre
  }

  function P() {
   var on = l.age || l.genre || l.beg,
    now = q(l.date),
    hit = now.filter(FM),
    f = h("spd-found");
   now.forEach(function(e) {
    var t = h("spd-ag-" + e.id);
    t && t.classList.toggle("spd-hidden", hit.indexOf(e) < 0)
   });
   [].forEach.call(h("spd-agentgrid").querySelectorAll(".spd-dayhead"), function(d) {
    var day = d.getAttribute("data-day"),
     n = hit.filter(function(e) {
      return e.date === day
     }).length;
    d.classList.toggle("spd-hidden", !n), d.querySelector("i").textContent = n + (1 === n ? " agent" : " agents")
   });
   if (!on || !now.length) return void(f.textContent = "");
   var n = NA(hit),
    what = [l.age, l.genre].filter(Boolean).join(" · ");
   f.innerHTML = (n ? n + (1 === n ? " agent" : " agents") + (what ? " for " + T(what) : "") + (l.beg ? (what ? ", open" : " open") + " to true beginners" : "") : "No agents match that this weekend. Try another weekend, or widen your filters") + '. <button type="button" class="spd-linkbtn" id="spd-clear">Clear filters</button>', h("spd-clear").onclick = function() {
    l.age = l.genre = "", l.beg = !1, h("spd-beg-toggle").checked = !1, FS(), P()
   }
  }

  function I(e) {
   var t = 0;
   return v(e).forEach(function(a, s) {
    e.booked.indexOf(s) < 0 && t++
   }), e.live && null != e.left ? Math.min(t, e.left) : t
  }

  function D(e) {
   return new Date(e + "T18:00:00Z")
  }

  function M(e) {
   return e.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric"
   })
  }

  function R(e) {
   return M(e) + " · " + w(e)
  }

  function q(e) {
   var s = GE(e);
   return a.filter(function(t) {
    return !!s && s.days.indexOf(t.date) > -1
   })
  }

  function N(e) {
   return a.filter(function(t) {
    return t.id === e
   })[0]
  }

  function H() {
   var e = h("spd-agentgrid");
   (function() {
    var e = h("spd-datetabs");
    if (e) {
     var t = "";
     o.forEach(function(e) {
      var a = q(e),
       s = 0,
       n = l.pitches.filter(function(t) {
        return EVO(N(t.agent).date) === e
       }).length;
      a.forEach(function(e) {
       s += I(e)
      });
      var i = D(GE(e).days[0]);
      t += '<button type="button" class="spd-dtab" role="tab" aria-selected="' + (l.date === e) + '" data-spd-date="' + e + '"><b>' + T(ER(e)) + "</b><span>Fri + Sat · " + i.getUTCFullYear() + "</span><small>" + (a.length ? NA(a) + (1 === NA(a) ? " agent · " : " agents · ") + s + " open" : "Agents coming soon") + "</small>" + (n ? '<i class="spd-dtab-in">' + n + " in cart</i>" : "") + "</button>"
     }), e.innerHTML = t
    }
    h("spd-tz").textContent = "Times shown for " + KU(GE(l.date).days[0]) + " and " + KU(GE(l.date).days[1]) + " in your time zone (" + u.replace(/_/g, " ") + ")."
   })(), e.innerHTML = "", q(l.date).length ? (GE(l.date).days.forEach(function(dy, di) {
    var dl = q(l.date).filter(function(t) {
     return t.date === dy
    });
    dl.length && e.appendChild(DH(dy, dl.length, di)), dl.forEach(function(t) {
    var a = v(t),
     s = I(t),
     bb = BB(t, a),
     i = 0 === s,
     o = document.createElement("article");
    o.className = "spd-agent" + (i ? " spd-sold" : ""), o.id = "spd-ag-" + t.id;
    var r = '<div class="spd-agent-top">' + (t.photo ? '<div class="spd-mono spd-photo" role="img" aria-label="' + T(t.name) + '" style="background-image:url(' + t.photo + ");background-size:" + (t.photoSize || "cover") + ";background-position:" + (t.photoPos || "50% 50%") + '"></div>' : '<div class="spd-mono" aria-hidden="true">' + t.initials + "</div>") + "<div><h3>" + T(t.name) + '</h3><div class="spd-agency">' + T(t.agency) + "</div></div></div>";
    r += '<div class="spd-agent-body"><div class="spd-tags">' + (t.beginner ? '<span class="spd-tag spd-tag-beg">Open to true beginners</span>' : "") + t.tags.map(function(e) {
     return '<span class="spd-tag">' + T(e) + "</span>"
    }).join("") + "</div>", r += '<p class="spd-wish">' + T(t.short) + '</p><button type="button" class="spd-linkbtn" data-spd-agent="' + t.id + '">Read full wishlist</button>', r += '<div class="spd-left"><span>' + (i ? "Sold out" : s + " of " + t.cap + " left") + "</span>" + (s > 0 && s <= 3 ? '<span class="spd-low">Almost gone</span>' : "") + '</div>' + (bb && !i ? '<p class="spd-bbnote">' + bb.note + "</p>" : "") + '<div class="spd-slots">' + (i ? '<div class="spd-stamp" aria-hidden="true">Sold out</div>' : ""), a.forEach(function(e, a) {
     var s = t.booked.indexOf(a) > -1,
      n = l.pitches.some(function(e) {
       return e.agent === t.id && e.idx === a
      }),
      no = !s && !n && bb && !bb.ok(a);
     r += '<button type="button" class="spd-slot' + (n ? " spd-in" : no ? " spd-no" : "") + '" ' + (no ? 'aria-disabled="true" ' : "") + (s ? 'disabled aria-label="' + w(e) + ' booked"' : 'aria-pressed="' + n + '" aria-label="' + w(e) + " with " + T(t.name) + '"') + ' data-spd-slot="' + t.id + "|" + a + '">' + w(e) + "</button>"
    }), r += "</div>" + (i ? '<button type="button" class="spd-btn spd-btn-line spd-wait" data-spd-wait="' + t.id + '">Join ' + T(t.name.split(" ")[0]) + "'s waitlist</button>" : "") + (i ? "" : function(e) {
     return '<div class="spd-review"><p><b>Hate having to perform on the spot?</b> Book any open time, then make it a Live Pre-Read session in your cart. Send your letter and first 5 pages ahead and use your ten minutes with ' + T(e.name.split(" ")[0]) + " for feedback and a request decision. +" + y(n) + ". Files are due 7 days before Pitch Day.</p></div>"
    }(t)) + "</div>", o.innerHTML = r, e.appendChild(o)
   })
   }), P()) : e.innerHTML = '<div class="spd-soon" style="text-align:center"><p class="spd-serif" style="max-width:none!important;margin-left:auto!important;margin-right:auto!important;text-align:center">Agents for ' + T(ER(l.date)) + ' are confirming now.</p><p style="max-width:none!important;margin-left:auto!important;margin-right:auto!important;text-align:center">Leave your email and we\'ll tell you when times open.</p><button type="button" class="spd-btn spd-btn-gold" data-spd-notify="' + l.date + '">Tell me when agents are announced</button></div>'
  }

  // A pitch in the cart with the same agent on the other day of this weekend.
  function OD(c) {
   return l.pitches.filter(function(p) {
    var g = N(p.agent);
    return g && g.id !== c.id && (g.slug || g.name) === (c.slug || c.name) && EVO(g.date) === EVO(c.date)
   })[0]
  }

  // With a time already in the cart, only the ones right before and after it can be added for this agent.
  function BB(c, sl) {
   var ix = l.pitches.filter(function(p) {
     return p.agent === c.id
    }).map(function(p) {
     return p.idx
    }),
    od = OD(c);
   if (!ix.length && !od) return null;
   var mn = Math.min.apply(null, ix),
    mx = Math.max.apply(null, ix),
    f = T(c.name.split(" ")[0]);
   return {
    ok: function(k) {
     return !od && (ix.indexOf(k) > -1 || k === mx + 1 && sl[k] - sl[mx] == 9e5 || k === mn - 1 && sl[mn] - sl[k] == 9e5)
    },
    note: od ? "<b>You have " + f + " on " + T(R(new Date(od.time))) + ".</b> For more time, book back-to-back times on that day, or book " + f + " again on a different weekend." : "<b>Want more time with " + f + "?</b> Add the time right before or after yours, or book " + f + " again on a different weekend."
   }
  }

  function O(e) {
   return l.member ? e.member : e.price
  }

  function W() {
   var e = h("spd-addongrid");
   e.innerHTML = "", s.forEach(function(t) {
    if ("written" !== t.group) {
     var s = O(t),
      o = !!l.addons[t.id],
      r = document.createElement("div");
     r.className = "spd-addon" + (t.feature ? " spd-feature" : "");
     var d, c, p = t.info ? "+" + y(n) + "<small>per slot</small>" : 0 === s ? "Included<small>for members</small>" : y(s) + (l.member && t.member !== t.price ? "<small><s>" + y(t.price) + "</s> member price</small>" : "");
     r.innerHTML = "<h3>" + T(t.name) + '</h3><div class="spd-price">' + p + "</div><p>" + T(t.desc) + "</p>" + (t.info ? l.pitches.length ? (c = '<div class="spd-sess" role="group" aria-label="Choose pitches for a Live Pre-Read session">', BL().forEach(function(b) {
      var e = l.pitches[b.i0],
       t = b.i0,
       s = N(e.agent);
      c += !1 !== s.preread || e.fb ? '<button type="button" class="spd-sessbtn' + (e.fb ? " spd-added" : "") + '" data-spd-pre="' + t + '" aria-pressed="' + e.fb + '">' + T(s.name) + " · " + R(new Date(e.time)) + (e.fb ? " ✓ Pre-Read" : " · Make it a Pre-Read") + "</button>" : '<button type="button" class="spd-sessbtn" disabled>' + T(s.name) + " · " + R(new Date(e.time)) + " · No Live Pre-Reads</button>"
     }), c + '<p class="spd-tznote">Tap a pitch to switch it. Your cart updates too.</p></div>') : '<a class="spd-btn spd-btn-line spd-addbtn" href="#spd-agents">Pick a time first</a>' : "panel" === t.id ? (d = '<div class="spd-sess" role="group" aria-label="Choose a Green Light Panel session">', i.filter(function(e) {
      return q(e.date).length
     }).forEach(function(e) {
      var t = l.addons.panel === e.id,
       s = C(e),
       n = s && a.filter(function(e) {
        return e.id === s.agent
       })[0];
      d += '<button type="button" class="spd-sessbtn' + (t ? " spd-added" : "") + '" data-spd-panel="' + e.id + '" aria-pressed="' + t + '"' + (s ? " disabled" : "") + ">" + T(E(e)) + (t ? " ✓" : "") + "</button>" + (s ? '<p class="spd-sessnote">Overlaps your ' + w(new Date(s.time)) + " pitch with " + T(n.name) + ". Move that pitch to choose this session.</p>" : "")
     }), (d += '<p class="spd-tznote">Times shown in your time zone (' + T(u.replace(/_/g, " ")) + ").</p>") + "</div>") : '<button type="button" class="spd-btn spd-btn-line spd-addbtn' + (o ? " spd-added" : "") + '" data-spd-addon="' + t.id + '">' + (o ? "Added ✓" : "Add to cart") + "</button>"), e.appendChild(r)
    } else if ("wquery" === t.id) {
     var h = document.createElement("div");
     h.className = "spd-addon";
     var m = '<h3>Written feedback from an agent</h3><div class="spd-price">' + y(89) + '<small>query letter</small> &nbsp;' + y(99) + '<small>first 5 pages</small></div><p>After Pitch Day, a participating agent reads your query letter or first 5 pages and sends back written notes. It isn\'t a full edit. It\'s feedback that makes your submission stronger before you query. Choose one or both.</p><div class="spd-sess" role="group" aria-label="Choose written feedback">';
     [
      ["wquery", "Query letter"],
      ["wpages", "First 5 pages"]
     ].forEach(function(e) {
      var t = !!l.addons[e[0]];
      m += '<button type="button" class="spd-sessbtn' + (t ? " spd-added" : "") + '" data-spd-addon="' + e[0] + '" aria-pressed="' + t + '">' + e[1] + (t ? " ✓ Added" : " · Add to cart") + "</button>"
     }), h.innerHTML = m + "</div>", e.appendChild(h)
    }
   })
  }

  function z() {
   var e = [];
   return l.pitches.forEach(function(t) {
    var s = a.filter(function(e) {
     return e.id === t.agent
    })[0];
    e.push({
     k: "p",
     p: t,
     a: s,
     amt: PX()
    }), t.fb && e.push({
     k: "fb",
     p: t,
     a: s,
     amt: n
    })
   }), s.forEach(function(t) {
    l.addons[t.id] && e.push({
     k: "ad",
     ad: t,
     amt: O(t)
    })
   }), l.slam.forEach(function(v) {
    e.push({
     k: "slam",
     ev: v,
     amt: SL
    })
   }), l.pif && CN() && e.push({
    k: "pif",
    amt: 5
   }), e
  }

  function U() {
   return z().reduce(function(e, t) {
    return e + t.amt
   }, 0)
  }

  function j(e) {
   H(), W(),
    function() {
     var e = h("spd-dbody"),
      t = "";
     if (CN()) {
      l.pitches.length && (t += '<div class="spd-dsub">Pitch times · ' + y(PX()) + " each" + (l.member ? " (member price)" : "") + "</div>", BL().forEach(function(b) {
       var s = b.i0,
        e = l.pitches[s],
        i = N(e.agent),
        o = new Date(e.time);
       t += '<div class="spd-ditem"><div class="spd-ditem-top"><span>' + T(i.name) + "<small>" + R(o) + " · " + 15 * b.n + " min" + (b.n > 1 ? " · " + b.n + " back-to-back times" : "") + " · " + T(i.agency) + "</small></span><span>" + y(PX() * b.n) + (e.fb ? " + " + y(n) : "") + "</span></div>" + (b.n > 1 ? '<div class="spd-use"><label for="spd-use-' + s + '">What\'s the extra time for?</label><select class="spd-field" id="spd-use-' + s + '" data-spd-use="' + s + '"><option value="">Choose one</option><option value="book2"' + ("book2" === e.use ? " selected" : "") + '>Pitching a second book</option><option value="talk"' + ("talk" === e.use ? " selected" : "") + ">Questions beyond the book I'm pitching</option></select></div>" : "") + (i.beginner ? '<label class="spd-chk spd-chk-top"><input type="checkbox" data-spd-begp="' + s + '" ' + (e.beg ? "checked" : "") + "><span>I'm a true beginner: I'd like practice or a conversation instead of a full pitch</span></label>" : "") + '<label class="spd-chk spd-chk-top"><input type="checkbox" data-spd-fb="' + s + '" ' + (e.fb ? "checked" : "") + "><span>Make this a Live Pre-Read session (+" + y(n) + '): send your query letter and first 5 pages ahead and use your time with the agent for feedback and a request decision</span></label>' + (e.fb ? '<div class="spd-note" style="margin:8px 0 10px"><b>Files due by 11:59 PM Pacific on ' + PRD(e.time) + ".</b> Sending them on time is up to you. If neither is in by then, you still have your pitch, but the pre-read is dropped with no refund or credit.</div>" : "") + '<button class="spd-rm" type="button" data-spd-rmb="' + e.agent + "|" + b.start + "|" + b.end + '">Remove</button></div>'
      }));
      var i = s.filter(function(e) {
       return l.addons[e.id]
      });
      i.length && (t += '<div class="spd-dsub">Add-ons</div>', i.forEach(function(e) {
       var a = O(e);
       t += '<div class="spd-ditem"><div class="spd-ditem-top"><span>' + T(e.name) + ("panel" === e.id ? "<small>" + T(E(S(l.addons.panel))) + "</small>" : "") + "</span><span>" + (l.member && "panel" === e.id ? "Included" : y(a)) + '</span></div><button class="spd-rm" type="button" data-spd-rma="' + e.id + '">Remove</button></div>'
      }));
      l.slam.length && (t += '<div class="spd-dsub">First Pages Slam · ' + y(SL) + " per page</div>", l.slam.forEach(function(v) {
       t += '<div class="spd-ditem"><div class="spd-ditem-top"><span>Your first page, read to 3 agents<small>' + T(R(SD(v))) + '</small></span><span>' + y(SL) + '</span></div><button class="spd-rm" type="button" data-spd-rms="' + v + '">Remove</button></div>'
      }));
      t += '<label class="spd-chk spd-chk-top" style="margin-top:12px"><input type="checkbox" id="spd-pif" ' + (l.pif ? "checked" : "") + "><span><b>Pay it forward (+$5).</b> Help pay for another writer's free scholarship pitch. Anything above the cost of each Pitch Day's scholarships goes into a fund for extra scholarships.</span></label>";
      var o = s.filter(function(e) {
       return !(e.info || l.addons[e.id] || "bundle" !== e.id && l.addons.bundle && ("workshop" === e.id || "practice" === e.id) || l.addons.workshop && l.addons.practice && "bundle" === e.id)
      });
      l.pitches.length && o.length && (t += '<div class="spd-dsub">Add before you check out</div>', o.forEach(function(e) {
       t += '<div class="spd-ditem"><div class="spd-ditem-top"><span>' + T(e.name) + "<small>" + T(e.desc) + "</small></span><span>" + (O(e) ? y(O(e)) : "Included") + "</span></div>" + ("panel" === e.id ? '<a class="spd-rm" style="color:var(--teal)!important" href="#spd-addons" data-spd-close-drawer>Choose a session</a>' : '<button class="spd-rm" style="color:var(--teal)!important" type="button" data-spd-addon="' + e.id + '">+ Add</button>') + "</div>"
      })), t += '<label class="spd-chk" style="margin-top:14px"><input type="checkbox" id="spd-member-cart" ' + (l.member ? "checked" : "") + "> Show Academy member prices</label>" + (l.member ? b(!0) : '<p style="font-size:13px;color:var(--muted);margin-top:8px">Not a member? <a href="' + r + '" target="_blank" rel="noopener">Join the Academy</a> for $33/month and save on every pitch, the course, and practice sessions.</p>')
     } else t = '<div class="spd-empty"><p class="spd-serif" style="font-size:24px">Your cart is empty</p><p>Tap an open time on any agent card to add a pitch.</p><a class="spd-btn spd-btn-line" href="#spd-agents" data-spd-close-drawer>Browse agents</a></div>';
     e.innerHTML = t;
     var d = h("spd-member-cart");
     d && (d.onchange = function() {
      F(d.checked)
     }), h("spd-dtotal").textContent = y(U()), h("spd-checkout").disabled = !CN() || !LV.on || LV.busy, LV.busy || (h("spd-checkout").textContent = LV.on || !CN() ? "Continue to secure checkout" : "Checkout opens when agents are announced"), h("spd-co-ok").hidden = !CN() || !LV.on, h("spd-co-prel").hidden = !PRC(), h("spd-co-pred").textContent = PRDS(), CN() || CM("")
    }(), MP();
   SLR(), LVP();
   var t = CN();
   if (h("spd-cartcount").textContent = t, h("spd-carttotal").textContent = y(U()), e) {
    var i = h("spd-cartbtn");
    i.classList.remove("spd-bump"), i.offsetWidth, i.classList.add("spd-bump")
   }
  }

  function F(e) {
   l.member = e, j()
  }

  // The sample report beside "Leave every pitch...": one agent at a time, or the trends across all three.
  function RP(k) {
   var b = h("spd-rp-body"),
    a = f[k];
   h("spd-rp-tabs").innerHTML = ["Trends"].concat(f.map(function(x) {
    return x.who
   })).map(function(x, i) {
    return '<button type="button" data-spd-rp="' + (i - 1) + '" aria-pressed="' + (i - 1 === k) + '">' + x + "</button>"
   }).join("");
   h("spd-rp-tabs").onclick = function(ev) {
    var t = ev.target.closest("[data-spd-rp]");
    t && RP(+t.getAttribute("data-spd-rp"))
   };
   if (!a) {
    b.innerHTML = [
     ["rated your hook 3 or higher", 3],
     ["asked for pages", 2],
     ["said your comps are dated", 2, 1],
     ["flagged your word count", 1, 1]
    ].map(function(r) {
     return '<div class="spd-rp-tr' + (r[2] ? " lo" : "") + '"><p><b>' + r[1] + " of 3</b> " + r[0] + '</p><div><i style="width:' + r[1] / 3 * 100 + '%"></i></div></div>'
    }).join("") + '<div class="spd-rp-q">Your hook is working. Update your comps before you pitch or query again.</div>';
    return
   }
   var row = function(n, v) {
     return '<div class="spd-mini-row"><span>' + n + "</span>" + v + "</div>"
    },
    pill = function(v) {
     return '<span class="spd-pill ' + v[1] + '">' + v[0] + "</span>"
    };
   b.innerHTML = "<div>" + row("Hook", '<span class="spd-dots" role="img" aria-label="' + a.hook + ' of 4">' + [1, 2, 3, 4].map(function(n) {
    return '<i class="' + (n <= a.hook ? "on" : "") + '"></i>'
   }).join("") + "</span>") + row("Stakes", pill(a.stakes)) + row("Comps", pill(a.comps)) + row("Category and length", pill(a.cat)) + row("Next step", pill(a.next)) + '<div class="spd-rp-q"><b>Working:</b> ' + T(a.work) + '</div><div class="spd-rp-q"><b>Change:</b> ' + T(a.fix) + "</div></div>"
  }

  // Plays the bars in the Pitch Report box when it scrolls into view. Without this they're drawn full.
  function RX() {
   var x = e.querySelector("[data-spd-live]");
   x && window.IntersectionObserver && new IntersectionObserver(function(r, o) {
    r[0].isIntersecting && (o.disconnect(), x.classList.add("spd-live"))
   }, {
    threshold: .35
   }).observe(x)
  }

  function JB() {
   var e = h("spd-joinbox");
   e && (e.innerHTML = '<div class="spd-join"><div><span class="spd-join-tag">Academy members save $10 a pitch</span><h3>Join the Academy and pitch for ' + y(PM) + '.</h3><p>Members pay ' + y(PM) + " per pitch instead of " + y(PP) + ", and save 10% on the pitching course, practice sessions, and the Pitch Package. Your membership also includes:</p><ul><li>3 to 5 live craft workshops a month, plus the recordings</li><li>The full StoryCraft course library</li><li>The members-only Career Center: agents seeking submissions, paid writing opportunities, and competitions</li></ul></div><div class=\"spd-join-buy\"><div class=\"spd-join-price\">$33<small>/month</small></div><p>or $330 a year.</p><a class=\"spd-btn spd-btn-gold\" href=\"" + r + '" target="_blank" rel="noopener">Join the Academy</a><button type="button" class="spd-linkbtn" id="spd-join-see" aria-controls="spd-memnote"></button></div></div>', h("spd-join-see").onclick = function() {
    F(!l.member)
   })
  }

  // The Academy price list under the membership box. Turning it on shows member prices everywhere on the page.
  function MP() {
   var on = l.member,
    b = h("spd-join-see");
   b && (b.textContent = on ? "Back to regular prices" : "See Academy prices", b.setAttribute("aria-expanded", on));
   h("spd-memnote").innerHTML = on ? '<table class="spd-mp"><thead><tr><th scope="col">With your pitches</th><th scope="col">Regular</th><th scope="col">Academy members</th></tr></thead><tbody>' + [
    ["Each pitch", PP, PM]
   ].concat(s.filter(function(x) {
    return x.member < x.price
   }).map(function(x) {
    return [x.name, x.price, x.member]
   })).map(function(r) {
    return "<tr><td>" + T(r[0]) + "</td><td>" + y(r[1]) + "</td><td>" + y(r[2]) + "</td></tr>"
   }).join("") + "</tbody></table>" + bm() : ""
  }

  function Y() {
   h("spd-drawer").classList.remove("spd-open"), h("spd-scrim").classList.remove("spd-open")
  }

  function Z(t) {
   e.querySelectorAll(".spd-tab").forEach(function(e) {
    e.setAttribute("aria-selected", e.getAttribute("data-spd-tab") === t)
   });
   var a, s = h("spd-m-report-body");
   s.innerHTML = "writer" === t ? (a = '<div class="spd-rhead"><div><div class="spd-serif">The Salt Archivist</div><small>Adult historical fantasy · 92,000 words · Pitched to 3 agents · Fictional sample</small></div><div style="text-align:right"><small>Delivered within 48 hours</small><br><b style="color:#E9D8A6">2 requests</b></div></div>', a += '<div class="spd-summary"><div class="spd-stat"><b>3 of 3</b><span>rated your hook 3 or higher</span></div><div class="spd-stat"><b>2 of 3</b><span>flagged your comps as dated</span></div><div class="spd-stat"><b>1 of 3</b><span>flagged word count</span></div><div class="spd-stat"><b>2</b><span>requests: 1 full, 1 partial</span></div></div>', a += '<div class="spd-rcards">', f.forEach(function(e) {
    a += '<div class="spd-rcard"><h4>' + e.who + '</h4><small style="color:var(--muted)">Sample agent</small><div class="spd-rline"><span>Hook</span>' + function(e) {
     for (var t = '<span class="spd-dots" aria-label="' + e + ' of 4">', a = 1; a <= 4; a++) t += '<i class="' + (a <= e ? "on" : "") + '"></i>';
     return t + "</span>"
    }(e.hook) + '</div><div class="spd-rline"><span>Stakes</span><span class="spd-pill ' + e.stakes[1] + '">' + e.stakes[0] + '</span></div><div class="spd-rline"><span>Comps</span><span class="spd-pill ' + e.comps[1] + '">' + e.comps[0] + '</span></div><div class="spd-rline"><span>Category and length</span><span class="spd-pill ' + e.cat[1] + '">' + e.cat[0] + '</span></div><div class="spd-rline"><span>Fit</span><span class="spd-pill ' + e.fit[1] + '">' + e.fit[0] + '</span></div><div class="spd-quote"><b>Working</b>' + T(e.work) + '</div><div class="spd-quote"><b>Change before querying</b>' + T(e.fix) + '</div><div class="spd-rline" style="border:0"><span>Next step</span><span class="spd-pill ' + e.next[1] + '">' + e.next[0] + "</span></div>" + (e.how ? '<div class="spd-note" style="margin-top:6px"><b>What to send:</b> ' + T(e.how) + "</div>" : "") + "</div>"
   }), a += '</div><div class="spd-next"><h4>Your next step: a 30-minute practice session</h4><p style="margin:0 0 10px">Your hook is landing, but two agents flagged your comps and one flagged your word count. Find a newer comp, then work on the pitch with a StoryCraft story coach in a 30-minute practice session before you try again next time.</p><a class="spd-btn spd-btn-gold" href="#spd-addons" data-spd-close>See practice sessions</a><div class="spd-paths"><div class="spd-paths-h">Where other writers go next</div><a href="https://www.storycraftacademy.org/novel-lab" target="_blank" rel="noopener"><b>Storymetrics Six-Month Novel Lab</b><span>A diagnostic program for writers who want to rewrite their draft so it\'s stronger than ever. Find out what the story needs, then revise it with a small group.</span></a><a href="#spd-agents" data-spd-close><b>Your next Pitch Day</b><span>For strong scores. The book and the pitch are ready, so meet more agents.</span></a></div></div>', a += '<div class="spd-note"><b>If an agent passes:</b> agents\' decisions are final. Please don\'t email an agent asking them to reconsider. It isn\'t welcome in the industry. Their notes in this report are the thing to take into your next draft.</div>', a += '<p class="spd-legend">How to read it: hook scores run 1 to 4 (1: "I couldn\'t tell what the book is", 4: "I could pitch it to an editor"). The summary shows patterns; a note from one agent can be personal taste.</p>') : function() {
    var e = '<div class="spd-ahead"><b>Pitch 4 of 12 · 10:45 AM ET</b><br>Writer: M. Alvarez (fictional) · <i>The Salt Archivist</i> · Adult historical fantasy · 92,000 words<br><span style="color:var(--muted)">Logline and comps from the writer\'s intake are in your packet. About 60 seconds. Due within 24 hours.</span></div>';
    return [
     ["Hook", "Could you tell what the book is and what makes it different?", ["1", "2", "3", "4"], "1 = I couldn't tell what the book is · 4 = I could pitch it to an editor"],
     ["Stakes and conflict", "", ["Clear", "Partly clear", "Unclear"]],
     ["Comps", "", ["On target", "Dated", "Too big", "Missing"]],
     ["Category, genre, and word count", "Tap any that apply, or Fine", ["Fine", "Word count out of range", "Genre unclear", "Age category unclear"], "", !0],
     ["Fit for my list", "", ["Fits my list", "Strong, not for my list", "Not ready yet"]],
     ["Next step", "Requests pull your submission instructions from your profile", ["Send the full", "Send a partial", "Query me with pages", "No request"]]
    ].forEach(function(t, a) {
     e += '<div class="spd-form-q"><label class="spd-ql">' + t[0] + "</label>" + (t[1] ? '<p class="spd-hint">' + t[1] + "</p>" : "") + '<div class="spd-opts" data-spd-q="' + a + '" data-spd-multi="' + (t[4] ? 1 : 0) + '">' + t[2].map(function(e) {
      return '<button type="button" class="spd-opt" aria-pressed="false">' + e + "</button>"
     }).join("") + "</div>" + (t[3] ? '<p class="spd-hint" style="margin-top:6px">' + t[3] + "</p>" : "") + "</div>"
    }), e += '<div class="spd-form-q"><label class="spd-ql" for="spd-af-work">One thing that\'s working</label><input id="spd-af-work" class="spd-field" placeholder="One quick thing"></div><div class="spd-form-q"><label class="spd-ql" for="spd-af-fix">One thing to change before querying</label><input id="spd-af-fix" class="spd-field" placeholder="One quick thing"></div>', e += '<div style="margin-top:16px"><button class="spd-btn spd-btn-gold" type="button" id="spd-af-send">Send to the writer\'s Pitch Report</button></div><div id="spd-af-msg"></div>'
   }(), "agent" === t && (s.querySelectorAll(".spd-opts").forEach(function(e) {
    var t = "1" === e.getAttribute("data-spd-multi");
    e.querySelectorAll(".spd-opt").forEach(function(a) {
     a.onclick = function() {
      if (t && "Fine" !== a.textContent) {
       var s = [].filter.call(e.children, function(e) {
        return "Fine" === e.textContent
       })[0];
       s && s.setAttribute("aria-pressed", "false")
      } else e.querySelectorAll(".spd-opt").forEach(function(e) {
       e.setAttribute("aria-pressed", "false")
      });
      a.setAttribute("aria-pressed", t ? String("true" !== a.getAttribute("aria-pressed")) : "true")
     }
    })
   }), h("spd-af-send").onclick = function() {
    var e = [].every.call(s.querySelectorAll(".spd-opts"), function(e) {
     return e.querySelector('[aria-pressed="true"]')
    });
    h("spd-af-msg").innerHTML = e ? '<div class="spd-note" style="background:#e1efe9">Sent. The writer sees this in their Pitch Report within 48 hours, combined with their other agents. (Demo: nothing was sent.)</div>' : '<div class="spd-note">Tap one answer in each row to finish.</div>'
   })
  }


  // ---- Live booking (Supabase pitch-day function + Kajabi Cart) ----
  // Agents and times come only from the backend. Until a Pitch Day is open (or in test mode with the
  // test link), every date says its agents are being confirmed, and checkout stays closed.

  function SG(k) {
   try {
    return JSON.parse(sessionStorage.getItem("spd-" + k))
   } catch (x) {
    return null
   }
  }

  function SS(k, v) {
   try {
    sessionStorage.setItem("spd-" + k, JSON.stringify(v))
   } catch (x) {}
  }

  function LSI() {
   var u = window.Kajabi && window.Kajabi.currentSiteUser;
   return !!(u && u.type && "Guest" !== u.type && "-1" !== String(u.id))
  }

  function LJ(url, opt) {
   return fetch(url, opt || {
    cache: "no-store"
   }).then(function(r) {
    return r.json()
   })
  }

  function LVB() {
   if (!window.fetch || !window.Promise) return;
   var m = SG("held");
   m && m.until > Date.now() && (LV.mine = m.slots || {});
   var paid = SG("paying") && Date.now() - SG("paying") < 864e5 ? KF("GET", "/api/cart").then(function(c) {
    c.data && !(c.data.items || []).length && ["state", "cart", "held", "order"].forEach(function(k) {
     SS(k, null)
    });
    SS("paying", null)
   }).catch(function() {}) : Promise.resolve();
   paid.then(function() {
    return LJ(LV.api + LTQ("?"))
   }).then(function(s) {
    if (!s || !s.ok) return;
    var on = s.events.filter(function(e) {
     return ("open" === e.status || "locked" === e.status) && GE(e.id)
    });
    if (!on.length) return s.events.forEach(function(e) { // nothing to book yet, but applications can be open
     LV.events[e.id] = e
    }), SLR();
    LV.on = !0, LV.offers = s.offers || {}, s.events.forEach(function(e) {
     LV.events[e.id] = e
    });
    s.test && on.some(function(e) {
     return e.test
    }) && LTB();
    LVL();
    setInterval(function() {
     "visible" === document.visibilityState && LVL()
    }, 6e4);
    document.addEventListener("visibilitychange", function() {
     "visible" === document.visibilityState && LVL()
    });
    window.addEventListener("pageshow", function(e) {
     if (e.persisted) {
      LV.busy = !1;
      j();
      LVL()
     }
    })
   }).catch(function() {})
  }

  function LTQ(sep) {
   return LV.test ? sep + "test=" + encodeURIComponent(LV.test) : ""
  }

  function LTB() {
   if (h("spd-testbar")) return;
   var b = document.createElement("div");
   b.id = "spd-testbar", b.setAttribute("role", "status"), b.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:9999;background:#8a5a12;color:#fff;font:700 14px Lato,sans-serif;text-align:center;padding:8px 12px", b.textContent = "Test mode: only people with this test link see these agents and times. Purchases are real Kajabi charges.", document.body.appendChild(b)
  }

  function LVL() {
   if (LV.busy) return Promise.resolve();
   var ids = Object.keys(LV.events).filter(function(id) {
    var e = LV.events[id];
    return ("open" === e.status || "locked" === e.status) && GE(id)
   });
   return Promise.all(ids.map(function(id) {
    return LJ(LV.api + "?event=" + encodeURIComponent(id) + LTQ("&"))
   })).then(function(rs) {
    if (LV.busy) return;
    var keep = LV.restored ? LVS() : ((SG("state") || {}).pitches || []),
     cards = [];
    rs.forEach(function(r, k) {
     r && r.ok && r.events && r.events.forEach(function(e) {
      LV.events[e.id] = e
     });
     r && r.ok && r.agents && r.agents.forEach(function(g) {
      cards = cards.concat(LVC(g, ids[k]))
     })
    });
    a.length = 0, cards.forEach(function(c) {
     a.push(c)
    });
    if (!LV.restored) {
     LV.restored = !0;
     var st = SG("state");
     st && (l.member = !!st.member, l.addons = st.addons || {}, delete l.addons.panel, l.slam = (st.slam || []).filter(function(e) {
      return LV.events[e]
     }), l.pif = !!st.pif, st.date && GE(st.date) && (l.date = st.date))
    }
    LVR(keep), j()
   }).catch(function() {})
  }

  function LVC(g, evId) {
   var ev = GE(evId),
    wl = g.wishlist || {},
    by = {};
   (g.slots || []).forEach(function(x) {
    var day = new Date(x.t).toLocaleDateString("en-CA", {
     timeZone: "America/Los_Angeles"
    });
    ev.days.indexOf(day) > -1 && (by[day] = by[day] || []).push(x)
   });
   var base = String(g.id).replace(/[^\w-]/g, "");
   return ev.days.filter(function(day) {
    return by[day]
   }).map(function(day) {
    var sl = by[day];
    return {
     live: !0,
     slug: g.id,
     id: base + "-" + day.slice(5).replace("-", ""),
     name: g.name,
     agency: g.agency || "",
     initials: String(g.name).split(/\s+/).map(function(w) {
      return w.charAt(0)
     }).join("").slice(0, 2).toUpperCase(),
     photo: g.photo || "",
     photoPos: wl.photoPos,
     photoSize: wl.photoSize,
     tags: wl.tags || [],
     takes: (g.genres && g.genres.y || []).concat(wl.tags || []),
     passes: g.genres && g.genres.n || [],
     short: wl.short || "",
     sections: wl.sections || [],
     src: wl.src || "",
     links: (wl.links || []).filter(function(x) {
      return x && /^https:\/\//.test(x.u)
     }),
     beginner: !!g.beginner,
     preread: g.preread !== !1,
     left: g.days && g.days[day] ? g.days[day].left : null,
     date: day,
     times: sl.map(function(x) {
      return new Date(x.t)
     }),
     slotIds: sl.map(function(x) {
      return x.id
     }),
     booked: sl.map(function(x, i) {
      return "open" === x.s || LV.mine[x.id] ? -1 : i
     }).filter(function(i) {
      return i > -1
     }),
     cap: g.days && g.days[day] && g.days[day].cap ? Math.min(sl.length, g.days[day].cap) : sl.length
    }
   })
  }

  function LVS() {
   return l.pitches.map(function(p) {
    var c = N(p.agent);
    return c && c.live ? {
     slot: c.slotIds[p.idx],
     fb: p.fb,
     beg: p.beg,
     use: p.use
    } : null
   }).filter(Boolean)
  }

  function LVR(keep) {
   var lost = 0;
   l.pitches = [], keep.forEach(function(p) {
    for (var k = 0; k < a.length; k++) {
     var c = a[k],
      i = c.slotIds ? c.slotIds.indexOf(p.slot) : -1;
     if (i > -1) {
      if (c.booked.indexOf(i) > -1) return void lost++;
      return void l.pitches.push({
       agent: c.id,
       idx: i,
       time: c.times[i].getTime(),
       fb: !!p.fb,
       beg: !!p.beg && c.beginner,
       use: p.use || ""
      })
     }
    }
    lost++
   }), l.pitches.sort(function(e, t) {
    return e.time - t.time
   }), lost && LV.restored && A(1 === lost ? "One of your times was just booked by someone else." : lost + " of your times were just booked by someone else.")
  }

  function LVP() {
   LV.on && LV.restored && SS("state", {
    date: l.date,
    member: l.member,
    pitches: LVS(),
    addons: l.addons,
    slam: l.slam,
    pif: l.pif
   })
  }

  // The email of the StoryCraft account they're signed in to. Signed out: Kajabi's checkout asks for it.
  function LVE() {
   var u = window.Kajabi && window.Kajabi.currentSiteUser;
   return LSI() && u.email ? String(u.email).toLowerCase() : ""
  }

  function CM(html) {
   var m = h("spd-co-msg");
   m.innerHTML = html, html && m.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
   })
  }

  // What the checkout page shows beside each line of the order, by kind of item.
  function COL() {
   var o = {},
    add = function(k, a, b) {
     (o[k] = o[k] || []).push([a, b])
    };
   BL().forEach(function(b) {
    var p = l.pitches[b.i0],
     g = N(p.agent),
     t = R(new Date(p.time)) + (b.n > 1 ? " · " + 15 * b.n + " minutes back-to-back" : "");
    add("pitch", g.name, t), p.fb && add("preread", "With " + g.name, "Files due by 11:59 PM Pacific on " + PRD(p.time) + ". No late files, no refund if you miss it.")
   });
   l.slam.forEach(function(v) {
    add("slam", R(SD(v)), "Your first page, read to 3 agents")
   });
   return o
  }

  function CR() {
   var b = h("spd-co-reg");
   b && (b.onclick = function() {
    CM(""), F(!1), h("spd-checkout").onclick()
   })
  }

  function KF(method, path, body) {
   return fetch(path, {
    method: method,
    credentials: "include",
    headers: {
     Accept: "application/json",
     "Content-Type": "application/json"
    },
    body: body ? JSON.stringify(body) : void 0
   }).then(function(r) {
    return r.json().catch(function() {
     return {}
    }).then(function(j) {
     if (!r.ok) throw {
      cart: !0,
      code: j.code || "http" + r.status
     };
     return j
    })
   })
  }

  function KI(c) {
   return c && c.data && c.data.items || []
  }

  function KC(lines) {
   return KF("GET", "/api/cart").then(function(c) {
    var old = (c.data && c.data.items || []).filter(function(i) {
     return /^(StoryCraft )?Pitch Days?:/.test(i.title || "")
    });
    return old.reduce(function(p, i) {
     return p.then(function() {
      return KF("PATCH", "/api/cart/update_item", {
       cart_item_id: i.id,
       quantity: 0
      })
     })
    }, Promise.resolve())
   }).then(function() {
    // Kajabi ignores the quantity when an item is added (always 1), so set it afterwards and check it stuck.
    return lines.reduce(function(p, x) {
     return p.then(function(seen) {
      return KF("POST", "/api/cart/add_item", {
       quantity: x.quantity,
       item: {
        type: "offer",
        token: x.token
       }
      }).then(function(c) {
       var it = KI(c).filter(function(i) {
        return seen.indexOf(i.id) < 0
       })[0];
       if (!it) throw {
        cart: !0,
        code: "cart_mismatch"
       };
       if (it.quantity === x.quantity) return seen.concat(it.id);
       return KF("PATCH", "/api/cart/update_item", {
        cart_item_id: it.id,
        quantity: x.quantity
       }).then(function(c) {
        if (!KI(c).some(function(i) {
          return i.id === it.id && i.quantity === x.quantity
         })) throw {
         cart: !0,
         code: "cart_mismatch"
        };
        return seen.concat(it.id)
       })
      })
     })
    }, KF("GET", "/api/cart").then(function(c) {
     return KI(c).map(function(i) {
      return i.id
     })
    }))
   })
  }

  function LL(kind, q) {
   var o = LV.offers[kind];
   if (!o || !o.token) throw {
    cart: !0,
    code: "not_purchasable"
   };
   return {
    kind: kind,
    token: o.token,
    quantity: q || 1
   }
  }

  function LC() {
   if (LV.busy) return;
   var em = LVE();
   var mem = l.member,
    sfx = mem ? "_member" : "";
   if (mem && !LSI()) return CM('<div class="spd-memnote" style="margin-top:14px"><p><b>Sign in to check out with member prices.</b> Member prices are for Academy members signed in to their StoryCraft account. Your cart is saved on this device while you sign in.</p><a class="spd-btn spd-btn-gold spd-btn-sm" href="' + d + '">Sign in</a><button type="button" class="spd-btn spd-btn-line spd-btn-sm" id="spd-co-reg">Use regular prices</button></div>'), void CR();
   var btn = h("spd-checkout"),
    items = [],
    held = null;
   BL().forEach(function(b) {
    for (var f = l.pitches[b.i0], k = 0; k < b.n; k++) {
     var p = l.pitches[b.i0 + k],
      c = N(p.agent),
      it = {
       slot: c.slotIds[p.idx],
       preread: 0 === k && !!f.fb,
       beginner: !!f.beg
      };
     b.n > 1 && f.use && (it.purpose = f.use), items.push(it)
    }
   });
   var slam = l.slam.filter(function(e) {
    return LV.events[e]
   });
   LV.busy = !0, btn.disabled = !0, btn.textContent = items.length ? "Holding your times…" : slam.length ? "Holding your Slam spot…" : "Opening checkout…", CM("");
   var cart = SG("cart");
   (items.length || slam.length ? LJ(LV.api, {
    method: "POST",
    headers: {
     "Content-Type": "application/json"
    },
    body: JSON.stringify({
     action: "hold",
     email: em || void 0,
     cart_token: cart || void 0,
     items: items,
     slam: slam,
     member: mem,
     consent: !0,
     test: LV.test || void 0
    })
   }) : Promise.resolve(null)).then(function(res) {
    if (res && !res.ok) throw res;
    var lines = [];
    if (res) {
     held = res, SS("cart", res.cart_token);
     var mine = {};
     res.held.forEach(function(x) {
      mine[x.slot] = 1
     }), LV.mine = mine, SS("held", {
      slots: mine,
      until: new Date(res.expires_at).getTime()
     }), lines = res.cart.slice()
    }
    l.addons.workshop && lines.push(LL("course" + sfx)), l.addons.practice && lines.push(LL("practice" + sfx)), l.addons.bundle && lines.push(LL("package" + sfx)), l.addons.wquery && lines.push(LL("written_query")), l.addons.wpages && lines.push(LL("written_pages")), l.pif && lines.push(LL("pay_it_forward"));
    btn.textContent = "Opening checkout…";
    var names = [];
    l.pitches.forEach(function(p) {
     var x = N(p.agent).name;
     names.indexOf(x) < 0 && names.push(x)
    });
    SS("order", {
     at: Date.now(),
     cart: held ? held.cart_token : "",
     until: held ? new Date(held.expires_at).getTime() : 0,
     n: items.length + slam.length,
     who: names.length ? names.length < 3 ? names.join(" and ") : names.length + " agents" : slam.length ? "the First Pages Slam" : "",
     lines: COL(),
     q: {
      pitch: items.length,
      preread: items.filter(function(i) {
       return i.preread
      }).length,
      slam: slam.length
     },
     each: PX(),
     test: LV.test || ""
    });
    return KC(lines)
   }).then(function() {
    location.href = "/pitch-days-checkout"
   }).catch(function(err) {
    LV.busy = !1, btn.disabled = !1, btn.textContent = "Continue to secure checkout", LV.mine = {}, SS("held", null);
    held && !err.ok && err.cart && LJ(LV.api, {
     method: "POST",
     headers: {
      "Content-Type": "application/json"
     },
     body: JSON.stringify({
      action: "release",
      cart_token: held.cart_token
     })
    }).catch(function() {});
    var code = err && (err.code || err.error) || "",
     msg = {
      taken: "Someone just booked one of your times. We've marked it taken in your cart. Pick another time and try again.",
      not_member: 'That email isn\'t on an active Academy membership. Use the email on your membership, or check out at regular prices. <button type="button" class="spd-linkbtn" id="spd-co-reg">Use regular prices</button>',
      member_check_unavailable: 'We couldn\'t confirm your membership just now. Try again in a minute, or check out at regular prices. <button type="button" class="spd-linkbtn" id="spd-co-reg">Use regular prices</button>',
      overlap: "Two of your times are at the same moment with different agents. Remove one and try again.",
      not_back_to_back: "More time with the same agent in one weekend has to be back-to-back. Choose times right next to each other, or book the agent again on a different weekend.",
      not_bookable: "Booking for that Pitch Day has closed. Schedules lock 7 days before Pitch Day.",
      beginner_not_offered: "One of your agents isn't taking true beginners. Untick \"I'm a true beginner\" for that time.",
      preread_not_offered: "One of your agents isn't taking Live Pre-Reads this time. Switch that time back to a live pitch and try again.",
      agent_full: "One of your agents just filled their last pitch for that day. We've refreshed their times. Pick another agent or day and try again.",
      hold_limit: "You're holding as many times as we allow at once. Finish this order or remove some times.",
      bad_email: "Enter a valid email.",
      slam_full: "That First Pages Slam just filled. Remove it from your cart, or pick another Pitch Day's Slam.",
      slam_already: "You already have a page in that First Pages Slam. Remove it from your cart.",
      slam_closed: "That First Pages Slam isn't taking pages anymore. Remove it from your cart.",
      not_purchasable: "Checkout for StoryCraft Pitch Days isn't open yet. Please try again soon.",
      multiple_quantities_not_supported: "Checkout for StoryCraft Pitch Days isn't open yet. Please try again soon."
     } [code] || (err && err.cart ? "We couldn't add your order to the cart. Please try again." : "Something went wrong on our end. Please try again in a minute.");
    CM('<div class="spd-note" style="background:#fbeaea">' + msg + "</div>"), CR();
    ("taken" === code || "agent_full" === code || "slam_full" === code) && (LV.restored = !0, LVL())
   })
  }

  function B(e) {
   g = document.activeElement;
   var t = h(e);
   t.classList.add("spd-open"), document.body.style.overflow = "hidden", setTimeout(function() {
    var e = t.querySelector(".spd-mclose");
    e && e.focus()
   }, 30)
  }

  function G() {
   e.querySelectorAll(".spd-modal.spd-open").forEach(function(e) {
    e.classList.remove("spd-open")
   }), document.body.style.overflow = "", clearInterval(p), g && g.focus && g.focus()
  }

  function GE(e) {
   return EV.filter(function(t) {
    return t.id === e
   })[0]
  }

  function EVO(e) {
   var t = EV.filter(function(t) {
    return t.days.indexOf(e) > -1
   })[0];
   return t ? t.id : ""
  }

  // Live Pre-Read files are due when schedules lock: 11:59 PM Pacific, 8 days before the Friday of that Pitch Day.
  function PRD(time) {
   var d = new Date(time).toLocaleDateString("en-CA", {
     timeZone: "America/Los_Angeles"
    }),
    v = EV.filter(function(x) {
     return x.days.indexOf(d) >= 0
    })[0];
   return v ? new Date(D(v.days[0]).getTime() - 6912e5).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
   }) : "the 8th day before Pitch Day"
  }

  function PRL() {
   return l.pitches.filter(function(p) {
    return p.fb
   })
  }

  function PRC() {
   return PRL().length > 0
  }

  function PRDS() {
   var o = [];
   PRL().map(function(p) {
    return +new Date(p.time)
   }).sort(function(a, b) {
    return a - b
   }).forEach(function(t) {
    var d = PRD(t);
    o.indexOf(d) < 0 && o.push(d)
   });
   return o.join(" and ")
  }

  function ER(e) {
   var t = GE(e);
   return D(t.days[0]).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
   }) + "–" + D(t.days[1]).getUTCDate()
  }

  function KU(e) {
   return D(e).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
   })
  }

  function SD(e) {
   return new Date(GE(e).slam)
  }

  function CN() {
   return l.pitches.length + Object.keys(l.addons).length + l.slam.length
  }

  function BL() {
   var t = [];
   return l.pitches.forEach(function(e, a) {
    var s = t[t.length - 1];
    s && s.agent === e.agent && e.idx === s.end + 1 ? (s.end = e.idx, s.n++) : t.push({
     agent: e.agent,
     start: e.idx,
     end: e.idx,
     n: 1,
     i0: a
    })
   }), t
  }

  function DH(e, t, a) {
   var s = document.createElement("div");
   return s.className = "spd-dayhead", s.setAttribute("data-day", e), s.innerHTML = "<b>" + T(KU(e)) + '</b><span><i style="font-style:normal">' + t + (1 === t ? " agent" : " agents") + "</i>" + (a ? " · First Pages Slam at " + T(w(SD(l.date))) + " your time · no pitches " + T(w(new Date(SD(l.date).getTime() - 9e5))) + " to " + T(w(new Date(SD(l.date).getTime() + 45e5))) : "") + "</span>", s
  }

  function DUR(e) {
   return 15 * e + " min: 5 in the green room, then " + (15 * e - 5) + " with the agent"
  }

  function CAL(e, t, a) {
   function i(e) {
    return e.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")
   }
   var s = new Date(e.time),
    n = new Date(e.time + 9e5 * a),
    o = "StoryCraft Pitch Days: " + t.name,
    r = "Your Pitch Day time with " + t.name + " (" + t.agency + "), " + DUR(a) + ". Join the StoryCraft Zoom at your start time. We email you the link 2 days before, and it's in My Pitch Days. A producer checks your camera and mic in the green room, then moves you into " + t.name.split(" ")[0] + "'s room. Pitch in 5 minutes or less, then use the rest for questions and feedback. Change your times in My Pitch Days until your schedule locks 7 days before.",
    d = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(o) + "&dates=" + i(s) + "/" + i(n) + "&details=" + encodeURIComponent(r) + "&location=" + encodeURIComponent(GR),
    c = "https://outlook.live.com/calendar/0/deeplink/compose?subject=" + encodeURIComponent(o) + "&startdt=" + s.toISOString() + "&enddt=" + n.toISOString() + "&body=" + encodeURIComponent(r) + "&location=" + encodeURIComponent(GR),
    p2 = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//StoryCraft Academy//Pitch Days//EN", "BEGIN:VEVENT", "UID:spd-" + t.id + "-" + e.time + "@storycraftacademy.org", "DTSTAMP:" + i(new Date), "DTSTART:" + i(s), "DTEND:" + i(n), "SUMMARY:" + o, "DESCRIPTION:" + r.replace(/,/g, "\\,"), "LOCATION:" + GR, "BEGIN:VALARM", "TRIGGER:-PT15M", "ACTION:DISPLAY", "DESCRIPTION:Pitch Day in 15 minutes", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
   return '<div class="spd-cal"><a href="' + d + '" target="_blank" rel="noopener">Google</a><a href="' + c + '" target="_blank" rel="noopener">Outlook</a><a href="data:text/calendar;charset=utf-8,' + encodeURIComponent(p2) + '" download="pitch-' + t.id + '.ics">Apple / .ics</a></div>'
  }

  function COC() {
   return '<div class="spd-coc"><p>StoryCraft Pitch Days only work if writers and agents both feel safe. This policy covers everyone at StoryCraft Pitch Days: writers, agents, producers, and StoryCraft staff. It applies in the green room, agent rooms, the First Pages Slam, the Pitch Day forums, and any email or message connected to the event.</p><h4>Not allowed</h4><ul><li>Harassment of any kind, including comments about someone\'s race, ethnicity, religion, gender, gender identity, sexual orientation, disability, age, body, or appearance</li><li>Sexual comments, advances, or images</li><li>Threats, insults, or shouting at anyone</li><li>Recording, screenshotting, or sharing any session without everyone\'s consent</li><li>Contacting a writer or agent in ways they haven\'t invited, including personal social media accounts and phone numbers</li><li>Pressuring an agent to change a decision</li></ul><h4>Agents\' decisions are final</h4><p>If an agent passes, please don\'t email them asking to reconsider. It isn\'t welcome in the industry. Take their notes into your next draft instead.</p><h4>Reporting a problem</h4><p>Tell your producer during the event, or email <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a> anytime. We read every report and won\'t share your name without your permission.</p><h4>What happens next</h4><p>We may end a session, remove anyone from StoryCraft Pitch Days without a refund, and bar them from future StoryCraft events.</p></div>'
  }

  function SLR() {
   var e = h("spd-slamgrid");
   var open = EV.filter(function(t) {
    return q(t.id).length
   });
   e && (e.innerHTML = open.length ? open.map(function(t) {
    var a = l.slam.indexOf(t.id) > -1,
     ev = LV.on && LV.events[t.id],
     left = ev ? ev.slam_left : t.left,
     full = !a && left < 1;
    return '<button type="button" class="spd-sessbtn' + (a ? " spd-added" : "") + '" data-spd-slam="' + t.id + '" aria-pressed="' + a + '"' + (full ? " disabled" : "") + ">" + T(R(SD(t.id))) + " · " + (full ? "Full" : a ? "Added ✓" : left < 10 ? "Claim one of " + left + " spots left, " + y(SL) : "Claim a spot, " + y(SL)) + "</button>"
   }).join("") + '<p class="spd-tznote">Shown in your time zone (' + T(u.replace(/_/g, " ")) + "). The Slam starts at 9:00 AM Pacific.</p>" : '<button type="button" class="spd-sessbtn" data-spd-notify="' + l.date + '">Tell me when spots open</button>');
   var t = h("spd-pbcount");
   if (t) {
    var sc = LV.events[l.date];
    t.textContent = sc && sc.scholarship_open ? "Applications for " + ER(l.date) + " are open until " + PBD(l.date) + "." : sc && sc.scholarship_closes_at && new Date(sc.scholarship_closes_at) < new Date ? "Applications for " + ER(l.date) + " have closed." : ""
   }
  }

  // Scholarship application: fill it in, confirm the email with a 6-digit code, send. Uses the same
  // sign-in as My Pitch Days, so a writer who is signed in there skips the code.
  var PBI = [
   ["BIPOC", "Race and ethnicity", ["Black or African American", "African or Afro-Caribbean", "Afro-Latinx", "Latinx or Hispanic", "Indigenous, Native American, or Alaska Native", "First Nations, Métis, or Inuit", "East Asian", "South Asian", "Southeast Asian", "Middle Eastern or North African", "Native Hawaiian or Pacific Islander", "Multiracial", "White"]],
   ["LGBTQ+", "LGBTQ+", ["Lesbian", "Gay", "Bisexual", "Pansexual", "Queer", "Transgender", "Nonbinary or genderqueer", "Two-Spirit", "Asexual or aromantic", "Intersex", "Questioning"]],
   ["Disability", "Disability", ["Disabled", "Chronically ill", "Neurodivergent", "Deaf or hard of hearing", "Blind or low vision"]]
  ];
  var PBE = {
   network: "We couldn't reach StoryCraft. Check your connection and try again.",
   server: "Something went wrong on our side. Try again in a minute.",
   bad_email: "Enter a valid email address.",
   too_many_codes: "You've asked for several codes in the last hour. Wait a little, then try again.",
   email_failed: "We couldn't send the email just now. Try again in a minute, or write to pitch@storycraftacademy.org.",
   code_expired: "That code has expired. Send yourself a new one.",
   too_many_tries: "Too many tries with that code. Send yourself a new one.",
   applications_closed: "Applications for this Pitch Day aren't open.",
   already_decided: "We've already reviewed your application for this Pitch Day. Sign in to My Pitch Days to see it.",
   name_required: "Add your name.",
   book_required: "Add your book's title and genre.",
   agents_required: "Choose at least one agent you'd like to pitch.",
   blurb_short: "Add a little more to your logline. It needs 15 words.",
   manuscript_required: "Tell us where your manuscript is.",
   perspective_short: "Tell us a little more here. This answer needs 30 words.",
   experience_short: "Tell us a little more here. This answer needs 30 words.",
   cost_required: "Tell us whether the cost would keep you from pitching.",
   no_ai_required: "Check the box about your own writing."
  };

  function PBS() { // the My Pitch Days sign-in on this device
   try {
    var s = JSON.parse(localStorage.getItem("mpd-session-v1") || "null");
    return s && s.token && new Date(s.exp) > new Date() ? s : null
   } catch (x) {
    return null
   }
  }

  function PBO() { // Pitch Days taking applications now
   return EV.filter(function(e) {
    return LV.events[e.id] && LV.events[e.id].scholarship_open
   })
  }

  function PBD(id) {
   var e = LV.events[id];
   return e && e.scholarship_closes_at ? new Date(new Date(e.scholarship_closes_at).getTime() - 6e4).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "America/Los_Angeles"
   }) : ""
  }

  function PBA(action, body) {
   body.action = action, LV.test && (body.test = LV.test);
   return fetch(LV.api.replace(/pitch-day$/, "scholarships"), {
    method: "POST",
    headers: {
     "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
   }).then(function(r) {
    return r.json().catch(function() {
     return {
      ok: !1,
      error: "server"
     }
    })
   }).catch(function() {
    return {
     ok: !1,
     error: "network"
    }
   })
  }

  // Saves an email to a Pitch Day's "tell me" list, or to one agent's waitlist.
  function PBW(ev, agent, what) {
   var em = h("spd-wait-email").value.trim(),
    b = h("spd-wait-go"),
    was = b.textContent;
   if (!/^\S+@\S+\.\S+$/.test(em)) return void A("Enter a valid email");
   b.disabled = !0, b.textContent = "Saving…";
   PBA("interest", {
    email: em,
    event: ev,
    agent: agent
   }).then(function(d) {
    if (!d.ok) return b.disabled = !1, b.textContent = was, void A("too_many" === d.error ? "Too many tries. Wait a little, then try again." : PBE[d.error] || PBE.server);
    h("spd-m-wait-body").innerHTML = '<p class="spd-serif" style="font-size:26px">You\'re on the list.</p><p>We\'ll email <b>' + T(em) + "</b> " + T(what) + ".</p>"
   })
  }

  function PB() {
   var box = h("spd-m-pb-body"),
    evs = PBO(),
    picks = [],
    busy = !1;
   if (h("spd-pb-form") && evs.length) return B("spd-m-pb"); // keep what they've typed
   var intro = '<p>Any writer can apply for a free scholarship pitch. We especially encourage applications from writers whose voices are underrepresented in publishing, such as BIPOC, LGBTQ+, and disabled writers. Each Pitch Day has 10 slots available, one for each chosen applicant.</p>';
   if (!evs.length) {
    box.innerHTML = intro + '<p><b>Applications aren\'t open right now.</b> Questions? Write to <a href="mailto:pitch@storycraftacademy.org">pitch@storycraftacademy.org</a>.</p>';
    return B("spd-m-pb")
   }
   var start = evs.some(function(e) {
    return e.id === l.date
   }) ? l.date : evs[0].id;
   var group = function(g) {
    return '<fieldset class="spd-pbf"><legend>' + T(g[1]) + '</legend><p class="spd-hint">Choose any that apply.</p><div class="spd-idgrid">' + g[2].map(function(e) {
     return '<label><input type="checkbox" data-spd-pbid="' + T(e) + '" data-g="' + T(g[0]) + '"><span>' + T(e) + "</span></label>"
    }).join("") + '</div><input class="spd-field" maxlength="120" data-spd-pbother="' + T(g[0]) + '" aria-label="' + T(g[1]) + ': another identity" placeholder="Another identity, in your own words" style="margin-top:6px"></fieldset>'
   };
   var f = function(id, label, attrs) {
    return '<label class="spd-ql" for="spd-pb-' + id + '">' + label + '</label><input id="spd-pb-' + id + '" class="spd-field" ' + (attrs || "") + ">"
   };
   var sess = PBS();
   box.innerHTML = '<div id="spd-pb-form">' + intro + '<p>Our team reads every complete application, decides based on the answers you give, and emails you either way. If you\'re chosen, you get a free pitch credit. You use it in My Pitch Days to choose your agent and time, on either day, first come, first served.</p>' +
    f("name", "Name", 'autocomplete="name" maxlength="120"') +
    f("email", "Email", 'type="email" autocomplete="email" placeholder="you@example.com" value="' + T(sess && sess.email || "") + '"') +
    '<label class="spd-ql" for="spd-pb-ev">Pitch Day</label><select id="spd-pb-ev" class="spd-field">' + evs.map(function(e) {
     return '<option value="' + e.id + '"' + (e.id === start ? " selected" : "") + ">" + T(ER(e.id)) + ", " + D(e.days[0]).getUTCFullYear() + "</option>"
    }).join("") + '</select><p class="spd-hint" id="spd-pb-by" style="font-size:13px;color:var(--muted);margin:2px 0 0!important"></p>' +
    '<fieldset class="spd-pbf" id="spd-pb-agf"><legend>Which agents would you like to pitch?</legend><p class="spd-hint">Tap them in order, first choice first. Tap again to remove one.</p><div id="spd-pb-ags"></div></fieldset>' +
    f("title", "Your book's title", 'maxlength="200"') + f("genre", "Genre and age category", 'maxlength="120" placeholder="Adult romantic fantasy"') + f("words", "Word count, or your best guess so far", 'inputmode="numeric" maxlength="12"') +
    '<label class="spd-ql" for="spd-pb-blurb">Your logline</label><textarea id="spd-pb-blurb" class="spd-field" rows="4" maxlength="2000" placeholder="One or two sentences: who your book is about, what they want, and what stands in the way."></textarea><p class="spd-pbn" id="spd-pb-blurb-c" aria-live="polite"></p><fieldset class="spd-pbf"><legend>Where is your manuscript?</legend><div class="spd-idgrid" style="grid-template-columns:1fr"><label><input type="radio" name="spd-pb-ms" value="complete"><span>My manuscript is complete</span></label><label><input type="radio" name="spd-pb-ms" value="beginner"><span>I\'m a true beginner: my manuscript isn\'t finished, or I\'ve never pitched before</span></label></div></fieldset><label class="spd-ql" for="spd-pb-persp" style="margin-top:16px">What perspective does your book bring that publishing hasn\'t heard enough of?</label><textarea id="spd-pb-persp" class="spd-field" rows="4" maxlength="3000" placeholder="A few sentences."></textarea><p class="spd-pbn" id="spd-pb-persp-c" aria-live="polite"></p><label class="spd-ql" for="spd-pb-exp" style="margin-top:16px">What experience do you bring to this story?</label><textarea id="spd-pb-exp" class="spd-field" rows="4" maxlength="3000" placeholder="Anything from your life, work, or research that shapes this book. A few sentences."></textarea><p class="spd-pbn" id="spd-pb-exp-c" aria-live="polite"></p><fieldset class="spd-pbf"><legend>Would the cost keep you from pitching?</legend><div class="spd-idgrid" style="grid-template-columns:1fr"><label><input type="radio" name="spd-pb-cost" value="yes"><span>Yes, I couldn\'t pitch without a scholarship</span></label><label><input type="radio" name="spd-pb-cost" value="stretch"><span>It would be a stretch</span></label><label><input type="radio" name="spd-pb-cost" value="no"><span>No, I could pay for a pitch</span></label></div></fieldset><div class="spd-pbopt"><b>How you identify (optional)</b>We use these answers only as data on who our scholarships reach. They <b style="display:inline">won\'t be part of the final decision</b>, and the people reviewing your application don\'t see them. We decide based on the answers you gave above.</div>' + PBI.map(group).join("") +
    '<p class="spd-pbpriv">Your application stays with the StoryCraft team. Agents never see it.</p><label class="spd-chk spd-chk-top"><input type="checkbox" id="spd-pb-ai"><span>My pitch and pages are my own writing, not AI-generated.</span></label><p class="spd-pberr" id="spd-pb-err" role="alert"></p><button class="spd-btn spd-btn-gold" type="button" id="spd-pb-go">Send my application</button></div>' +
    '<div id="spd-pb-code" hidden><p class="spd-serif" style="font-size:26px">One last step</p><p>We emailed a 6-digit code to <b id="spd-pb-to"></b>. Enter it to send your application. It works for 10 minutes; it comes from pitch@storycraftacademy.org, so check spam if you don\'t see it.</p>' + f("otp", "6-digit code", 'inputmode="numeric" autocomplete="one-time-code" maxlength="7" style="display:block;font-size:24px;letter-spacing:6px;max-width:220px"') +
    '<p class="spd-pberr" id="spd-pb-err2" role="alert"></p><button class="spd-btn spd-btn-gold" type="button" id="spd-pb-verify">Send my application</button><p style="margin-top:14px"><button type="button" class="spd-pblink" id="spd-pb-again">Send a new code</button> &nbsp;·&nbsp; <button type="button" class="spd-pblink" id="spd-pb-back">Back to my application</button></p></div>';
   B("spd-m-pb");

   var V = function(id) {
     return h("spd-pb-" + id).value.trim()
    },
    words = function(t) {
     return t ? t.split(/\s+/).length : 0
    },
    checked = function(n) {
     var x = box.querySelector('[name="spd-pb-' + n + '"]:checked');
     return x ? x.value : ""
    },
    err = function(t, focus, two) {
     h(two ? "spd-pb-err2" : "spd-pb-err").textContent = t || "";
     var x = focus && h("spd-pb-" + focus),
      old = box.querySelector(".spd-pbnear");
     old && old.parentNode.removeChild(old);
     if (x && t && !two) { // the same message right under the box that needs fixing
      var near = document.createElement("p"),
       after = h("spd-pb-" + focus + "-c") || x.closest("label.spd-chk") || x;
      near.className = "spd-pberr spd-pbnear", near.textContent = t, after.parentNode.insertBefore(near, after.nextSibling), h("spd-pb-err").textContent = ""
     }
     x && (x.focus(), x.scrollIntoView({
      behavior: "smooth",
      block: "center"
     }));
     return !1
    },
    text = function(d) {
     return "wrong_code" === d.error ? "That code doesn't match." + (d.tries_left > 0 ? " Try again." : " Send yourself a new one.") : PBE[d.error] || PBE.server
    },
    label = function(b, on, t) {
     busy = on, b.disabled = on, b.textContent = t
    };

   function count() {
    [
     ["blurb", 15],
     ["persp", 30],
     ["exp", 30]
    ].forEach(function(c) {
     var n = words(V(c[0])),
      el = h("spd-pb-" + c[0] + "-c");
     el.textContent = n >= c[1] ? "✓ " + n + " words" : n + "/" + c[1] + " words", el.style.color = n >= c[1] ? "#18656E" : ""
    })
   }
   count(), h("spd-pb-blurb").oninput = h("spd-pb-persp").oninput = h("spd-pb-exp").oninput = count;

   function agents() {
    h("spd-pb-by").textContent = "Apply by " + PBD(h("spd-pb-ev").value) + ".";
    var seen = {},
     list = q(h("spd-pb-ev").value).filter(function(x) {
      var k = x.slug || x.id;
      return !seen[k] && (seen[k] = 1)
     });
    picks = picks.filter(function(p) {
     return seen[p]
    });
    h("spd-pb-agf").hidden = !list.length; // agents may not be announced yet
    h("spd-pb-ags").innerHTML = '<div class="spd-pbag">' + list.map(function(x) {
     var k = x.slug || x.id,
      n = picks.indexOf(k);
     return '<button type="button" class="spd-pbpick" data-spd-pbag="' + T(k) + '" aria-pressed="' + (n > -1) + '"><i>' + (n > -1 ? n + 1 : "") + "</i><span>" + T(x.name) + "<small>" + T(x.agency) + (x.beginner ? " · enjoys true beginners" : "") + "</small></span></button>"
    }).join("") + "</div>"
   }
   agents(), h("spd-pb-ev").onchange = agents;
   h("spd-pb-ags").onclick = function(e) {
    var b = e.target.closest("[data-spd-pbag]");
    if (!b) return;
    var k = b.getAttribute("data-spd-pbag"),
     n = picks.indexOf(k);
    n > -1 ? picks.splice(n, 1) : picks.push(k), agents();
    [].forEach.call(box.querySelectorAll("[data-spd-pbag]"), function(x) {
     x.getAttribute("data-spd-pbag") === k && x.focus()
    })
   };

   function who() {
    var o = {};
    [].forEach.call(box.querySelectorAll("[data-spd-pbid]:checked"), function(x) {
     var g = x.getAttribute("data-g");
     (o[g] = o[g] || []).push(x.getAttribute("data-spd-pbid"))
    });
    [].forEach.call(box.querySelectorAll("[data-spd-pbother]"), function(x) {
     var g = x.getAttribute("data-spd-pbother"),
      v = x.value.trim();
     v && (o[g] = o[g] || []).push(v)
    });
    return o
   }

   function problem() {
    return V("name").length < 2 ? err(PBE.name_required, "name") : !/^\S+@\S+\.\S+$/.test(V("email")) ? err(PBE.bad_email, "email") : box.querySelector("[data-spd-pbag]") && !picks.length ? err(PBE.agents_required) : !V("title") ? err(PBE.book_required, "title") : !V("genre") ? err(PBE.book_required, "genre") : words(V("blurb")) < 15 ? err(PBE.blurb_short, "blurb") : !checked("ms") ? err(PBE.manuscript_required) : words(V("persp")) < 30 ? err(PBE.perspective_short, "persp") : words(V("exp")) < 30 ? err(PBE.experience_short, "exp") : !checked("cost") ? err(PBE.cost_required) : !h("spd-pb-ai").checked ? err(PBE.no_ai_required, "ai") : (err(""), !0)
   }

   function form(on) {
    h("spd-pb-form").hidden = !on, h("spd-pb-code").hidden = on
   }

   function send(token, done) {
    PBA("apply", {
     token: token,
     app: {
      event: h("spd-pb-ev").value,
      name: V("name"),
      title: V("title"),
      genre: V("genre"),
      words: V("words"),
      manuscript: checked("ms"),
      blurb: V("blurb"),
      perspective: V("persp"),
      experience: V("exp"),
      cost: checked("cost"),
      agents: picks,
      no_ai: h("spd-pb-ai").checked
     },
     identity: who()
    }).then(function(d) {
     if ("signed_out" === d.error) return done(), code();
     if (!d.ok) return done(), form(!0), err(text(d));
     var to = V("email");
     box.innerHTML = '<p class="spd-serif" style="font-size:26px">' + (d.updated ? "Application updated." : "Application received.") + "</p><p>Our team reads every application, and we'll email <b>" + T(to) + '</b> either way. You can see where yours stands any time in <a href="/my-pitch-days' + LTQ("?") + '">My Pitch Days</a>. Need to change something before we review it? Send the form again and it replaces this one.</p>'
    })
   }

   function code() {
    var b = h("spd-pb-go");
    label(b, !0, "Sending your code…");
    PBA("request_code", {
     email: V("email").toLowerCase(),
     event: h("spd-pb-ev").value
    }).then(function(d) {
     label(b, !1, "Send my application");
     if (!d.ok) return form(!0), err(text(d));
     h("spd-pb-to").textContent = V("email"), h("spd-pb-otp").value = "", err("", "", !0), form(!1), h("spd-pb-otp").focus()
    })
   }
   h("spd-pb-go").onclick = function() {
    if (busy || !problem()) return;
    var s = PBS(),
     b = h("spd-pb-go");
    if (!s || String(s.email).toLowerCase() !== V("email").toLowerCase()) return code();
    label(b, !0, "Sending…"), send(s.token, function() {
     label(b, !1, "Send my application")
    })
   };
   h("spd-pb-again").onclick = function() {
    busy || code()
   };
   h("spd-pb-back").onclick = function() {
    form(!0)
   };
   h("spd-pb-verify").onclick = function() {
    var c = V("otp").replace(/\D/g, ""),
     b = h("spd-pb-verify");
    if (busy) return;
    if (6 !== c.length) return err("Enter the 6 digits from the email.", "otp", !0);
    label(b, !0, "Sending…");
    PBA("verify_code", {
     email: V("email").toLowerCase(),
     code: c
    }).then(function(d) {
     if (!d.ok) return label(b, !1, "Send my application"), err(text(d), "otp", !0);
     try {
      localStorage.setItem("mpd-session-v1", JSON.stringify({
       token: d.token,
       exp: d.expires_at,
       email: V("email").toLowerCase()
      }))
     } catch (x) {}
     send(d.token, function() {
      label(b, !1, "Send my application")
     })
    })
   }
  }
 }();
