# TiyaniVukeyaPortfolio

## Run locally
Install Node.js 20 or newer, then: `npm install`, then `npm run dev`. Open the address shown.

## Files
- `index.html`: page shell, SEO metadata, fonts, favicon
- `src/main.tsx`: page sections in order
- `src/components.tsx`: navigation, terminal, scroll reveal, project card and previews, skills, link
- `src/data.ts`: your links, projects and skills
- `src/styles.css`: colours, layout, responsiveness
- `vite.config.ts`, `tsconfig.json`, `package.json`: build settings and dependencies

## How it works
React draws the page from `data.ts`. Clicking changes state (menu, project details), and React redraws that part. Framer Motion handles reveals and expanding panels.

## Changes
- **New project:** copy an object in `projects` (`data.ts`). Reuse a `preview` value, or add one to the type, `Preview` and the CSS.
- **Colours:** edit the variables at the top of `styles.css`. The nav background, preview extras and favicon have their own values.
- **Animation:** typing speed is the `28` (ms) in `Terminal`; reveal timing is in `Reveal`; name unmask is `@keyframes unmask`.

## Deploy
Push to GitHub, import the repository at vercel.com (or netlify.com), use build command `npm run build` and output folder `dist`.

## Before you share it
Fill in the links in `data.ts`, confirm the "Open to graduate opportunities" line, and add real screenshots and repository links.
