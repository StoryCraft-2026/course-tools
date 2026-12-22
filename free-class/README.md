# Free class: The Foundations of Story (Jan 12, 2027)

Copies of the page code and email text behind the free Storymetrics class. Kajabi runs the live versions; these files are the record. If you change something in Kajabi, update the file here too.

## How registration works

1. Someone fills in the form on `/free-class` (Kajabi form 2149819682, Name and Email).
2. Automation 3283042 registers them for Kajabi event 2148851909, tags them "RSVP 2027-01-12 Foundations of Story" (2150516970), and grants the StoryCraft Writers Collective offer (2150615437) if they're not already a member. Granting the offer starts the Writers Collective Welcome sequence.
3. The form sends them back to `/free-class#registered`, which shows calendar links and the app download buttons.
4. Kajabi sends the event emails in `emails/`. The join link is Riverside's direct session link: `https://riverside.com/w/storycraft-academys-studio/the-foundations-of-story`. Riverside asks for a name and email at the door; there's no separate Riverside registration.

The Meta ads (campaign 52648805445619) point at `/free-class` with `utm_content` set to `a_map`, `b_acts` or `c_middle`.

## Files

| File | Where it lives in Kajabi |
|---|---|
| `free_class_foundations.liquid` | Landing page 2152500055 (`/free-class`), Nova theme 2168755708, custom section `free_class_foundations` |
| `emails/registration-confirmation.html` | Event 2148851909, email action 2149831143 (at registration) |
| `emails/reminder-3-days.html` | Event 2148851909, email action 2149831150 (3 days before) |
| `booking/schedule-block.html` | `/writing-workshops` page (2152081897, theme 2166391898), section 1793300000101, code block 1793300000101_0 |
| `campaign/*.html` | Novel Lab email broadcasts 1 to 4 (2159165529, 2159165537, 2159165520, 2159165538, 2159165539), all sent at 10:00 AM Mountain |

## Editing the page section

The section file is Liquid with Tailwind classes. Text marked `data-kjb-edit` can be changed in the Kajabi page editor. For layout changes, edit the file here, then paste it into the section in Kajabi (or ask Claude to write it with the Kajabi connector).
