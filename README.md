# StoryCraft Academy course tools

One script that every StoryCraft course and recording loads. Change it here and every course picks up the change within about 10 minutes.

**Script address:** `https://storycraft-2026.github.io/course-tools/course.js`

## What it does

| Feature | What members see |
|---|---|
| Header | Same menu as the main site (Offerings and About Us dropdowns, Contact, account menu) plus a **Back to the Library** button. Links live in `CONFIG.nav` in `course.js` |
| Brand styling | Cormorant Garamond headings, Lato body text, StoryCraft teal and gold on every course page |
| Quiz answer box | Open-ended quiz questions get a six-line box instead of a one-line field |
| Quiz autosave | Unsent quiz answers are kept in that browser for 30 days and restored if the page reloads; cleared once the quiz is submitted |
| Video timestamps | A time like `12:40` at the start of a line in the lesson text, or `[12:40]` anywhere, becomes a link that jumps the video there |
| Video-end prompt (off) | Built but switched off: Kajabi already marks a video lesson complete when the video ends and counts down to the next lesson |
| Upcoming workshops | On recordings, a sidebar card lists the next three sessions from the Writing Workshops page (`/writing-workshops`) |
| Comment prompts | The comment box shows a reflection question instead of "Say Something..." |
| Link repair | Lesson links typed as `storycraftacademy.org/...` without `https://` are fixed |

## Adding timestamps to a recording

In the lesson text in Kajabi, start a line with the time:

```
0:00 – Welcome and introductions
12:40 – Pacing at the scene level
41:05 – Q&A
```

Clock times such as `9:00 am PT` are left alone.

## Adding the script to a new course

Kajabi admin → the course → **Customize** → **Settings** → **Custom code** (embedded scripts), then paste:

```html
<script src="https://storycraft-2026.github.io/course-tools/course.js" defer></script>
```

Also switch on **Settings → Community** for the course and pick the access group.

## Turning a feature off

Near the top of `course.js`, set the feature to `false` in `CONFIG`, for example `workshops: false`.

## Limits

- Runs in web browsers only. The Kajabi mobile app does not run custom code.
- Quiz drafts are saved per browser, so they don't follow someone to another device.
- Kajabi stores short-answer quiz responses on one line, so line breaks are saved as spaces.

## Pitch Day pages

The two Pitch Day landing pages load their page text and booking code from this repo, so edits don't have to be pasted into Kajabi.

| Page | Kajabi landing page | Script |
|---|---|---|
| Writer sales page `/pitch-days` | 2152414898 (theme 2168329814) | `https://storycraft-2026.github.io/course-tools/pitch-day/writers.js` |
| Agent sign-up `/pitch-days-agents` | 2152415226 (theme 2168331226) | `https://storycraft-2026.github.io/course-tools/pitch-day/agents.js` |
| Agent Portal `/pitch-days-agent-portal` | see below | `https://storycraft-2026.github.io/course-tools/pitch-day/portal.js` |

In Kajabi, each page keeps its stylesheet code block, plus an empty mount (`<div id="spd-mount"></div>`, `<div id="apd-mount"></div>` or `<div id="apo-mount"></div>`) and a `<script src>` tag pointing at the script above. The agent page also keeps its native Kajabi form block, which the script fills in and submits.

To change a page: edit `pitch-day/src/` (`*.html` is the page markup, `*.js` the behaviour), run `node pitch-day/build.js` (needs `npm i -g terser`), test, and push. Live pages pick up the change within about 10 minutes.

### Agent Portal

`/pitch-days-agent-portal` is where agents sign in (6-digit code emailed to the address they signed up with, 30 days per device) to edit their profile, photo and wishlist, set hours, pitch cap and options for each Pitch Day, and see their schedule and writer packets. It carries its own styles, so the Kajabi page only needs `<div id="apo-mount"></div>` and the script tag. It talks to the `agent-portal` Supabase function. The agent sign-up page also sends each new sign-up to that function, alongside the Kajabi form.

## Storymetrics pages (members only)

| Page | Kajabi landing page | Script |
|---|---|---|
| Beat Sheet Worksheet `/storymetrics-worksheet` | 2152464332 (theme 2168584677) | `https://storycraft-2026.github.io/course-tools/storymetrics/worksheet.js` |
| Master Reference `/storymetrics-reference` | 2152464335 (theme 2168584684) | `https://storycraft-2026.github.io/course-tools/storymetrics/reference.js` |

This repo is public, so it holds only the design and behaviour (`storymetrics/src/`: stylesheets and scripts). The Storymetrics text (acts, postures, beats, glossary) is not here. It sits in the members-only section of each Kajabi page as a few Custom Code blocks that define `window.SMX`; the script waits for that, adds its styles and draws the page. Non-members get the "Members only" section instead, so they never receive the text.

