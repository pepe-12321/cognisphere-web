# Cognisphere Bot — Web

Official website for **Cognisphere Bot**, the local-first development copilot with agents, collaborative groups, MCP, OpenCode and BYOK keys.

- Desktop app (open source, MIT): https://github.com/pepe-12321/cognisphere-bot
- Live website: https://cognisphere-bot.vercel.app
- License for this website: MIT (see `LICENSE`).

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- Custom CSS with locally bundled Geist fonts (no CDN or external requests)
- `BotAvatar` mascots shared with the desktop app
- Deployed on [Vercel](https://vercel.com/)

## Local development

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # generates dist/
npm run preview  # serves the production build
```

## Structure

- `src/App.jsx` — full landing page: hero, features, how it works, downloads, real screens, security, roadmap, FAQ and access.
- `src/components/DownloadsSection.jsx` — macOS / Windows / Linux selector, installer downloads and interactive SmartScreen and Gatekeeper warning simulators.
- `src/components/ScreensSection.jsx` — real app screenshot gallery with lightbox.
- `src/components/PlatformLogos.jsx` — platform icons.
- `src/styles.css` — visual system (dark theme, warm accents, responsive layout and animations).
- `src/components/BotAvatar.tsx` + `botAvatarVariants.ts` — animated SVG mascots from the app.
- `public/downloads/` — v0.1.0 installers (Windows, universal macOS and Linux).
- `public/screens/` — desktop app screenshots.
- `public/` — favicon, Open Graph image and `robots.txt`.
- `vercel.json` — security headers, installer downloads and asset caching.

## Privacy

The website uses no cookies, analytics or trackers. Fonts are served from the site itself.
