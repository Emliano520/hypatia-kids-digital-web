# Guía de despliegue

## Configuración de compilación

Usa estos valores en el proveedor de hosting:

- Directorio raíz: `web-mvp` si se conecta el repositorio completo
- Comando de instalación: `npm ci`
- Comando de compilación: `npm run build`
- Directorio de salida: `dist`
- Versión de Node.js: 20.19 o una versión compatible más reciente
- Variables de entorno: ninguna

## Opción recomendada: Cloudflare Pages

1. Crea un proyecto de Pages y conecta el repositorio.
2. Indica los valores de compilación anteriores.
3. Publica el proyecto.
4. Conserva el subdominio gratuito asignado o conecta un dominio propio.

Los archivos `_redirects` y `_headers` incluidos configuran las rutas internas,
encabezados de seguridad y caché de recursos estáticos.

## Vercel o Netlify

En Vercel usa los mismos valores. `vercel.json` mantiene el enrutamiento de la
aplicación. En Netlify, `_redirects` y `_headers` se aplican automáticamente.

## Servidor Apache

Sube el contenido generado dentro de `dist/` al directorio público del servidor.
El archivo `.htaccess` se copia al compilar y permite abrir directamente rutas
como `/secciones/dinosaurios` o `/creditos`.

## Comprobación posterior

Después de publicar, verifica:

- la página de inicio;
- cada una de las cinco secciones;
- `/creditos`;
- una recarga directa dentro de una sección;
- navegación y menú en pantalla móvil;
- enlaces externos de fuentes científicas.

Cuando exista la dirección definitiva, úsala también en la aplicación Android
para abrir el sitio desde el llamado educativo del minijuego.
