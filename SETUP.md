# ASI ROI Calculator — Setup & Deployment Guide

## 1. Install dependencies (run once)

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Opens at http://localhost:5173 — hot reloads as you edit files.

---

## 3. Set up Formspree (free lead capture)

1. Go to https://formspree.io and create a free account
2. Click **New Form**, name it "ASI Lead Capture"
3. Copy the form ID from the endpoint URL (e.g. `xyzabcde` from `https://formspree.io/f/xyzabcde`)
4. Open `src/components/LeadCapture.jsx`
5. Replace `YOUR_FORMSPREE_ID` on line 7 with your actual ID:
   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyzabcde'
   ```
6. Form submissions will now land in your Formspree dashboard and can be forwarded to your email.

---

## 4. Push to GitHub

```bash
# Navigate to this folder in Terminal, then:
git init
git add .
git commit -m "Initial commit: ASI ROI Calculator"
git branch -M main
git remote add origin https://github.com/ashlynhorvath-code/asi-roi-calculator.git
git push -u origin main
```

> Create the repo first at https://github.com/new — name it `asi-roi-calculator`, keep it public.

---

## 5. Deploy to Vercel (free)

1. Go to https://vercel.com and sign in with your GitHub account
2. Click **Add New Project**
3. Import `asi-roi-calculator` from your GitHub repos
4. Vercel auto-detects Vite — leave all settings as default
5. Click **Deploy**

Your site goes live at `https://asi-roi-calculator.vercel.app` in ~60 seconds.

Every future `git push` to `main` auto-deploys. No manual steps needed.

---

## 6. Optional: Custom domain

In Vercel → your project → **Domains**, add a custom domain (e.g. `roi.aisecureintegrators.com`).

---

## File structure

```
/
├── index.html                  # Entry HTML
├── package.json                # Dependencies
├── vite.config.js              # Vite build config
├── tailwind.config.js          # Tailwind theme
├── postcss.config.js           # PostCSS (required by Tailwind)
├── .gitignore
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Navbar + page composition + Footer
    ├── index.css               # Tailwind + global styles
    └── components/
        ├── Hero.jsx            # Hero section with stats
        ├── ROICalculator.jsx   # Interactive calculator + results
        └── LeadCapture.jsx     # Lead form (Formspree)
```

---

## Resume line

> "Designed and deployed an interactive AI ROI Calculator for SMB lead generation at AI Secure Integrators — built in React + Tailwind, integrated Formspree for live lead capture, and hosted on Vercel with GitHub CI/CD."
