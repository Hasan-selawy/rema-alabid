# Rema Alabid: counseling practice website

Arabic RTL, mobile-first, single static page (no build step). Open `index.html` through any static server to preview.

## How contact works
- Every "احجز جلستك" button opens WhatsApp to +962 78 821 2661 with a message already written.
- Each service card opens WhatsApp with a question about that service.
- The request form (name, session type, place, preferred time, note) opens WhatsApp with everything filled in. Nothing is stored by the site; the visitor presses send in WhatsApp. Inside Instagram's in-app browser it opens in the same tab.

## Courses (الدورات)
All courses live in `courses.js`. To add one, copy a `{ ... }` block, paste it at the top of the list and edit it.

- `status`: `'open'` shows "التسجيل مفتوح", `'soon'` shows "قريبًا", `'done'` shows "انتهت". Change it by hand when a course opens or ends.
- `groupLink`: paste the course's WhatsApp group invite link (`https://chat.whatsapp.com/...`). "سجّل بالدورة" then opens the group. While it is empty, the button opens a WhatsApp message to Rema instead.
- `image`: optional poster in `assets/courses/`.
- While a course is `open`, a slim strip above the header links to it.
- Each course has its own shareable link: `<site address>/#<id>`, for example `/#hayat-bewaee` opens "حياة بوعي" directly (good for Instagram stories).

## Files
- `index.html`, `style.css`, `script.js`, `courses.js`
- `assets/rema-portrait.jpg` (hero), `assets/rema-with-cat.jpg` (about), `assets/rema-notebook.jpg` (course cover), `assets/courses/` (posters)

## Hosting
- Live on GitHub Pages: https://hasan-selawy.github.io/rema-alabid/ (repo `Hasan-selawy/rema-alabid`, branch `main`). Opens on every network we tried.
- To update the site: edit the files, then `git add -A && git commit -m "..." && git push`. GitHub republishes in about a minute.
- A custom domain can be added later in the repo's Settings, Pages.
- Also live on Vercel: https://rema-alabid.vercel.app (project `rema-alabid`). It opens on mobile data, but some home internet providers in Jordan reset connections to every `*.vercel.app` address. A custom domain pointed at Vercel avoids that. Redeploy with `npx vercel deploy --prod --name rema-alabid`.
- An unpublished Lovable copy also exists (free credits ran out).

## Still to confirm
- The WhatsApp group link for "حياة بوعي".
- Her title wording: the site now uses "مدربة وأخصائية إرشاد زواجي وأسري" from her course poster.
- The example topics on each service card ("الثقة بالنفس", "بداية الزواج"...) and the FAQ answers: she should read them once.
