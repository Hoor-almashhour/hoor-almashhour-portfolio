# Full Stack Developer Portfolio

A terminal-inspired, single-page developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Supabase**.

Sections: Hero · Education (`education.log`) · Experience (`career.log`) · Skills & Tech Stack (`stack.config`) · Featured Projects (`featured/`) · All Projects (`deployments/`, filterable, with details dialogs) · Contact (`open_channel()`).

---

## Quick start

```bash
npm install
cp .env.example .env.local   # optional until you connect Supabase
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Development server                            |
| `npm run build`     | Production build                              |
| `npm start`         | Serve the production build                    |
| `npm run lint`      | ESLint                                        |
| `npm run typecheck` | TypeScript, no emit                           |
| `npm test`          | Unit tests (Vitest): validation, API logic    |
| `npm run test:e2e`  | Browser tests (Playwright) against a build    |

---

## Make it yours

All personal content lives in **`/content`**. You never need to touch components.

| File                    | Contains                                                          |
| ----------------------- | ----------------------------------------------------------------- |
| `content/site.ts`       | Name, role, intro, location, contact & social links, CV          |
| `content/profile.ts`    | Education, training, certifications                              |
| `content/experience.ts` | Work timeline (newest first)                                      |
| `content/projects.ts`   | Projects: details, features, screenshots, GitHub & demo links, `featured` flag |
| `content/stack.ts`      | Technologies grouped by layer                                     |
| `content/ar.ts`         | Arabic translation of the text above (links, tech, code shared)   |

**Languages.** The site is bilingual: English (default, LTR) and Arabic (RTL), switched instantly from the **EN | AR** control in the navbar and remembered in `localStorage`. When you edit content, update the matching text in `content/ar.ts`. Projects are matched by `slug`, stack groups by `id`, and lists by position. Anything you leave out falls back to English. Interface copy (buttons, labels, errors) lives in `lib/i18n/messages.ts`.

**Themes.** Dark (default) and light, toggled from the navbar and remembered in `localStorage`. An inline script applies the stored theme and language before first paint, so neither ever flashes. Colours are CSS tokens in `app/globals.css`: the `@theme` block holds the dark palette, `html[data-theme="light"]` the light one.

Honesty rules built in:

- Entries with `sample: true` show a visible **SAMPLE** badge. Remove the flag once an entry is real.
- Empty links (`github`, `live`, social channels, résumé) are **not rendered**, so there are no dead or fake links.
- `templateMode: true` shows a notice in the hero. Set it to `false` when you're done.

**Images**

- Portrait: put `public/profile.jpg` in place and set `portrait: "/profile.jpg"`.
- Project screenshots: put files in `public/projects/` and set `image: "/projects/name.png"` (16:10 works best). Without one, a generated preview is shown.

---

## Contact form backend

`POST /api/contact` (`app/api/contact/route.ts`) applies these checks in order:

1. **Same-origin check** (blocks cross-site posts), JSON-only, 10 KB body cap.
2. **Bot traps:** a hidden honeypot field and a minimum fill time. Bots get a generic `200` and nothing is stored.
3. **Validation** with a shared Zod schema (`lib/contact/schema.ts`), also used client-side.
4. **Rate limiting:** an in-memory burst limit (3 per 10 min per instance), plus a durable limit in the database (5 per hour per client).
5. **Storage** in Supabase with the server-only secret key. Raw IPs are never stored, only a salted SHA-256 hash.
6. **Optional email notification** via Resend. If it fails, the error is logged and the stored message is kept.

If Supabase is **not** configured, the API returns `503 not_configured`, and the form tells visitors their message was **not** sent. It never fakes success.

### Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/migrations/20261207000000_contact_messages.sql`, or use `supabase db push` with the Supabase CLI.
   - This creates `contact_messages` with RLS **enabled and no policies**, so the public `anon` and `authenticated` roles have no access.
3. Copy the **Project URL** and a **secret key** (Project Settings → API keys) into `.env.local` as `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Set `CONTACT_HASH_SALT` to a random string.
4. Restart the dev server and send a test message. It appears in **Table Editor → contact_messages**.

---

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, go to **Add New → Project** and import the repository. The framework is detected automatically.
3. Add the environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `CONTACT_HASH_SALT`).
4. Deploy, then submit the contact form once on the live site to confirm it works.

---

## Project structure

```
app/            layout (fonts, SEO), page, api/contact, sitemap, robots, OG image, icon
components/
  background/   binary rain canvas (shared by the intro and the page)
  layout/       navbar, language/theme controls, footer, social links, template notice
  sections/     hero, education, experience, projects, stack, contact
  ui/           section shell, terminal window, tags, buttons, typewriter, reveal
  …             hero/, projects/, backend/, contact/, experience/ feature parts
content/        ✏️ all editable data
lib/contact/    schema, rate limiter, framework-free service (unit tested)
lib/i18n/       interface copy (en/ar), useI18n hook, contact-error translation
lib/preferences.ts  theme + language stores and the pre-paint script
lib/server/     Supabase + Resend adapters (server-only)
supabase/       SQL migration
tests/          unit (Vitest) and e2e (Playwright + axe)
```

## Accessibility and performance

- Semantic landmarks, a skip link, `aria-current` on the active nav item, a focus-trapped mobile menu, and keyboard-operable tabs and filters.
- Every animation respects `prefers-reduced-motion`. The boot screen is pure CSS, so it can't hide content even without JavaScript.
- The page is prerendered as static HTML, and fonts are self-hosted via `next/font`. Arabic fonts (Cairo, IBM Plex Sans Arabic) are not preloaded, so English visitors never download them.
- The binary rain is one `<canvas>` of pre-rendered glyph sprites. It runs at up to 30 fps (60 on the short intro) and halves its frame rate on slow devices. It pauses in hidden tabs and under the intro, draws a single static frame for reduced motion, and never receives pointer events.
- Security headers are set (`X-Frame-Options`, `nosniff`, HSTS, `Referrer-Policy`, `Permissions-Policy`).
