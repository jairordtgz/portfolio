# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Portafolio personal en Angular 21 (standalone components, signals, SSR con Express). Contenido y UI en español.

## Comandos

- `npm start` — servidor de desarrollo en `http://localhost:4200` (otro puerto: `npm start -- --port 4300`).
- `npm run build` — build de producción (SSR + prerender) en `dist/portfolio`.
- `npm test` — tests unitarios con Vitest vía `ng test`. Para uno solo: `npx ng test --include src/app/app.spec.ts`.
- `npm run serve:ssr:portfolio` — sirve el build SSR con Node.

`src/app/app.spec.ts` es el test que genera Angular CLI y espera `<h1>` con «Hello, portfolio»; ya no coincide con el hero actual, así que fallará hasta actualizarlo.

## Arquitectura

- **Una sola página, sin rutas reales.** `src/app/app.html` apila las secciones en orden: header, navbar, y en `<main>` about → education → experience → skills → projects → contact → achievements → testimonials → suggestions, luego footer. Cada sección vive en `src/app/sections/<nombre>/`.
- **Los datos están en código.** Skills, proyectos, educación, experiencia, testimonios y logros salen de `PortfolioService` (`src/app/core/services/portfolio.ts`) con tipos en `src/app/core/models/`. Para cambiar contenido se edita ahí, no en las plantillas.
- **Añadir una sección** exige tocar tres lugares: el componente y su registro en `app.ts`/`app.html`, y la entrada en `navLinks` de `layout/navbar/navbar.ts`. El `id` de la `<section>` debe coincidir con el `id` del link, porque el scrollspy y el scroll suave buscan por ese id.
- **Estilos globales.** Todo el CSS está en `src/styles.css`; los componentes no tienen `.css` propio. Las secciones son bandas `.band` a ancho completo con fondo alterno (`band-tan`, `band-cream`, `band-dark`), así que al insertar una sección hay que revisar que no queden dos bandas del mismo color seguidas. La paleta son variables `--color-*` en `:root` y es la original del portafolio; no introducir colores nuevos.
- **Animaciones al hacer scroll.** La directiva `appReveal` (`src/app/core/directives/reveal.ts`) añade `.reveal`/`.is-visible` con IntersectionObserver solo en el navegador, para que SSR y no-JS muestren todo visible. `[appReveal]="ms"` escalona el retardo. Respeta `prefers-reduced-motion`.
- **SSR.** `@angular/ssr` con hidratación (`provideClientHydration`). Código que toque `window`/`document` debe ir en `afterNextRender` o eventos, como hace `navbar.ts`.

## Formulario de contacto y variables de entorno

`suggestions.ts` envía el correo con EmailJS desde el navegador. Las credenciales salen de `src/environments/environment.ts`, que está en `.gitignore` (todo `src/environments/`) y por eso no viene en el repo. En Vercel, `vercel.json` ejecuta `node scripts/set-env.js && ng build`, y ese script genera ambos archivos de entorno a partir de `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID` y `EMAILJS_PUBLIC_KEY`. En local hay que crear `environment.ts` a mano (o correr el script con esas variables); sin él, el build falla. Cuidado: `set-env.js` sobrescribe el `environment.ts` local con `production: true`.

## Reglas de contenido

- **Experiencia:** la más reciente se muestra siempre primero. Al agregar una experiencia nueva en `getExperience()`, ponla al inicio del arreglo, no al final.
