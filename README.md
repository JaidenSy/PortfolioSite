# jaidensy.com

Marketing site for my web development work with local businesses.

## Editing the site

**All copy and content is in [`frontend/src/content.ts`](frontend/src/content.ts).**
Change a value there, rebuild, redeploy. You should not need to touch any
component to update the site.

Common edits:

| What | Where in `content.ts` |
|---|---|
| Email, phone, location, social links | `site` |
| Headline and subhead | `hero` |
| The three service cards | `services` |
| The three "how it works" steps | `process` |
| Client work | `work` — empty by default; the section hides itself when empty |
| About paragraphs and photo | `about` |

Page title, meta description, and link-preview (Open Graph) tags are in
`frontend/public/index.html`.

## Running it

```bash
cd frontend
npm install
npm start        # dev server on :3000
npm test         # runs the smoke test
npm run build    # production build into frontend/build
```

The site is fully static — no API, no database. `backend/` is an optional Go
static file server for the built output:

```bash
cd backend
go run .         # serves ../frontend/build on :8080
```

Any static host (Netlify, Vercel, Cloudflare Pages, S3) can serve
`frontend/build` directly without it.

## To do

- [ ] Replace the profile photo with a plain headshot (`frontend/public/images/`)
- [ ] Add a 1200×630 `public/images/og-card.png` for link previews
- [ ] Replace the default React favicon
- [ ] Add real client work to `work` in `content.ts`
- [ ] Fill in `site.location` and `site.phone`
