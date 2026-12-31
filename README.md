# Karthik M — Portfolio

Personal portfolio of **Karthik M**, a final-year B.Tech Artificial Intelligence and Data Science student at Mepco Schlenk Engineering College, Sivakasi.

- Email: karthik230606@gmail.com
- LinkedIn: https://www.linkedin.com/in/karthik-m-24832b3b9
- GitHub: https://github.com/karthii2205
- Portfolio: [Visit My Portfolio](https://aiportfoliokarthii-kqgm.vercel.app)

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Features

- Animated neural-network hero background that reacts to the mouse
- Sections: About, Skills, Areas of Interest, Projects, Education, Certifications, Soft Skills, Languages, Resume, Contact
- Project filters and detail popups
- Command palette (**Ctrl/⌘ + K**)
- Responsive layout, keyboard support and reduced-motion support
- Contact form (email app by default, Resend optional)
- SEO metadata, social preview image, sitemap and robots file

## Requirements

Node.js 20 or newer, and npm.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Folder structure

```
.
├── app/
│   ├── api/contact/route.ts   # Contact form endpoint
│   ├── globals.css            # Global styles
│   ├── icon.svg               # Favicon
│   ├── layout.tsx             # Metadata and fonts
│   ├── not-found.tsx          # 404 page
│   ├── opengraph-image.tsx    # Social preview image
│   ├── page.tsx               # Section order
│   ├── robots.ts
│   └── sitemap.ts
├── components/                # One file per section or UI element
├── lib/
│   ├── data.ts                # All portfolio content — edit this
│   └── site.ts                # Site URL detection
├── public/
│   └── Karthik_M_Resume.pdf
├── .env.example
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## Updating content

Everything is in `lib/data.ts`.

**Add project repository links** by filling in `repo` for each project:

```ts
repo: "https://github.com/karthii2205/<repository-name>",
```

While `repo` is empty, the card shows "Repo link coming soon".

**Replace the resume** by overwriting `public/Karthik_M_Resume.pdf` with the same file name.

## Contact form

With no configuration, submitting the form opens the visitor's email app with the message filled in. Nothing is sent until they press send there.

To receive messages directly:

1. Create a free account at https://resend.com using karthik230606@gmail.com and create an API key.
2. Add these in Vercel (Settings → Environment Variables), or in `.env.local` for local use:

```
RESEND_API_KEY=your_key
CONTACT_TO_EMAIL=karthik230606@gmail.com
```

3. Redeploy.

The default sender (`onboarding@resend.dev`) can only deliver to your own Resend account email. To use `CONTACT_FROM_EMAIL`, verify a domain in Resend first.

The form has a hidden spam trap but no rate limiting.

## Upload to GitHub

Create an empty repository on GitHub (for example `portfolio`, without a README), then run this inside the project folder:

```bash
git init
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/karthii2205/portfolio.git
git push -u origin main
```

## Deploy on Vercel

1. Sign in at https://vercel.com with GitHub.
2. Choose **Add New → Project** and import the repository.
3. Keep the detected Next.js settings and click **Deploy**.

Each later `git push` to `main` redeploys automatically. Visitor analytics appear once you enable Web Analytics for the project in Vercel.
