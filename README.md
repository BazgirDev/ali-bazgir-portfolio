# Ali Bazgir — Frontend Portfolio

A black-and-white claymorphism portfolio for Ali Bazgir, a junior frontend designer and developer. The site uses React, TypeScript, Vite, React Router, Tailwind CSS, GSAP, and Skiper UI's animated Crowd Canvas.

## Pages

- Home — delayed hero reveal and animated crowd canvas
- About — development path from C and Java through React
- Projects — Alef Academy bots and KeeshMaaT
- Right now — current books and learning focus
- Contact — GitHub, LinkedIn, and email

## Local development

```bash
pnpm install
pnpm start
```

Open the local address printed in the terminal, normally `http://127.0.0.1:5173/`.
The homepage intentionally waits three seconds before revealing the main text and menu.

Do not open `index.html` directly: this is a Vite application and must be served by the development or preview server.

Create and test a production build with:

```bash
pnpm build
pnpm preview
```

## Component attribution

The crowd canvas is based on [Skiper UI's Skiper 39](https://skiper-ui.com/v1/skiper39), inspired by a CodePen by Zadvorsky, with illustrations from [Open Peeps](https://www.openpeeps.com/). The component source was supplied with the project after the Shadcn registry endpoint timed out during installation.
