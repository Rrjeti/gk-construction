# G.K Construction: Landing Page

Fast, static one-page website for **G.K Construction** (Chicago, IL). Plain HTML, CSS and JavaScript with no build step and no frameworks. It works on GitHub Pages, Netlify, Cloudflare Pages or any web host.

## Preview on your computer
Double-click `index.html` to open it in your browser.
(For a 100% accurate preview, run a local server from this folder: `python3 -m http.server` → open http://localhost:8000)

## Folder structure
```
index.html              ← the website
404.html                ← "page not found" page
assets/css/styles.css   ← all styles (colors live at the top in :root)
assets/js/main.js       ← animations, menu, accordion, form
assets/fonts/           ← self-hosted Plus Jakarta Sans (no Google Fonts request)
assets/brand/           ← logos, favicons, social share image (og-image.jpg)
images/                 ← website photos (placeholders until you add the AI images)
images/source/          ← drop your Gemini downloads here
tools/optimize_images.py← converts your Gemini images to optimized .webp
IMAGE-PROMPTS.md        ← copy-paste prompts for Gemini
robots.txt, sitemap.xml, llms.txt, site.webmanifest
```

## 1. Add the AI images
1. Open `IMAGE-PROMPTS.md` and generate the 11 images in Gemini.
2. Save them in `images/source/` named exactly `hero.png`, `about.png`, `service-flooring.png`, and so on.
3. Run:
   ```
   pip install pillow
   python3 tools/optimize_images.py
   ```
That's it. The site already points at those files.

## 2. Publish on GitHub Pages
1. Create a new **public** repository on GitHub (e.g. `gk-construction`).
2. Upload **everything inside this folder** to it (drag-and-drop on github.com → *Add file → Upload files*, or `git push`). `index.html` must be at the top level of the repo, and include the hidden `.nojekyll` file.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/gk-construction/`.

Command line version:
```
git init && git add . && git commit -m "G.K Construction website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/gk-construction.git
git push -u origin main
```

## 3. Set the real website address (important for SEO)
Search all files for `https://YOUR-DOMAIN.com` and replace it with the live address, e.g.
`https://gkconstruction.com` or `https://your-username.github.io/gk-construction`.
Files: `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt`.

**Custom domain:** add a file named `CNAME` containing just the domain (e.g. `www.gkconstruction.com`), set the domain in *Settings → Pages*, and point the domain's DNS to GitHub Pages.

## 4. Make the form send emails (2 minutes, free)
GitHub Pages can't send email by itself. Until you connect a service, the form opens a pre-written **text message** to (815) 830-2569 with everything the customer typed, so leads still reach the business.

To receive form submissions by email:
1. Create a free form at https://formspree.io and copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. In `index.html`, find `data-endpoint=""` and paste it in: `data-endpoint="https://formspree.io/f/abcdwxyz"`.

## 5. Before launch: confirm with the client
- **"+100 Projects completed"** in the About section is a placeholder. Change the number in `index.html` (`data-count="100"`) to the real figure, or remove the badge.
- If the business is **licensed / insured**, add it to the hero trust row. It's one of the strongest trust signals for US homeowners.
- If there's a business **email, street address or opening hours**, add them to the contact section and to the structured data in `<head>`.
- Once there are real **Google reviews**, a reviews section can be added. Never publish invented reviews; Google and the FTC penalize it.

## SEO & AI-search (GEO) features included
- Keyword-targeted title, meta description, headings and copy for Chicago and Illinois service searches
- Schema.org JSON-LD: `GeneralContractor` (services, phones, service area), `WebSite`, `FAQPage`
- FAQ written as direct question-and-answer pairs, which AI answer engines quote
- `llms.txt` summary for AI assistants; `robots.txt` explicitly allows AI search crawlers
- `sitemap.xml` with images, canonical URL, Open Graph and Twitter cards, social share image
- Click-to-call and click-to-text links everywhere, plus a sticky Call / Text bar on mobile

**After launch:** submit the sitemap in Google Search Console, and create or update the Google Business Profile with the same name, phone numbers and website (consistent NAP matters for local ranking).

## Performance
- No frameworks and no external requests: fonts, icons and scripts are all local
- Hero image preloaded with `fetchpriority="high"`; every other image lazy-loads with responsive `srcset`
- WebP images, width and height set on every image (no layout shift)
- Animations use transform and opacity only, and respect "reduce motion" settings

## Editing tips
- **Colors:** top of `assets/css/styles.css` (`--yellow`, `--ink`, …)
- **Phone numbers:** search `815` and `779` in `index.html`
- **Text:** everything is plain HTML in `index.html`, section by section (comments mark each one)
