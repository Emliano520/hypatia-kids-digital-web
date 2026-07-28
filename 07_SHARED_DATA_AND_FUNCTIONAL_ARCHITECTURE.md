# 07 Datos compartidos y arquitectura funcional

**Producto:** Hypatia Kids Digital  
**Alcance:** MVP  
**Propósito:** Definir cómo se organizarán los datos, contenidos, assets y relaciones funcionales compartidas entre la web y la aplicación móvil.

## 1. Objetivo

Este documento define la estructura funcional que permitirá que la web y la app móvil funcionen como un solo ecosistema.

No define tecnologías específicas. Define qué información existe, cómo se relaciona y qué debe estar disponible para cada plataforma.

## 2. Decisiones base del MVP

Para el MVP se trabajará con estas decisiones:

- El contenido será estático.
- No habrá panel de administración.
- No habrá base de datos obligatoria.
- La app tendrá un botón real para visitar la web cuando el minijuego termine, siempre que sea técnicamente viable.
- Las 5 secciones existirán en web y app.
- La web mostrará contenido amplio.
- La app mostrará mini descripciones y un minijuego en la sección Dinosaurios.
- Los assets necesarios se definirán desde esta etapa, aunque todavía no estén producidos.

## 3. Entidades principales del ecosistema

El ecosistema tendrá las siguientes entidades funcionales:

1. **Sección**
2. **Contenido web**
3. **Contenido breve app**
4. **Minijuego**
5. **Ronda de minijuego**
6. **Asset visual**
7. **Enlace de continuidad app-web**

## 4. Estructura de sección

Cada sección debe tener una estructura común para que pueda reutilizarse en web y app.

Cada sección debe contener:

- Identificador interno.
- Nombre visible.
- Orden en web.
- Orden en app.
- Descripción breve para app.
- Texto amplio para web.
- Imagen o icono sugerido.
- Estado de disponibilidad.

## 5. Secciones compartidas

Las secciones compartidas del MVP son:

| ID | Nombre | Orden web | Orden app |
|---|---|---:|---:|
| dinosaurios | Dinosaurios | 1 | 1 |
| extincion-asteroide | Extinción y asteroide | 2 | 3 |
| paleontologia-fosiles | Paleontología y fósiles | 3 | 2 |
| pangea-eras | Pangea y eras geológicas | 4 | 4 |
| ciencia-viva | Ciencia viva | 5 | 5 |

## 6. Contenido web

El contenido web será amplio, informativo y con tono curioso para niñas y niños.

Cada contenido web debe incluir:

- Título.
- Texto principal.
- Posible subtítulo o introducción.
- Posible apoyo visual.
- Relación con otras secciones.

La fuente oficial del contenido web será:

- `05_WEB_CONTENT_SECTIONS.md`

## 7. Contenido breve para app

La app no debe replicar todo el contenido largo de la web.

Cada sección en app debe tener:

- Nombre de la sección.
- Descripción breve.
- Acción disponible.

### Dinosaurios

Debe incluir acceso al minijuego.

### Otras secciones

Deben incluir una mini descripción y una invitación breve a explorar más en la web.

## 8. Minijuego

El minijuego principal del MVP será:

**Arma el dinosaurio**

Estará asociado a:

- Sección: Dinosaurios.
- Plataforma: app móvil.
- Tipo de experiencia: rompecabezas simple.
- Número de rondas: 3.

La fuente oficial de la especificación del minijuego será:

- `04_MINIJUEGO_ESPECIFICACION.md`

## 9. Estructura de ronda del minijuego

Cada ronda debe contener:

- Identificador de ronda.
- Nombre del dinosaurio.
- Piezas necesarias.
- Silueta o base visual.
- Texto de logro.
- Texto educativo.
- Acción de continuidad.

### Ronda 1

- Dinosaurio: Tyrannosaurus Rex.
- Mensaje de logro: ¡Lo armaste correctamente!
- Acción: Siguiente dinosaurio.

### Ronda 2

- Dinosaurio: Triceratops.
- Mensaje de logro: ¡Muy bien, otro dinosaurio completo!
- Acción: Siguiente dinosaurio.

### Ronda 3

- Dinosaurio: Diplodocus.
- Mensaje de logro: ¡Excelente, completaste todos los dinosaurios!
- Acción principal: Visitar sitio web.
- Acción secundaria: Volver al menú.

## 10. Enlace app-web

La app debe conectar con la web al finalizar el minijuego.

La conexión ideal será:

- Desde: cierre del minijuego.
- Hacia: sección Dinosaurios de la web.
- Acción visible: Visitar sitio web.

Si no se cuenta todavía con una URL final durante desarrollo, se debe usar una URL temporal o placeholder claramente identificable.

## 11. Assets necesarios

### Identidad general

- Logo o nombre visual de Hypatia Kids Digital.
- Paleta visual base.
- Tipografía o estilo de texto.
- Iconos de navegación.

### Secciones

- Icono o imagen para Dinosaurios.
- Icono o imagen para Extinción y asteroide.
- Icono o imagen para Paleontología y fósiles.
- Icono o imagen para Pangea y eras geológicas.
- Icono o imagen para Ciencia viva.

### Minijuego

- Silueta/base del Tyrannosaurus Rex.
- Piezas del Tyrannosaurus Rex.
- Dinosaurio Tyrannosaurus Rex completo.
- Silueta/base del Triceratops.
- Piezas del Triceratops.
- Dinosaurio Triceratops completo.
- Silueta/base del Diplodocus.
- Piezas del Diplodocus.
- Dinosaurio Diplodocus completo.
- Elementos visuales de retroalimentación.

### Web

- Imagen principal o apoyo visual para cada sección.
- Recursos visuales relacionados con ciencia, fósiles o dinosaurios.

## 12. Reglas de reutilización

- Los nombres de las secciones deben ser iguales en web y app.
- Las descripciones breves deben derivarse del contenido web.
- El minijuego debe usar el mismo tema de la sección Dinosaurios.
- El enlace final del minijuego debe apuntar a la sección Dinosaurios de la web.
- El tono verbal debe mantenerse curioso, claro y accesible.

## 13. Reglas de contenido

- La web puede contener textos amplios.
- La app debe usar textos breves.
- Los textos para niños deben ser claros, amigables y educativos.
- El contenido no debe convertirse en examen.
- La información debe mantenerse alineada con la revista.
- Si se ajusta información, debe hacerse para mejorar claridad, no para cambiar el sentido.

## 14. Dependencias funcionales

### Web

- Depende de las 5 secciones definidas.
- Depende del contenido amplio de `05_WEB_CONTENT_SECTIONS.md`.
- Depende de navegación simple entre secciones.

### App

- Depende de las 5 secciones compartidas.
- Depende de descripciones breves.
- Depende del minijuego de Dinosaurios.
- Depende del enlace hacia la web.

### Minijuego

- Depende de assets visuales de dinosaurios.
- Depende de textos de logro y retroalimentación.
- Depende de una mecánica de armado estable.
- Depende del cierre con invitación a la web.

## 15. Fuera del alcance de esta arquitectura MVP

No se contempla:

- Base de datos dinámica.
- Panel de administración.
- Sistema de usuarios.
- Progreso persistente.
- Más de un minijuego.
- Personalización de contenido.
- Integraciones externas complejas.
- Analítica avanzada.

## 16. Resultado esperado

Al seguir esta arquitectura funcional, el proyecto deberá poder construirse como un ecosistema coherente:

- La web será la fuente de contenido amplio.
- La app será la experiencia interactiva.
- Ambas compartirán secciones, tono e identidad.
- El minijuego funcionará como puerta de entrada hacia la web.

