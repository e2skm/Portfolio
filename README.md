# Itumeleng Sekoma – Portfolio

Personal portfolio built with **React + Vite**. Fully responsive (320 px phones to wide desktops),
light/dark theme, accessible (keyboard, screen-reader and reduced-motion friendly) and SEO-ready.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
npm run check:certs  # count certificate images that will be shown
```

## Where to edit things

| What                         | File                                   |
| ---------------------------- | -------------------------------------- |
| Name, links, résumé path     | `src/data/site.js`                     |
| Email / WhatsApp / site URL  | `.env`                                 |
| Projects                     | `src/data/projects.js`                 |
| Work experience & education  | `src/data/experience.js`               |
| Skills                       | `src/data/skills.js`                   |
| Certificates                 | drop images in `src/assets/certificates/<folder>/` |
| Certificate titles / order   | `src/data/certificates.js`             |
| Colours & spacing            | `src/styles/index.css` (`:root` variables) |
| PDFs (résumé, case studies)  | `public/documents/`                    |

Every image in `src/assets/certificates/**` is shown automatically — no code change needed.

## Deploy

Push to `main`; the GitHub Action in `.github/workflows/deploy.yml` builds and publishes to
GitHub Pages. See `docs/GUIDE.md` for one-time setup, custom domain and career tips.

## Windows setup notes

Run `npm install`, `npm run dev`, and `npm run build` from the project root
(the directory containing `package.json`). If PowerShell reports `package.json`
cannot be found, you are in the wrong directory or the ZIP contents were extracted
one folder too deep. See [`docs/GUIDE.md`](docs/GUIDE.md) for the safe migration
steps, Git configuration, and GitHub Pages deployment instructions.

The `.env` file contains public build-time settings. Do not put passwords, API
secrets, or private credentials in any `VITE_` variable: Vite exposes these values
to the browser. `VITE_FORMSPREE_ID` must contain only the Formspree form ID, not
a Google Forms URL. Leave the optional WhatsApp setting blank until the complete
international-format number is confirmed.