- **Design or feature change:** edit `storymetrics/src/`, run `node storymetrics/build.js`, test, push. Live within about 10 minutes. Nothing to change in Kajabi.
- **Text change:** the text lives only in Kajabi (the Reference uses the full set; the Worksheet uses a trimmed copy, so change both when shared text changes). Pull the page's blocks from the Kajabi theme, join the `data-smx-part` blocks in order to get the text file, edit it, then run `node storymetrics/kajabi-blocks.js ref data.js` (or `ws data.ws.js`) and paste the files from `storymetrics/.kajabi/` back into the page's Custom Code blocks in order. The last block holds the mount and the script tag. Never commit the text files here.

Each page's Kajabi section uses the "Permission Page" template: allowed offers are Novel Lab (2151540721, 2151540722) and the Storymetrics ghost offer (2151565975).

### Public beat sheet (lead magnet)

| Page | Kajabi landing page | Files |
|---|---|---|
| The Storymetrics Beat Sheet `/storymetrics-beat-sheet` | 2152464534 (theme 2168585627) | `storymetrics/sm-beat-sheet.css`, `storymetrics/sm-beat-sheet.js`, `storymetrics/storymetrics-beat-sheet.pdf` |

This page is public, so its text lives here in `storymetrics/public/` (`content.json` for the acts, postures, beat names and glossary, `page.js` for the page copy, FAQ and structured data). The text is written into the Kajabi page as plain HTML so search engines can read it; the stylesheet and script from this repo add the look, the icons, the four-act timeline, hover definitions, search, the Story Clock lightbox and the glossary filter.

It uses the Storymetrics brand from the Story Clock primer (navy and royal blue, antique gold, cream, crimson act titles; Mulish and Cormorant Garamond). It shows the four acts, the Status Quo and twelve Sectors with their postures, and the Story Clock. The beats are listed by name only, greyed out in a locked panel under each Sector: what each beat does and its prompt are taught in the Novel Lab and are deliberately not in this repo. `LINKS.unlock` in `page.js` sets where the locked panels point (the Novel Lab today; a Pro membership later).

- **Design or behaviour change:** edit `storymetrics/public/bs.css` or `bs.js`, run `node storymetrics/public/build.js`, push. Nothing to change in Kajabi.
- **Text change:** edit `content.json` or `page.js`, run the build, then paste the changed `storymetrics/.kajabi/bs_*.txt` blocks into the matching Custom Code blocks: section 1796900000001 takes `bs_top_*` then `bs_acts_*`, section 1796900000002 takes `bs_formIntro_00` above the form, section 1796900000003 takes `bs_bottom_*`, in file order. The first block loads the fonts and stylesheet; the last loads the script.
- **PDF:** `node storymetrics/public/pdf.js && python3 storymetrics/public/pdf.py` rebuilds `storymetrics-beat-sheet.pdf`: a five-page guide to the four acts and thirteen postures (with room to write), followed by the one-page Story Clock primer from `public/assets/`. Needs Playwright, Chrome and pypdf. Push and the emailed link serves the new version.
- **Sign-ups:** Kajabi form 2149806579 ("Storymetrics Beat Sheet PDF") sends people back to the page with `?sent=1`, which shows a download button. Automation 2235504 tags them "Lead: Storymetrics Beat Sheet" and emails the PDF link.

## Free class pages and emails

`free-class/` holds the page section, event emails and campaign emails for the free Foundations of Story class (`/free-class`). See `free-class/README.md` for how registration flows from the form to the Kajabi event and the Writers Collective.

## Start Here page `/collective`

| Page | Kajabi landing page | Script |
|---|---|---|
| Start Here `/collective` | 2151969046 (theme 2165548641) | `https://storycraft-2026.github.io/course-tools/collective/tour.js` |

The tappable app tour lives here. In Kajabi, code block `1791493600002_1` holds only `<div id="schMount"></div>` and the script tag. Code block `1791493600002_2` holds the in-app mode script (copy in `collective/src/app-mode.html`), which stays in Kajabi so the page hides the download section before it draws.

- **Change the tour's words, circles or screenshots:** edit the `STOPS` list (or `SPRITE`) in `collective/src/tour.js`. Screenshots live in `collective/app-tour-2026-12.jpg`: eight phone screens side by side, each 540 x 1092 (menu, General Chat, challenges, Course Library, Workshops, Free Tools, Tracker, Read & Critique), with other members' names, faces and posts blurred. A new strip with a different number of screens also needs `SCREENS` in `tour.js` and `background-size` in `tour.html` changed, or the markup and styles in `collective/src/tour.html`, run `node collective/build.js`, push. Live within about 10 minutes.
- **"More for your writing" cards** (Storymetrics, the Tracker, Read & Critique) are ordinary Kajabi text blocks in section 1791493600008; edit them in the page editor. The Storymetrics card mentions the Jan 12 free class, so update it after the class.
- **Certified Organic Storyteller badge** under the welcome text: code block `1791493600001_3` (copy in `collective/src/organic-badge.html`).
- **In-app mode:** open the page from inside the app as `/collective?app=1`. If you change `collective/src/app-mode.html`, paste it into code block `1791493600002_2` too.
