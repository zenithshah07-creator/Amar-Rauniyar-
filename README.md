# Amar Rauniyar — Portfolio Website

A six-page portfolio site built with **Next.js 16 (App Router)**, **React 19**,
**TypeScript** and **Tailwind CSS v4**.

Pages: Home, About, Services, Experience, Education, Contact.

---

## Run it locally

```powershell
npm install
npm run dev
```

Open <http://localhost:3000>.

Other commands:

```powershell
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

Node.js 20.9+ is required (Node 24 is fine).

---

## Project structure

```
amar-rauniyar/
├── app/
│   ├── layout.tsx            # Fonts, metadata, header & footer
│   ├── globals.css           # Theme tokens (colours, fonts, buttons)
│   ├── page.tsx              # Home
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── experience/page.tsx
│   ├── education/page.tsx
│   ├── contact/page.tsx
│   ├── api/contact/route.ts  # Sends the form email via Resend
│   ├── not-found.tsx          # Friendly 404
│   ├── opengraph-image.tsx   # Social sharing preview
│   ├── sitemap.ts / robots.ts
│   └── icon.svg
├── components/               # Header, Footer, cards, form, buttons
├── content/site.ts           # ← ALL text and personal details live here
├── lib/files.ts              # Checks whether public/resume.pdf exists
└── public/                   # Put your photo and résumé PDF here
```

---

## Editing the site

**Everything the owner needs to change is in `content/site.ts`** — names, email,
phone, LinkedIn, job history, education, service descriptions. Edit that one
file and the whole site updates. Colours and fonts live in `app/globals.css`
under `@theme`.

### Add your photo

Save the photo as **`public/photos/amar.jpg`** (create the `photos` folder).
Until that file exists the home page shows a clearly marked placeholder
instead of a broken image. To use a different file name, change `photo` in
`content/site.ts`.

### Add your résumé

Save it as **`public/resume.pdf`**, then run `npm run build` again. Until the
file exists, every résumé button reads “Résumé coming soon” instead of
linking to a missing file.

### Set up the contact form

1. Create a free account at <https://resend.com> and verify your email.
2. In the Resend dashboard, create an API key.
3. Copy `.env.example` to `.env.local` and fill it in:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   ```
   RESEND_API_KEY=re_xxxxxxxxxxxx
   CONTACT_TO_EMAIL=you@example.com
   RESEND_FROM=Portfolio <onboarding@resend.dev>
   ```

4. Restart `npm run dev`.

`CONTACT_TO_EMAIL` is where messages arrive. If you leave it blank, the site
uses `site.email` from `content/site.ts`. `RESEND_FROM` must stay as
`onboarding@resend.dev` until you verify your own domain in Resend — that
address only sends to your own account, which is enough for testing.

**If the form is not configured, it says so** instead of pretending a message
was sent. Nothing is ever marked “sent” unless Resend confirmed it.

---

## Publish it

### Vercel (recommended — the form needs a server)

1. Push this folder to GitHub.
2. Go to <https://vercel.com> → **Add New Project** → import the repo.
3. Vercel detects Next.js. Leave the build settings as they are.
4. Add the three environment variables from `.env.example` in
   **Settings → Environment Variables**.
5. **Deploy**.

To use the domain `amarrauniyar.com`: add the domain in
**Settings → Domains**, then point the domain’s DNS at Vercel (Vercel prints
the exact records to add).

### Any other Node host

`npm run build` then `npm run start` — the app runs on Node. Make sure
`RESEND_API_KEY` is set in the host's environment.

A fully static host (GitHub Pages, plain S3) cannot run the contact form,
because the form sends email from the server.

---

## Placeholders still to fill

Nothing on the site is invented. These are marked in the page itself and all
live in `content/site.ts`:

| # | What | Where |
|---|---|---|
| 1 | Email address | `site.email` — used by the contact form and the copy button |
| 2 | Phone number (optional — delete `site.phone` to hide the row) | `site.phone` |
| 3 | LinkedIn URL (delete `site.linkedin` to hide the row) | `site.linkedin` |
| 4 | Professional photo | `public/photos/amar.jpg` |
| 5 | Résumé PDF | `public/resume.pdf` |
| 6 | Start and end years for both jobs | `experience[].period` |
| 7 | School name in Kathmandu | `experience[1].company` |
| 8 | 2–3 lines about each job | `experience[].points` |
| 9 | University and year for all four degrees | `education[].institution` / `.year` |
| 10 | Confirm the “How I can help” bullet points | `services[].help` |
| 11 | Confirm the job highlights on the Experience page | `experience[].points` |

Two wording notes:

- **LLB** is written as “Bachelor of Laws (LLB)”. If your certificate says
  “Bachelor of Legislative Law”, change it in `content/site.ts`.
- The domain `amarrauniyar.com` is set in `content/site.ts` (`site.url`) and
  used for the sitemap, robots file and social preview.

---

## Design notes

- **Colours and fonts** come straight from the design and live in
  `app/globals.css` as Tailwind v4 theme tokens. Headings use Fraunces (300),
  body text uses Source Sans 3 (400/600).
- One colour was added beyond the design palette: `--color-alert`
  (`#a13a2f`), used only for form error messages so failures are obvious.
- Animations are a short fade-and-rise on load plus hover states, and they are
  switched off automatically for visitors who prefer reduced motion.
- The site is keyboard accessible, has visible focus rings, labelled form
  fields with live error messages, a skip link, and works from 360px wide.

### If the design changes

The Figma file was not reachable when this was built (no shareable file link
was attached), so the layout follows the written specification rather than the
original frame. Send the Figma design URL — `figma.com/design/<fileKey>/...?node-id=123-456`
— and the styling can be matched to it frame by frame.
