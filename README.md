# scl
scl

# Cookhouse Connect

A mobile-first cookhouse prototype built with React, Vite and Tailwind CSS.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, typically http://localhost:5173. Use the browser's responsive mode to try the mobile layout. For a production build, run `npm run build`, then `npm run preview`.

## Try the prototype

1. Select Bedok Camp, Kranji Camp or Nee Soon Camp and browse the breakfast, lunch and dinner menus.
2. Cast or update one lunch vote per camp.
3. Choose a dish, give it a 1–5 star rating and optionally add a comment or quick tags.
4. Open Dashboard to see sample totals and how your submissions affect the selected camp.

The menus and dashboard seed data are synthetic. Nutrition values are illustrative per serving. Votes, feedback and the selected camp are saved in localStorage for the current browser and site origin. The app has no backend, sign-in, external database or SAF integration.

## GitHub Pages

In the repository's **Settings → Pages**, set the build source to **GitHub Actions**. The Pages workflow builds and deploys `dist` on pushes to `main` and can also be run manually from **Actions**. The Vite build uses relative asset URLs so it can run at a repository subpath. Screen navigation uses URL hashes and works on reload.
