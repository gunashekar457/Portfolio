# Guna Sekhar Reddy Bakka | Game Developer Portfolio

A production-ready portfolio website generated from the uploaded gameplay programmer resume. It uses Next.js, React, TypeScript, Tailwind CSS, Framer Motion, static export support, SEO metadata, project deep-dive pages, responsive navigation, animated UI, and public assets.

## Resume-Derived Content

Extracted from `Gameplay_Programmer_Resume.pdf`:

- Name: Guna Sekhar Reddy Bakka
- Title: Unity Developer | Gameplay Programmer | Game Developer
- Location: Guntur, Andhra Pradesh, India
- Contact: gunashekarbakka@gmail.com, (+91) 9390947760
- Skills: Unity, Unreal, C#, C++, Git, GitHub, Perforce, Jira, Scrum/Agile, gameplay systems, enemy AI, player mechanics, modular architecture
- Experience: Unity Developer Intern at Secernate Games Private Limited
- Projects: Greg the Frog and Shaperfolk
- Education: FutureGames and Backstage Pass Institute of Technology and Gaming

The PDF did not expose actual LinkedIn or GitHub URLs. Add them in `src/data/resume.ts` when available.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons
- Static export for GitHub Pages
- Vercel-ready configuration

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
```

Because `next.config.mjs` uses `output: "export"`, the static site is emitted to `out/`.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Keep the default build command:

```bash
npm run build
```

4. Optional environment variable:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deploy to GitHub Pages

This project includes `.github/workflows/deploy-github-pages.yml` for automatic GitHub Pages deployment from the `main` branch.

For a project page such as `https://username.github.io/repository-name/`, set:

```bash
NEXT_PUBLIC_BASE_PATH=/repository-name
NEXT_PUBLIC_SITE_URL=https://username.github.io/repository-name
npm run build
```

Deploy the generated `out/` folder to GitHub Pages.

## Customization

Edit `src/data/resume.ts` to update:

- LinkedIn, GitHub, and portfolio URLs
- Project repository links
- Skill levels
- Certifications
- Additional screenshots or videos

Project visuals are stored in `public/images/`, and the downloadable resume is stored in `public/resume/`.

## Quality Notes

- Responsive layout across mobile, tablet, and desktop
- Accessible labels, semantic sections, focus states, and reduced-motion handling
- SEO metadata, sitemap route, robots route, and JSON-LD profile data
- Recruiter-friendly dark gaming aesthetic with a light-mode toggle
