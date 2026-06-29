# Webby

Premium agency website for **Webby** — we build modern, custom websites for businesses worldwide, with a **free demo in 3–5 days**.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, React Three Fiber (3D), GSAP/Framer Motion, and Lenis smooth scroll. Contact leads are emailed via Resend; calls are booked via an embedded Cal.com widget.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables

See [.env.example](.env.example). For the contact form and booking to fully work in production:

| Variable | What it does | Where to get it |
| --- | --- | --- |
| `RESEND_API_KEY` | Sends contact-form leads to your inbox | [resend.com](https://resend.com) (free tier) |
| `CONTACT_FROM_EMAIL` | Verified "from" sender | Use `onboarding@resend.dev` for testing, then your own verified domain |
| `CONTACT_TO_EMAILS` | Where leads are delivered | Already set to the two Webby Gmail addresses |
| `NEXT_PUBLIC_CALCOM_LINK` | Your Cal.com event, e.g. `webby/intro-call` | [cal.com](https://cal.com) (free) |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO/sitemap | Your production domain |

> The site runs fine without these set — the contact form shows a friendly WhatsApp/email fallback, and the booking section falls back to WhatsApp + email. Wire the keys in before launch.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run start` — run the production build

## Editing content

- **Contact info, socials, nav, founder bio:** [`src/data/site.ts`](src/data/site.ts)
- **Portfolio projects:** [`src/data/projects.ts`](src/data/projects.ts)
- **Services / process steps:** [`src/data/services.ts`](src/data/services.ts)
- **FAQ:** [`src/data/faqs.ts`](src/data/faqs.ts)
- **Design tokens (colors, fonts, glass):** [`src/app/globals.css`](src/app/globals.css)

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com). Add the environment variables in the Vercel dashboard, then deploy. Security headers and CSP are configured in [`next.config.ts`](next.config.ts).
