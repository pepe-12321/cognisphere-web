# Cognisphere Bot — Web

Sitio oficial de presentación de **Cognisphere Bot**, el copiloto de desarrollo local-first con agentes, grupos colaborativos, MCP, OpenCode y claves BYOK.

- App de escritorio (código abierto, MIT): https://github.com/pepe-12321/cognisphere-bot
- Web en producción: https://cognisphere-bot.vercel.app
- Licencia de esta web: MIT (ver `LICENSE`).

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- CSS propio con tipografía local Geist (sin CDN ni peticiones externas)
- Mascotas `BotAvatar` compartidas con la app de escritorio
- Desplegado en [Vercel](https://vercel.com/)

## Desarrollo local

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # genera dist/
npm run preview  # sirve la build de producción
```

## Estructura

- `src/App.jsx` — landing completa: hero, funciones, cómo funciona, descargas, pantallas reales, seguridad, roadmap, FAQ y acceso.
- `src/components/DownloadsSection.jsx` — selector macOS / Windows / Linux, descargas de instaladores y simuladores interactivos de avisos de SmartScreen y Gatekeeper.
- `src/components/ScreensSection.jsx` — galería de capturas reales con lightbox.
- `src/components/PlatformLogos.jsx` — iconos de plataforma.
- `src/styles.css` — sistema visual (tema oscuro, acentos cálidos, responsive y animaciones).
- `src/components/BotAvatar.tsx` + `botAvatarVariants.ts` — mascotas SVG animadas de la app.
- `public/downloads/` — instaladores v0.1.0 (Windows, macOS universal y Linux).
- `public/screens/` — capturas de la app de escritorio.
- `public/` — favicon, imagen Open Graph y `robots.txt`.
- `vercel.json` — cabeceras de seguridad, descarga de instaladores y caché de assets.

## Privacidad

La web no usa cookies, analítica ni rastreadores. Las fuentes se sirven desde el propio sitio.
