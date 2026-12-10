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
tools/set_domain.py     ← switches every URL to the real domain + writes CNAME
IMAGE-PROMPTS.md        ← copy-paste prompts for Gemini
robots.txt, sitemap.xml, llms.txt, site.webmanifest
```

## 1. Add the AI images
1. Open `IMAGE-PROMPTS.md` and generate the 10 images in Gemini.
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

## 3. Domain, business email and the estimate form

The site stays free on GitHub Pages. The only running cost is the domain.

| Piece | Service | Cost |
|---|---|---|
| Website hosting | GitHub Pages | free |
| Domain (e.g. `gkconstruction.com`) | Namecheap | about $10–15 the first year; renewals cost more, check before buying |
| Business email (e.g. `info@gkconstruction.com`) | Zoho Mail, Forever Free plan | free (up to 5 mailboxes, 5 GB each, web and Zoho Mail app only) |
| Form submissions to that inbox | Formspree, free plan | free up to a monthly submission cap (check the current limit on formspree.io) |

Prices and plan limits change. Check them on each site when you sign up.

### Step 1: Buy the domain (Namecheap)
1. Search for the name and buy it. A `.com` is best for a US business.
2. Turn on **auto-renew** and keep the free **domain privacy** on.
3. Ideally put it in the client's name, or at least their contact email. Whoever controls the domain controls the website and the email.
4. Turn on two-factor login.

### Step 2: Point the domain at GitHub Pages
In Namecheap: **Domain List → Manage → Advanced DNS**.
1. Delete Namecheap's default parking records (the `www` CNAME to `parkingpage.namecheap.com` and the `@` URL redirect).
2. Add these host records:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `rrjeti.github.io.` |

3. Switch the site to the domain:
   ```
   python3 tools/set_domain.py www.yourdomain.com
   ```
   This updates the canonical URL, social cards, structured data, sitemap, robots.txt and llms.txt, and writes the `CNAME` file. Then commit and push.
4. On GitHub, go to **Settings → Pages → Custom domain**, enter `www.yourdomain.com` and save.
5. Once the DNS check passes, tick **Enforce HTTPS**. The certificate can take up to an hour.
6. Optional but recommended: verify the domain under your GitHub account's **Settings → Pages**. This stops anyone else from claiming it.

The old `rrjeti.github.io/gk-construction` address redirects to the new domain automatically.

### Step 3: Business email (Zoho Mail)
1. Go to zoho.com/mail → **Pricing**, choose the **Forever Free** plan and sign up with the new domain.
   - If the free plan doesn't show up for your region, **Mail Lite** costs about $1 per user per month.
2. Zoho asks you to verify the domain with a **TXT** record. Add it in Namecheap's Advanced DNS (Host `@`, value as shown by Zoho).
3. Create the mailbox, e.g. `info@yourdomain.com`.
4. In Namecheap, set **Mail Settings** to **Custom MX** and add the records Zoho shows:
   - **MX:** `mx.zoho.com` (priority 10), `mx2.zoho.com` (20), `mx3.zoho.com` (50)
   - **SPF:** TXT `@` → `v=spf1 include:zohomail.com ~all`
   - **DKIM:** a TXT record with the selector and key generated in Zoho's admin panel (Email Authentication → DKIM)
   - **DMARC:** TXT `_dmarc` → `v=DMARC1; p=none; rua=mailto:info@yourdomain.com`

   Copy the exact values from Zoho's setup screen. Accounts on Zoho's EU data center use `zoho.eu` addresses instead of `zoho.com`.
5. The client logs in at mail.zoho.com or with the **Zoho Mail** phone app.
   - The free plan has no IMAP or POP, so it won't work in the iPhone Mail or Gmail apps.
   - Turn on two-factor login.

SPF, DKIM and DMARC are what keep the client's replies to customers out of spam folders. Don't skip them.

### Step 4: Estimate form → inbox (Formspree)
1. Sign up at formspree.io **with the new business email** and confirm the address.
2. Click **New form**, name it "Website estimate requests" and send submissions to that email.
3. Copy the form endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
4. In `index.html`, find `data-endpoint=""` and paste it in: `data-endpoint="https://formspree.io/f/abcdwxyz"`. Commit and push.
5. Send a test request from the live site and check that it arrives.

Each submission arrives with the subject "New estimate request from the website". The customer's email is set as Reply-To, so the client can just press Reply. The hidden `_gotcha` field and Formspree's spam filter block most bots.

Until an endpoint is set, the form opens a pre-filled **text message** to (815) 830-2569 instead. That only works on phones.

### Step 5: After launch
- **Google Search Console:** add the domain (verify with a TXT record in Namecheap) and submit `https://www.yourdomain.com/sitemap.xml`. Do the same in **Bing Webmaster Tools**; Bing also feeds ChatGPT search and Copilot.
- **Google Business Profile:** create or claim it with exactly the same name, phone numbers and website. For a local contractor this matters more than anything else on this list.
- **Email on the site:** once `info@` exists, it can be added to the contact section and the structured data.

## 4. Before launch: confirm with the client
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
- Animations use transform and opacity only
- Lighthouse (Dec 2026, local test): Performance 99 mobile / 100 desktop; Accessibility, Best Practices and SEO 100

## Editing tips
- **Colors:** top of `assets/css/styles.css` (`--yellow`, `--ink`, …)
- **Phone numbers:** search `815` and `779` in `index.html`
- **Text:** everything is plain HTML in `index.html`, section by section (comments mark each one)
