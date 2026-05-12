# Om Sanatan AI

A culturally rich, dharma-inspired AI platform built with Next.js 14 App Router, `next-intl` for EN/HI bilingual support, and Tailwind CSS with custom Sanatana design tokens.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## Project Structure

```
app/
  [locale]/          # All pages under EN/HI locale routing (next-intl)
    page.tsx         # Homepage
    gathbandhan/     # Sanatan Gathbandhan matrimonial registration
    dharma/
    avatars/
    ...
components/
  NavBar.tsx         # Top nav with locale switcher + Gathbandhan link
  GathbandhanForm.tsx  # 7-step bilingual Hindu matrimonial form
  Hero.tsx           # Landing hero section
  ...
messages/
  en.json            # English translations
  hi.json            # Hindi translations
```

---

## Features

- **Bilingual (EN/HI)**: All content driven by `next-intl`. Switch languages from the navbar.
- **Sanatan Gathbandhan**: Full matrimonial registration form — 7 steps covering personal info, Gotra, Nakshatra, Rashi, Manglik status, Kuldevi, Lagna, Varna, Sampraday, Ishta Dev, spiritual practices, family background, horoscope upload, and more.
- **Voice AI**: Integrated Vapi-powered dharmic voice assistant (Gyana).
- **Admin panel**: `/admin` for content management.

---

## Deploy on Netlify

### Requirements

This project uses Next.js 14 App Router with server components and `next-intl` middleware. Netlify requires the **`@netlify/plugin-nextjs`** plugin to correctly handle:
- Server-rendered routes (`ƒ` dynamic routes)
- Next.js middleware (used by `next-intl` for locale detection)
- App Router edge/server functions

### Fix for Deployment Errors

The most common Netlify deployment failure is missing the Next.js plugin. The `netlify.toml` in this repo already includes the fix:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "20"
  NEXT_TELEMETRY_DISABLED = "1"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

And `package.json` includes the plugin as a devDependency:

```json
"devDependencies": {
  "@netlify/plugin-nextjs": "^5.x.x"
}
```

### Steps to Deploy on Netlify

1. Push repo to GitHub.
2. In Netlify → **Add new site** → **Import from Git** → select the repo.
3. Build settings are auto-detected from `netlify.toml` — no manual changes needed.
4. Set any optional environment variables (see below).
5. Deploy.

### Environment Variables

No environment variables are required for the public-facing website.

Optional variables for full functionality:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_VAPI_PUBLIC_KEY` | Live Vapi voice assistant public key |
| `NEXT_PUBLIC_VAPI_GYANA_ID` | Vapi assistant ID for Gyana voice agent |
| `ADMIN_PASSWORD` | Password for the `/admin` content API |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token for persisting admin edits |

Without these, the site runs in demo mode (voice assistant is silent, admin edits are in-memory only).

---

## Deploy on Vercel

The easiest deployment for Next.js. Zero config needed — just connect the GitHub repo on [vercel.com](https://vercel.com/new).

---

## Local Build Check

Before pushing, verify the build is clean:

```bash
npm run build
```

All routes should compile without TypeScript errors. The output should show `ƒ` (dynamic/server) routes for all `[locale]/*` paths.

---

## i18n Notes

- Translation files: `messages/en.json` and `messages/hi.json`
- Adding a new translatable string: add the key to **both** JSON files
- Arrays (dropdown options) use `t.raw('key')` in components
- Server components use `getTranslations` from `next-intl/server`; client components use `useTranslations`
