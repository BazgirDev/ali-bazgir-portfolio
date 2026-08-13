# Ali Bazgir — Frontend Portfolio

A responsive personal portfolio built to present my development path, selected projects, current learning goals, and contact information. Its visual system combines a strict black-and-white palette with claymorphism, custom SVG iconography, and motion-led interaction design.

## Technical overview

### Core stack

- **React 19** — component-based user interface and reusable page structures.
- **TypeScript** — typed component props, navigation data, SVG definitions, and canvas objects.
- **Vite** — development server, hot module replacement, dependency handling, and optimized production builds.
- **React Router** — client-side routes for Home, About, Projects, Right Now, and Contact.
- **CSS and Tailwind CSS 4** — responsive layout, design tokens, claymorphism surfaces, animation states, and utility support.
- **GSAP** — timeline control for the animated crowd simulation.
- **HTML Canvas** — efficient rendering of more than one hundred independently moving illustrated characters.
- **Skiper UI 39** — the foundation for the homepage Crowd Canvas, adapted to this portfolio's visual direction and responsive behavior.
- **pnpm** — fast, reproducible package and dependency management.
- **Oxlint and TypeScript compiler** — linting and static validation before production builds.

## How the site was built

The application is organized as a single-page React experience with a persistent site shell and five routed pages. Shared elements such as branding, navigation, cards, page headings, project sections, books, and SVG icons are generated from reusable components and typed data.

The homepage deliberately separates animation layers:

1. The menu and headline remain hidden for three seconds, then enter using CSS opacity, blur, transform, and easing transitions.
2. The question mark uses an independent repeating keyframe sequence so it behaves as a distinct visual element.
3. The canvas animation slices a single Open Peeps sprite sheet into characters, gives each character an individual GSAP timeline, and continuously recycles characters as they walk across the viewport.

The navigation uses custom inline SVG drawings rather than emoji or an external icon package. Its dropdown combines transform-based opening motion with a staggered delay for each route. The hamburger SVG morphs into a close icon when the menu is open.

The visual system uses CSS custom properties for color and borders, responsive `clamp()` typography, layered inset and outer shadows for claymorphism, and media queries for mobile layouts. The site avoids horizontal overflow and adapts its project cards, timeline, book covers, and contact cards for narrow screens.

## Pages

- **Home** — delayed headline, animated question mark, Skiper crowd canvas, and navigation entry point.
- **About** — a visual timeline from C and Java through mobile development and React.
- **Projects** — technical summaries and repository links for Academy Alef and KeeshMaaT.
- **Right Now** — book-inspired layout for current reading and framework learning.
- **Contact** — direct GitHub, LinkedIn, and email links.

## UX and accessibility details

- Semantic headings, navigation, links, buttons, and page landmarks.
- Accessible names and expanded states for the animated menu.
- Keyboard support, Escape-to-close behavior, and outside-click dismissal.
- Reduced-motion handling for users who prefer limited animation.
- Responsive desktop and mobile layouts with no horizontal overflow.
- No emoji; interface graphics are custom SVG elements.

## Run locally

```bash
pnpm install
pnpm start
```

Open the address printed in the terminal, normally `http://127.0.0.1:5173/`. The homepage intentionally waits three seconds before revealing the main text and menu.

Do not open `index.html` directly. This is a Vite application and must be served by the development or preview server.

Create and test a production build with:

```bash
pnpm build
pnpm lint
pnpm preview
```

## LinkedIn project description

**Ali Bazgir — Frontend Portfolio**

Designed and developed a responsive personal portfolio using React, TypeScript, Vite, React Router, GSAP, HTML Canvas, Tailwind CSS, and custom CSS. I created a black-and-white claymorphism design system, five routed pages, original SVG navigation icons, responsive project and book layouts, and an accessible animated menu.

The homepage adapts Skiper UI's Crowd Canvas into a custom hero experience. More than one hundred sprite-based characters are rendered through Canvas and animated with individual GSAP timelines, while the headline, menu, and question mark use coordinated delayed motion. I also added keyboard navigation, reduced-motion support, responsive breakpoints, typed reusable components, and production build and lint validation.

**Technologies:** React, TypeScript, Vite, React Router, GSAP, HTML Canvas, Tailwind CSS, responsive CSS, SVG, pnpm, Oxlint, Git, and GitHub.

## Component attribution

The crowd canvas is based on [Skiper UI's Skiper 39](https://skiper-ui.com/v1/skiper39), inspired by a CodePen by Zadvorsky, with illustrations from [Open Peeps](https://www.openpeeps.com/). The component source was supplied with the project after the Shadcn registry endpoint timed out during installation.
