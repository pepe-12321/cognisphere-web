# Cognisphere Bot — Web

Sitio oficial de presentación de **Cognisphere Bot**, el copiloto de desarrollo local-first con agentes, grupos colaborativos, MCP, OpenCode y claves BYOK.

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

- `src/App.jsx` — landing completa: hero, funciones, cómo funciona, seguridad, roadmap, FAQ y acceso beta.
- `src/styles.css` — sistema visual (tema oscuro, acentos cálidos, responsive y animaciones).
- `src/components/BotAvatar.tsx` + `botAvatarVariants.ts` — mascotas SVG animadas de la app.
- `public/` — favicon, imagen Open Graph y `robots.txt`.
- `vercel.json` — cabeceras de seguridad y caché de assets.

## Privacidad

La web no usa cookies, analítica ni rastreadores. Las fuentes se sirven desde el propio sitio.
