# Hypatia Kids Digital

Sitio educativo de divulgación científica inspirado en la edición núm. 03 de
Hypatia Kids. Incluye cinco recorridos temáticos, una página de créditos y el
enlace conceptual con la aplicación Android del proyecto.

## Requisitos

- Node.js 20.19 o una versión compatible más reciente
- npm 10 o posterior

## Desarrollo local

```bash
npm ci
npm run dev
```

Vite mostrará la dirección local, normalmente `http://localhost:5173`.

## Verificación

```bash
npm run check
```

Este comando ejecuta el análisis estático y genera la versión de producción.
El resultado queda en `dist/`.

## Despliegue

El proyecto es una aplicación React de una sola página y no necesita servidor
propio ni variables de entorno. Las reglas incluidas conservan las rutas al
recargar una sección directamente.

Consulta [DEPLOYMENT.md](./DEPLOYMENT.md) para publicar en Cloudflare Pages,
Vercel, Netlify o un servidor Apache.

## Créditos y fuentes

Los créditos editoriales seleccionados de la publicación física y las fuentes
científicas complementarias están disponibles en la ruta `/creditos`. Las
fotografías de referencia de la revista no se publican como archivos del sitio.
