# 08 Decisión de stack técnico

**Producto:** Hypatia Kids Digital  
**Alcance:** MVP  
**Estado:** Decisión aprobada  
**Propósito:** Definir las tecnologías base para construir la web y la aplicación móvil del MVP.

## 1. Contexto

El proyecto Hypatia Kids Digital estará compuesto por dos productos conectados:

- Sitio web principal.
- Aplicación móvil Android complementaria.

La web será el producto principal para estadías profesionales y mostrará contenido educativo amplio por secciones.

La app móvil será una primera versión funcional para el museo, enfocada en la sección Dinosaurios y en el minijuego **Arma el dinosaurio**.

Actualmente el proyecto no cuenta con un repositorio Git funcional ni con una estructura técnica definitiva para web o Android.

## 2. Estado técnico actual

### Repositorio

- Existe una carpeta `.git`, pero está vacía.
- `git status` no reconoce el proyecto como repositorio Git.
- No existe remoto de GitHub configurado.

### Web existente

La carpeta `web` contiene una implementación estática previa:

- `index.html`
- `styles.css`
- `script.js`
- imágenes de páginas escaneadas de la revista

Esta versión funciona como visor de revista escaneada, pero no representa la estructura final del producto definido en los documentos del MVP.

### Android

No existe todavía una estructura de aplicación Android dentro del proyecto.

## 3. Decisión de stack

Para el MVP se utilizará el siguiente stack:

### Web

**React + Vite**

### App móvil

**Kotlin + Jetpack Compose**

### Contenido compartido

**Datos estáticos estructurados**

El contenido se organizará en archivos estáticos, inicialmente sin base de datos ni panel administrativo.

### Assets

Los recursos visuales se organizarán en carpetas dedicadas por uso:

- branding
- secciones
- minijuego
- referencias visuales

## 4. Justificación de la decisión

### React + Vite para web

React + Vite se elige porque:

- Permite construir una web moderna y modular.
- Es adecuado para una experiencia por secciones.
- Funciona bien con contenido estático.
- Facilita el mantenimiento y crecimiento futuro.
- Tiene un proceso de desarrollo rápido.
- Permite separar componentes, datos y estilos de forma clara.
- Es suficiente para el MVP sin requerir backend.

### Kotlin + Jetpack Compose para Android

Kotlin + Jetpack Compose se elige porque:

- Es una opción moderna para desarrollo Android nativo.
- Permite construir interfaces declarativas.
- Facilita manejar estados del minijuego.
- Es adecuado para pantallas simples y flujos controlados.
- Permite crear una app funcional y mantenible.
- Se alinea con una primera versión Android real, no solo simulada.

### Datos estáticos

Los datos estáticos se eligen porque:

- El MVP no necesita usuarios ni administración de contenido.
- El contenido ya está definido en documentos.
- Reduce complejidad técnica.
- Evita depender de servidores o bases de datos.
- Permite entregar más rápido.

## 5. Uso de la web existente

La carpeta `web` actual no será tomada como base principal de la nueva web.

Podrá reutilizarse como referencia o fuente de apoyo visual:

- páginas escaneadas,
- imágenes de la revista,
- ideas de color,
- material histórico del proceso.

La nueva web deberá construirse con la estructura definida en:

- `05_WEB_CONTENT_SECTIONS.md`
- `06_SITEMAP_AND_SCREEN_FLOWS.md`
- `07_SHARED_DATA_AND_FUNCTIONAL_ARCHITECTURE.md`

## 6. Alcance técnico del MVP

### Web MVP

La web debe incluir:

- inicio,
- navegación entre 5 secciones,
- contenido amplio por sección,
- diseño responsive,
- créditos o sección acerca del proyecto,
- estructura preparada para crecimiento posterior.

### App Android MVP

La app debe incluir:

- inicio,
- selección de 5 secciones,
- detalle breve por sección,
- acceso al minijuego desde Dinosaurios,
- minijuego de 3 rondas,
- textos de retroalimentación,
- cierre con botón para visitar la web,
- opción para volver al menú.

## 7. Fuera del alcance técnico inicial

No se incluirá en el MVP:

- backend,
- base de datos,
- panel de administración,
- registro de usuarios,
- inicio de sesión,
- progreso persistente,
- analítica avanzada,
- notificaciones push,
- más de un minijuego,
- multilenguaje.

## 8. Dependencias técnicas

### Para web

Se necesitará:

- Node.js.
- Administrador de paquetes.
- Configuración de Vite.
- Estructura React.

### Para Android

Se necesitará:

- Android Studio o entorno compatible.
- Android SDK.
- Gradle.
- Kotlin.
- Jetpack Compose.

## 9. Orden recomendado de implementación

El orden recomendado será:

1. Inicializar repositorio Git funcional.
2. Crear estructura del proyecto.
3. Crear proyecto web con React + Vite.
4. Migrar contenido web a datos estáticos.
5. Construir navegación web y secciones.
6. Crear proyecto Android con Kotlin + Jetpack Compose.
7. Construir navegación básica de la app.
8. Implementar minijuego Arma el dinosaurio.
9. Conectar cierre del minijuego con la web.
10. Validar MVP completo.

## 10. Riesgos técnicos

- El entorno Android puede requerir configuración adicional.
- Los assets del minijuego pueden tardar si no se definen con simplicidad.
- Si se intenta compartir código real entre web y Android, aumentará la complejidad.
- La web existente puede causar confusión si no se separa claramente de la nueva implementación.
- El alcance puede crecer si se agregan funciones fuera del MVP.

## 11. Decisión final

El MVP de Hypatia Kids Digital se construirá con:

- **React + Vite** para la web.
- **Kotlin + Jetpack Compose** para la app Android.
- **Contenido estático estructurado** para datos y textos.
- **Assets organizados por propósito** para mantener coherencia entre plataformas.

Esta decisión prioriza claridad, velocidad de desarrollo, mantenibilidad y capacidad de crecimiento posterior.

