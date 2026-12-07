# Edunautics

A minimal, responsive coming soon page with a white background, muted gold accents, Edunautics branding, and animated background orbits. Built with Next.js and React.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Edit `app/page.tsx` for content and `app/globals.css` for styling.

## Checks and production

```sh
npm run lint
npm run build
npm start
```

The page uses system fonts and needs no external services or environment variables. Animations respect the visitor's reduced motion preference.

## Brand assets

Original artwork is preserved in `public`. The page uses trimmed, compressed WebP copies (`edunautics-wordmark.webp` and `edunautics-mark.webp`); `app/icon.png` is derived from the original logo.
