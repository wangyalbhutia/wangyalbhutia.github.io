# Wangyal Dorjee Bhutia — Portfolio

Personal portfolio of **Wangyal Dorjee Bhutia** — Data Analyst | Python, SQL & Business Analytics.
Built from my final résumé: skills, 3 internships (Sclaria, Capabl India, NIELIT Gangtok),
3 projects (FinSight AI, Recruiter AI Agent, Online Voting System), education and certifications.

**Live demo of FinSight AI:** https://finsight-ai-wangzz.vercel.app
**LinkedIn:** https://www.linkedin.com/in/wangyal-bhutia-9477762b8/
**GitHub:** https://github.com/wangyalbhutia

## Features
- Dark / light theme toggle (remembers your choice)
- Animated stats, typing headline, scroll-reveal sections
- Interactive FinSight AI chart (19.1s → 240ms dashboard speedup, with replay)
- Project filter tabs (Data Analytics / AI / Web-Blockchain)
- Live skill search, copy-email button, contact form (opens your email app)
- Fully responsive, no frameworks or build step — plain HTML, CSS, JavaScript
- Downloadable résumé PDF in `assets/`

## Run locally
Just open `index.html` in a browser, or:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## 🚀 Push to GitHub & publish (one time, ~5 minutes)

> Recommended repo name: **`wangyalbhutia.github.io`** — GitHub then serves it free at
> **https://wangyalbhutia.github.io** — the cleanest possible link for LinkedIn and your résumé.

1. On GitHub, create a new **public** repository named exactly `wangyalbhutia.github.io`
   (do NOT tick "Add a README").
2. Unzip this portfolio folder, open a terminal inside it, and run:
   ```bash
   git init
   git add .
   git commit -m "Add personal portfolio"
   git branch -M main
   git remote add origin https://github.com/wangyalbhutia/wangyalbhutia.github.io.git
   git push -u origin main
   ```
3. On GitHub go to the repo → **Settings → Pages**. Under "Build and deployment",
   Source = **Deploy from a branch**, Branch = **main**, folder = **/ (root)**. Save.
4. Wait 1–2 minutes, then open **https://wangyalbhutia.github.io** — your portfolio is live. 🎉

To update later: edit the files, then `git add . && git commit -m "Update" && git push`.

### Alternative: Vercel
Import the same GitHub repo at vercel.com → Deploy. No settings needed (static site).

---

## 💼 Add it to LinkedIn

1. **Featured section (most visible):** Profile → **Add profile section → Recommended → Add featured**
   → **Add a link** → paste `https://wangyalbhutia.github.io`
   - Title: `My Portfolio — Data Analyst | Python, SQL & Business Analytics`
   - Description: `FinSight AI and my data projects: 463 transactions analysed, 6 subscriptions detected, dashboard sped up from 19.1s to 240ms.`
2. **Contact info:** Profile → **Contact info** (pencil) → Website → add the same URL, type = Portfolio.
3. **Headline suggestion:**
   `Data Analyst | Python, SQL & Business Analytics | FinSight AI | B.E. CSE '27`
4. **About suggestion:**
   > Final-year B.E. CSE student (2027) focused on Data Analytics with Python and SQL. I built and deployed FinSight AI, a personal financial analytics dashboard that analysed 463 real transactions, detected 6 subscriptions worth ₹5,166/month, flagged 3/3 test anomalies, and sped up dashboard queries from 19.1s to 240ms using SQL aggregations. Internships at Sclaria, Capabl India and NIELIT Gangtok. Seeking an entry-level Data Analyst role. Portfolio: https://wangyalbhutia.github.io
5. **Also pin it on GitHub:** your profile → Customize your pins → pin the portfolio repo,
   and add the live URL in the repo's **About** (⚙️) → Website field.

## Files
```
index.html      — page content (all résumé details)
styles.css      — design, dark/light themes, animations
script.js       — interactions (filter, search, counters, chart…)
assets/         — downloadable résumé PDF
README.md       — this file
```
