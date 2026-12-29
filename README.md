# Neev Savla — Portfolio

An interactive 3D portfolio connecting projects, roles, credentials, and skills as a navigable network. Scroll to fly between sections, drag to explore the network, or use the command console at the bottom of the page.

## Stack

- Next.js App Router, React, and TypeScript
- Three.js for the interactive network
- Tailwind CSS 4 with custom styles
- Certificate documents served from `public/certs`

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

## Project structure

```text
src/app/                 App Router page, metadata, icon, and global styles
src/components/World.tsx Three.js canvas, command console, and interactions
src/lib/scene.ts         Three.js scene and camera behavior
src/lib/graph.ts         Nodes and links for the 3D project map
src/lib/content.ts       Portfolio content and credential links
public/certs/            Certificates and achievement documents
```

Edit `src/lib/content.ts` for portfolio copy and `src/lib/graph.ts` to change the spatial network.
