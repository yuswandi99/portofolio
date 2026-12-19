# Andi Yuswandi — Portfolio

Personal portfolio website for **Andi Yuswandi**, Data Analyst & BNSP-certified Associate Data Scientist.

Built with **React 18**, **Vite**, and **Framer Motion**. It deploys to Vercel with no extra configuration.

## Features

- Dark and light theme toggle, saved in the browser
- Animated hero with a typewriter effect, a 3D tilting code card, a cursor spotlight, and count-up stats
- Scroll-spy navbar, scroll progress bar, and a back-to-top button
- Experience shown as tabs
- Projects with category filters and case-study modals that include animated charts
- Skill marquee, education timeline, and certifications
- Contact section with copy-to-clipboard email and a form that opens a pre-filled email
- Responsive layout, keyboard accessible, and honors `prefers-reduced-motion`

## Run locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Edit content

All text, links, projects, and skills live in **`src/data/portfolio.js`**. Edit that one file to update the site.

To replace the downloadable resume, put a new PDF at `public/cv/Andi-Yuswandi-CV.pdf`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel detects **Vite** automatically: the build command is `npm run build` and the output directory is `dist`.
4. Click **Deploy**.

Or deploy from the command line:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```
