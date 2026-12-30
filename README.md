# Neev Savla — Portfolio

A recruiter-focused portfolio for Neev Savla, a Cyber Security Engineering undergraduate and software developer based in Mumbai.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS 4
- Static PDF credentials served from `public/certs`

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the portfolio.

## Project structure

```text
src/app/           Page, layout, styles, icon and share image
src/components/    The 3D world and command line
src/lib/graph.ts   Which skills wire to which work
src/lib/scene.ts   Three.js scene
src/lib/content.ts All text, projects, skills and credential links
public/            Résumé and certificates
```

To update the portfolio, edit `src/lib/content.ts`.
