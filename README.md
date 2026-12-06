# Rema Alabid: counseling practice website

Arabic RTL, mobile-first, single static page (no build step). Open `index.html` through any static server to preview.

## How contact works
- Every "احجزي جلستك" button opens WhatsApp to +962 78 821 2661 with a message already written.
- Each service card opens WhatsApp with a question about that service.
- The request form (name, session type, place, preferred time, note) opens WhatsApp with everything filled in. Nothing is stored by the site; the visitor presses send in WhatsApp. Inside Instagram's in-app browser it opens in the same tab.

## Courses (الدورات)
All courses live in `courses.js`. To add one, copy a `{ ... }` block, paste it at the top of the list and edit it.

- `status`: `'open'` shows "التسجيل مفتوح", `'soon'` shows "قريبًا", `'done'` shows "انتهت". Change it by hand when a course opens or ends.
- `groupLink`: paste the course's WhatsApp group invite link (`https://chat.whatsapp.com/...`). "سجّلي بالدورة" then opens the group. While it is empty, the button opens a WhatsApp message to Rema instead.
- `image`: optional poster in `assets/courses/`.
- While a course is `open`, a slim strip above the header links to it.
- Each course has its own shareable link: `<site address>/#<id>`, for example `/#hayat-bewaee` opens "حياة بوعي" directly (good for Instagram stories).

## Files
- `index.html`, `style.css`, `script.js`, `courses.js`
- `assets/rema-portrait.jpg` (hero), `assets/rema-notebook.jpg` (about), `assets/courses/` (posters)

## Hosting
- Live on Vercel, project `rema-alabid`: https://rema-alabid.vercel.app (Vercel login protection turned off so it is public).
- Some Jordanian networks block every `*.vercel.app` address. Add a custom domain in Vercel (Project, Settings, Domains) so visitors in Jordan can always open it.
- Redeploy after edits, from this folder: `npx vercel deploy --prod --name rema-alabid`
- A Lovable copy also exists (project "Rema Alabid"); it was not published because the free Lovable credits ran out.

## Still to confirm
- The WhatsApp group link for "حياة بوعي".
- Her title wording: the site now uses "مدربة وأخصائية إرشاد زواجي وأسري" from her course poster.
- The example topics on each service card ("الثقة بالنفس", "بداية الزواج"...) and the FAQ answers: she should read them once.
