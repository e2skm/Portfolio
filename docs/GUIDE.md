# Portfolio guide: setup, custom URL and career tips

## 1. What changed (and why)

| Problem in the old site | Fix |
| --- | --- |
| Only 14 of 40 certificates were listed in `index.html` (22 AWS SimuLearn, both AWS Certified credentials and Praesignis were missing) | Certificates are now **auto-discovered** from `src/assets/certificates/`. All 39 certificate images show, plus a link to the Google badge PDF. Add a file and it appears. |
| Résumé button pointed to `Mr_I_Sekoma_Portfolio_Resume.pdf`, but the file is named `...Resume.docx.pdf` (broken link, and downloaded as `.docx`) | Renamed to `Itumeleng_Sekoma_Resume.pdf`; link and download name fixed |
| ~54 MB of assets (17 MB photo, 1–2 MB icons, 23 MB PDF) | Images converted to WebP, PDF compressed. Page images now ~3 MB; the largest PDF went 23 MB to 6.9 MB |
| Plain HTML/JS | React + Vite, component-based, data-driven |
| Fixed-width cards, a nav that overflowed on phones | Mobile-first layout, hamburger menu, tested at 320 / 390 / 820 / 1280 px with no horizontal scroll |
| Scrolling certificate marquee (hard to read, can't pause) | Featured AWS credentials + filterable grid + full-size viewer (keyboard accessible) |
| `mailto:` form that does not really work | Real form (Formspree) with mailto fallback and spam honeypot |
| No SEO / social preview | Meta tags, Open Graph image, JSON-LD, sitemap, robots.txt |
| Long wall-of-text project cards | Short summary + key results up front, your full write-up behind "Read the full case study" |

Content I edited. **Please read these and change anything that is not you:**
- About text: tightened, kept your story, removed "my first professional role" phrasing.
- Experience: turned your paragraphs into bullets using only facts you gave (no invented numbers).
- Education: taken from your résumé (Diploma in Informatics, TUT, completed October 2025).
- Telco project: your text said "$2.7$ trillion-dollar problem". That looks like a typo/LaTeX leftover and I could not verify the figure, so it now says "costly problem". Add a sourced number if you want one.
- Public phone number and `tel:` link removed from the footer (spam/scam risk). WhatsApp stays if you set it in `.env`.

## 2. One-time setup (Windows PowerShell)

### Important: understand the folder layout

The React project root is the folder containing `package.json`, `vite.config.js`,
`index.html`, `src/`, and `public/`. Run npm commands only from that folder.

Do not run `git rm` to clear your old portfolio before you have backed it up and
copied the replacement files. Do not extract the ZIP into a nested folder such as
`Portfolio\\portfolio-react\\...`.

### Safest migration from an existing local clone

1. Open PowerShell and go to the folder containing your current `Portfolio` folder:

```powershell
cd $HOME
```

2. Rename the existing folder as a backup. This preserves your local work and Git history:

```powershell
if (Test-Path .\\Portfolio) {
    Rename-Item .\\Portfolio ("Portfolio-backup-" + (Get-Date -Format "yyyyMMdd-HHmmss"))
}
```

3. Clone your GitHub repository into a clean folder:

```powershell
git clone https://github.com/e2skm/Portfolio.git
cd .\\Portfolio
```

4. Extract `portfolio-react.zip` using File Explorer. Copy **everything inside the ZIP**
   into `C:\\Users\\<your-user>\\Portfolio`, including hidden items such as
   `.github`, `.gitignore`, `.env`, `package.json`, and `package-lock.json`.
   Allow Windows to merge folders and replace files when prompted. Do not copy the
   outer ZIP file itself into the project.

5. Confirm that the important files are in the current directory:

```powershell
Get-ChildItem
Test-Path .\\package.json
Test-Path .\\src\\main.jsx
Test-Path .\\vite.config.js
```

All three `Test-Path` commands should return `True`.

6. Check your Node.js and npm versions:

```powershell
node --version
npm --version
```

Use Node.js 22.12 or newer (Node 22 LTS is recommended for this Vite setup).

7. Install dependencies and start the development server:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173/`.
Stop the server with `Ctrl+C`.

8. Test the production build:

```powershell
npm run build
npm run preview
```

A successful build creates a `dist` folder. Check the preview before deploying.

### Commit and push

First inspect the changes:

```powershell
git status
```

Configure Git's commit identity if you have not already done so. Use the email
address verified on your GitHub account:

```powershell
git config --global user.name "Itumeleng Sekoma"
git config --global user.email "YOUR_VERIFIED_GITHUB_EMAIL"
```

Then commit and push:

```powershell
git add -A
git commit -m "Rebuild portfolio with React and Vite"
git push origin main
```

If Git reports that the remote branch contains commits you do not have, stop and
inspect the message rather than forcing a push.

### GitHub Pages deployment

1. Open the `e2skm/Portfolio` repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for the deployment workflow to finish successfully.
5. Visit `https://e2skm.github.io/Portfolio/`.

The workflow in `.github/workflows/deploy.yml` runs `npm ci` and `npm run build`
when changes are pushed to `main`.

## 3. Custom URL

### Option A: free, clean URL (2 minutes)
Rename the repository to **`e2skm.github.io`** (Settings, General, Repository name). Your site becomes
`https://e2skm.github.io/`, with no `/Portfolio` on the end. Then set `VITE_SITE_URL=https://e2skm.github.io`
in `.env`, update the two URLs in `public/robots.txt` and `public/sitemap.xml`, and push.
Old links to `/Portfolio` will stop working, so update your LinkedIn, résumé and GitHub profile.

### Option B: your own domain, e.g. `itumelengsekoma.co.za` or `.dev`
1. Buy the domain from a registrar (prices vary; compare a few, `.co.za` is usually cheaper than `.com`).
   Choose something professional and short: your name is best.
2. **Add the domain in GitHub first** (GitHub warns that doing DNS first can let someone else claim your subdomain):
   repo **Settings, Pages, Custom domain**, type the domain, **Save**.
   Optional but recommended: verify it under your GitHub account **Settings, Pages, Add a domain**.
3. At your registrar's **DNS settings** add:

| Type | Host / Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `e2skm.github.io` |
| AAAA (optional, IPv6) | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

   Do **not** use wildcard (`*`) DNS records.
4. Wait for DNS (minutes to 24 h). In Pages settings tick **Enforce HTTPS** once it becomes available.
5. Change `VITE_SITE_URL` in `.env` to `https://yourdomain`, update `public/robots.txt` and `public/sitemap.xml`, push.
6. With a custom domain the app still works (it uses relative paths), nothing else to change.

A custom domain also gives you a matching email address later (e.g. `hello@yourdomain`), which looks more professional than Gmail.

## 4. Make the contact form work
1. Create a free form at https://formspree.io, copy the ID (the part after `/f/`).
2. Put it in `.env` as `VITE_FORMSPREE_ID=...`, push. Messages go to your inbox.
Without it, the form opens the visitor's email app with the message pre-filled.

## 5. Add or change content
- **New certificate:** drop the image into `src/assets/certificates/<folder>/` (use a new folder name + add it to `categories` in `src/data/certificates.js` for a new provider). Run `npm run check:certs`. To set a clean title or a "Verify" link, use `titleOverrides` / `links` in that file.
- **New project:** copy an object in `src/data/projects.js`, add a 720 px WebP to `src/assets/projects/`.
- **Colours:** change `--primary` in `src/styles/index.css`.

## 6. Tips to improve your odds of a full-time, well-paid tech job

**Résumé (most important, and currently the weakest link)**
- Your PDF is out of date: it lacks AWS Solutions Architect Associate, Cloud Practitioner, Google Data Analytics, Praesignis, projects 3–5 and React. Update it and keep it to 1–2 pages.
- **Remove your home street address** from the public résumé. Anyone can download it from your site. City + email + phone + LinkedIn is enough.
- Lead with results: "Cut X by Y%", "Analysed 540k transactions", "Improved churn detection 46%".
- Tailor the top summary and skills to each job ad (mirror its keywords for ATS filters).

**Positioning**
- Your strongest differentiator is **AWS SA Associate + data skills + real projects**. Aim at *Junior/Graduate Data Analyst, BI Analyst, Business Analyst, Data Engineer (junior), Cloud Support/Cloud Data roles*. Higher pay usually follows skills that map to cloud and data engineering (SQL, Python, AWS, pipelines), plus remote/international employers.
- Build **one cloud data project** that uses your certs: e.g. S3 → Glue → Athena → QuickSight (or Redshift), with an architecture diagram, cost notes and a README. This is the single best addition for higher-paying roles.
- Build one small **React project with a live demo** (e.g. an interactive dashboard on your data). It proves the React skill you now list.
- Certificates: recruiters value the 2 AWS credentials, Google Data Analytics and projects far more than 22 lab badges. That is why the AWS Certified pair is featured and the rest are tucked into a filter.

**GitHub / LinkedIn**
- Every project repo needs a README: problem, data source, approach, key result, screenshots, how to run. Pin your best 6 repos and add a profile README.
- Set the repo's **About, Website** field to your portfolio URL.
- LinkedIn: headline like "Data Analyst | AWS Certified Solutions Architect | SQL · Python · Power BI"; add the portfolio under **Featured** and **Contact info**; add certifications with their credential/verification links (add the same links to `src/data/certificates.js`).
- Public AWS credentials can usually be shared through Credly/AWS certification links, which carry more trust than an image.

**Job search**
- Apply to graduate programmes, learnerships and junior roles on LinkedIn, Pnet, CareerJunction and company career pages; use your Capaciti / ICEP contacts for referrals. A referral beats a cold application.
- Prepare: SQL (joins, window functions, CTEs), a 2-minute walkthrough of each project, 5 STAR stories (conflict, deadline, mistake, leadership, ambiguity).
- Keep a spreadsheet of applications and follow up after a week.

**Site hygiene**
- Run Chrome DevTools **Lighthouse** on the live site (aim for 90+ in all four categories).
- Submit your URL in Google Search Console and add the sitemap.
- Check the social preview by pasting your link into LinkedIn/WhatsApp.
- Test links every few months; keep the "Open to full-time opportunities" badge accurate (edit it in `src/components/Hero.jsx`).
- Optional privacy-friendly analytics (GoatCounter or Plausible) to see which projects get opened.
- Never commit passwords/API keys. Only public values belong in `.env` because the site is built from it.
