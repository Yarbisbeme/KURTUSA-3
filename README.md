# Kurt USA — Propuesta de Rediseño (v3)

Este proyecto es la **tercera versión visual (v3)** de una maqueta interactiva creada con el objetivo de proponer un rediseño para el sitio web oficial de **Kurt USA**: [https://www.kurtusa.com/](https://www.kurtusa.com/).

- **Sitio original:** [https://www.kurtusa.com/](https://www.kurtusa.com/)
- **Demo desplegada en Vercel:** [https://kurtusa-3.vercel.app](https://kurtusa-3.vercel.app)

## Objetivo del proyecto

Explorar una dirección visual moderna, clara y orientada a producto para **Kurt USA** (equipamiento K9 y trajes de mordida hechos a mano en San Antonio, TX desde 2003), poniendo el foco en la protección del figurante, la progresión del entrenamiento y una experiencia de navegación fluida mediante animaciones ligadas al scroll.

## Stack tecnológico

- **Next.js** (App Router + TypeScript)
- **GSAP 3** (`ScrollTrigger` y `Flip`)
- **Vercel** para compilación y despliegue continuo desde GitHub

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Verificación y build de producción

```bash
npm run lint
npm run build
npm run start
```

## Despliegue en Vercel

El proyecto está enlazado a Vercel mediante la rama `main` del repositorio en GitHub. Cada `git push` a `main` genera automáticamente un nuevo despliegue en producción, o bien puedes desplegar manualmente con:

```bash
npx vercel --prod
```

## Estructura de assets

- `public/assets/products/` — recortes de productos (WebP con fondo transparente).
- `public/assets/photos/` — fotografías de campo.
- `public/assets/seq/` — 91 fotogramas para la secuencia interactiva *"Impact study"* controlada por scroll.
- Las imágenes de los trajes Demanet en el carrusel horizontal cargan desde [kurtusa.com](https://www.kurtusa.com/) y usan una fotografía local como respaldo si fallan.
