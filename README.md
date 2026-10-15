# HSBSE site

A redesign of hsbsecommunity.com for the Harvard Society of Black Scientists and Engineers.
Next.js 16 static export, Tailwind v4, GSAP + ScrollTrigger, Lenis smooth scroll, Motion, Phosphor icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes a static site to out/
```

## Edit content

Everything the site says (board, programs, sponsors, links, mission) lives in `lib/content.ts`.
Photos are in `public/img/`. Swap a headshot by replacing the file with the same name.

## Host it

`out/` is plain HTML/CSS/JS. Upload it to GitHub Pages, Netlify, Cloudflare Pages, or GoDaddy file hosting
(GoDaddy Website Builder sites cannot host custom code; that needs a hosting plan or pointing the domain elsewhere).

## Notes

- The contact form opens the visitor's email app (static sites have no server). Swap in Formspree or a Google Form to collect messages directly.
- The ⌘K / Ctrl K quick-find searches pages, people, sponsors, and actions.
- The opening sequence plays once per browser session and is skipped for reduced-motion users.
- `npm run lint` runs oxlint with the anti-slop rules plus ESLint; a pre-commit hook enforces it.
