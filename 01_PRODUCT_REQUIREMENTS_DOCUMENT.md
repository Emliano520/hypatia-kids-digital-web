# 01 Product Requirements Document

**Producto:** Hypatia Kids Digital  
**Versión:** MVP  
**Fecha objetivo de entrega:** Antes del 10 de agosto  
**Estado:** Borrador funcional

## 1. Objetivo del producto

Construir un ecosistema digital educativo llamado **Hypatia Kids Digital** compuesto por una plataforma web principal y una aplicación Android complementaria, ambos alineados en identidad, contenido y experiencia general.

El producto debe permitir que los usuarios exploren contenido científico educativo en un formato digital simple, coherente y reutilizable, con una experiencia principal en web y una extensión móvil enfocada en minijuegos educativos.

El alcance del MVP se limita a demostrar que ambas plataformas pueden convivir como un solo producto y compartir estructura, contenido y lógica base sin necesidad de cubrir toda la revista original.

## 2. Objetivos del MVP

1. Entregar una experiencia web funcional que represente el producto principal.
2. Entregar una aplicación Android funcional como prototipo educativo.
3. Permitir que ambas plataformas compartan identidad visual, contenidos y reglas de navegación.
4. Incluir un conjunto reducido pero útil de contenidos educativos y minijuegos.
5. Demostrar que el producto puede ser entendido, usado y ampliado sin rehacer su base.
6. Evitar el exceso de contenido y priorizar la claridad de uso sobre la cantidad de funciones.

## 3. Funcionalidades principales

### Must Have

- Inicio del ecosistema con acceso claro a web y móvil como parte del mismo producto.
- Navegación principal entre secciones educativas.
- Catálogo limitado de contenidos educativos seleccionados.
- Vista de detalle para cada contenido o tema.
- Módulo de minijuegos educativos en Android.
- Al menos un minijuego completamente funcional en Android, reutilizando el mismo tema o lógica educativa cuando sea posible.
- Instrucciones claras dentro de cada minijuego.
- Retroalimentación inmediata al usuario dentro de los minijuegos.
- Mensajes de inicio, cierre y regreso a navegación principal.
- Identidad visual consistente entre web y Android.
- Créditos básicos del proyecto y atribución de contenido.

### Should Have

- Más de un minijuego si el tiempo lo permite.
- Sección de exploración temática por categorías.
- Elementos de apoyo visual para reforzar la comprensión.
- Pantallas o vistas de introducción contextual antes de ciertos contenidos.
- Señalización de progreso básico dentro de una experiencia o secuencia.
- Reutilización de componentes visuales y de contenido entre plataformas.

### Could Have

- Recompensas simbólicas al completar minijuegos.
- Marcadores o contador simple de aciertos.
- Contenidos extra desbloqueables dentro del MVP si el alcance lo permite.
- Pequeños mensajes motivacionales o de refuerzo educativo.

### Won't Have

- Registro de usuarios.
- Inicio de sesión.
- Personalización avanzada.
- Compras dentro de la aplicación.
- Chat, comunidad o funciones sociales.
- Edición de contenido por parte del usuario.
- Notificaciones push.
- Multilenguaje.
- Modo offline garantizado como requisito del MVP.
- Integraciones externas no esenciales.
- Cobertura completa de toda la revista.

## 4. Historias de usuario

### Como niño

- Como niño, quiero ver contenidos con lenguaje sencillo para entender temas científicos sin ayuda constante.
- Como niño, quiero jugar minijuegos educativos para aprender mientras me divierto.
- Como niño, quiero recibir respuestas inmediatas cuando hago una elección correcta o incorrecta.
- Como niño, quiero poder regresar fácilmente al inicio si me pierdo.

### Como docente

- Como docente, quiero identificar rápidamente los temas educativos disponibles para decidir cuáles explorar con mi grupo.
- Como docente, quiero que el contenido sea claro y breve para poder usarlo en una actividad guiada.
- Como docente, quiero que los minijuegos tengan una intención educativa evidente para relacionarlos con una explicación en clase.

### Como padre o madre

- Como padre o madre, quiero que la navegación sea simple para acompañar a mi hija o hijo sin complicaciones.
- Como padre o madre, quiero que el contenido se entienda sin términos excesivamente técnicos.
- Como padre o madre, quiero que la aplicación o el sitio no requieran configuraciones previas para empezar a usarlo.

### Como visitante

- Como visitante, quiero comprender de inmediato de qué trata el proyecto para decidir si exploro más contenido.
- Como visitante, quiero moverme entre secciones sin perderme.
- Como visitante, quiero ver una experiencia consistente entre la web y la app para entender que forman parte del mismo producto.

## 5. Requisitos funcionales

### 5.1 Inicio del ecosistema

El sistema debe mostrar una entrada principal clara al producto.

Debe permitir que el usuario identifique de inmediato:

- El nombre del proyecto.
- Que existen una experiencia web y una experiencia móvil.
- Que ambos forman parte del mismo ecosistema.
- Hacia dónde puede navegar primero.

**Aceptación:** el usuario puede identificar el producto y acceder a la navegación principal sin instrucciones externas.

### 5.2 Navegación principal

El sistema debe ofrecer navegación comprensible entre las áreas principales del MVP.

La navegación debe permitir:

- Volver al inicio desde cualquier punto.
- Avanzar hacia contenidos educativos.
- Avanzar hacia minijuegos cuando corresponda.
- Regresar a una lista o vista anterior sin perderse.

**Aceptación:** cualquier usuario puede llegar a la sección principal, abrir un contenido y regresar al punto de partida.

### 5.3 Catálogo de contenidos educativos

El sistema debe incluir un catálogo curado y reducido de contenidos educativos.

Cada contenido debe representar un tema concreto y debe tener:

- Título.
- Introducción breve.
- Desarrollo principal.
- Elementos visuales de apoyo cuando aplique.

El MVP no necesita incluir todos los temas de origen, solo los seleccionados para demostrar la experiencia.

**Aceptación:** existe un listado navegable de contenidos y cada elemento abre una vista de detalle legible.

### 5.4 Vista de detalle de contenido

Cada contenido debe abrir una vista específica donde el usuario pueda leer o explorar el tema.

La vista debe incluir:

- Título.
- Texto explicativo.
- Apoyos visuales cuando estén disponibles.
- Botón o control de regreso.

**Aceptación:** el usuario puede leer el contenido sin ambigüedad y volver al listado principal.

### 5.5 Minijuegos educativos

La aplicación Android debe incluir minijuegos educativos funcionales.

Los minijuegos deben:

- Estar relacionados con el contenido del ecosistema.
- Tener una regla simple de inicio, desarrollo y cierre.
- Mostrar instrucciones antes de comenzar.
- Dar retroalimentación al usuario.
- Permitir reintento o regreso al menú.

Se debe priorizar la jugabilidad clara por encima de la complejidad.

**Aceptación:** al menos un minijuego puede iniciarse, jugarse hasta completarse y reiniciarse o abandonarse sin errores de flujo.

### 5.6 Retroalimentación

El sistema debe responder al usuario cuando participe en una actividad o minijuego.

La retroalimentación puede incluir:

- Respuesta correcta o incorrecta.
- Mensaje final de logro.
- Indicación de progreso.
- Recomendación de regresar a explorar otro contenido.

**Aceptación:** el usuario siempre recibe una señal comprensible sobre el resultado de su acción.

### 5.7 Identidad compartida

La experiencia web y la aplicación Android deben percibirse como partes del mismo producto.

Esto implica coherencia en:

- Nombre del proyecto.
- Estilo visual.
- Terminología.
- Orden general de secciones.
- Tipo de contenido presentado.

**Aceptación:** un usuario puede reconocer que ambas experiencias pertenecen al mismo ecosistema sin explicación adicional.

### 5.8 Créditos y atribución

El sistema debe incluir una sección o bloque de créditos básicos.

Debe mostrar al menos:

- Nombre del proyecto.
- Atribución general de la propuesta.
- Reconocimiento básico del origen del contenido o inspiración.

**Aceptación:** la información mínima de atribución está disponible en la experiencia.

## 6. Requisitos no funcionales

### Responsive

- La experiencia web debe adaptarse a pantallas pequeñas y grandes.
- La experiencia móvil debe ser legible en dispositivos Android comunes.

### Accesibilidad

- Los textos deben ser legibles y con contraste suficiente.
- La navegación debe poder entenderse sin depender únicamente del color.
- Los controles deben ser lo bastante claros para usuarios jóvenes.

### Rendimiento

- Las vistas principales deben cargar con rapidez razonable.
- Los minijuegos deben responder sin retrasos perceptibles.
- La experiencia no debe sentirse pesada ni bloquear el uso básico.

### Escalabilidad

- La estructura debe permitir agregar más contenidos o minijuegos después sin rehacer toda la base.
- El diseño funcional debe admitir crecimiento por módulos.

### Usabilidad

- La navegación debe ser simple y predecible.
- El sistema debe minimizar pasos innecesarios.
- El usuario debe poder entender qué puede hacer en cada pantalla o vista.

### Mantenibilidad

- El contenido y la lógica deben organizarse de forma que futuras ampliaciones no rompan el MVP.
- Las reglas de experiencia deben permanecer consistentes entre plataformas.

### Compatibilidad

- La web debe funcionar en navegadores modernos comunes.
- La app debe funcionar en dispositivos Android compatibles con la versión objetivo del MVP.

### Seguridad básica

- El MVP no debe exponer datos sensibles de usuario.
- No debe requerir credenciales.
- No debe almacenar información personal innecesaria.

### SEO para web

- La experiencia web debe tener títulos y descripciones claras para facilitar su identificación.
- El contenido principal debe ser comprensible para motores de búsqueda y para lectura humana.
- Las páginas principales deben reflejar con claridad el nombre y propósito del producto.

## 7. Navegación general

La navegación debe ser directa y con pocos niveles.

El usuario deberá poder:

- Entrar al inicio.
- Elegir entre explorar contenido o jugar.
- Abrir un tema.
- Regresar al listado.
- Volver al inicio en cualquier momento.

La navegación no debe obligar al usuario a recordar rutas largas ni a pasar por pantallas innecesarias.

## 8. Flujos principales

### Flujo de un niño

1. Entra al producto.
2. Identifica una sección de contenido o juego.
3. Abre un tema o minijuego.
4. Recibe instrucciones claras.
5. Interactúa con el contenido.
6. Recibe retroalimentación.
7. Decide repetir, volver o explorar otra sección.

### Flujo de un docente

1. Entra al producto.
2. Revisa qué temas están disponibles.
3. Abre un contenido para evaluar si puede usarlo.
4. Identifica si un minijuego sirve como apoyo didáctico.
5. Regresa al inicio o cambia de contenido.

### Flujo de un visitante

1. Entra al producto.
2. Entiende que se trata de un ecosistema educativo.
3. Explora la información general.
4. Abre un contenido o un minijuego.
5. Evalúa la experiencia.
6. Regresa al inicio o sale del producto.

### Flujo dentro de un minijuego

1. El usuario abre el minijuego.
2. El sistema muestra instrucciones.
3. El usuario inicia la actividad.
4. El sistema registra acciones o respuestas.
5. El sistema valida el resultado.
6. El sistema muestra retroalimentación.
7. El usuario reinicia, avanza o regresa al menú.

## 9. Reglas del producto

### Permitido

- Explorar contenido sin registro.
- Reiniciar minijuegos.
- Volver al inicio desde cualquier sección.
- Reutilizar contenido entre web y móvil cuando sea necesario.
- Mostrar créditos y atribuciones básicas.

### No permitido

- Registrar usuarios en el MVP.
- Pedir datos personales innecesarios.
- Ocultar el regreso al inicio.
- Mostrar minijuegos sin instrucciones.
- Presentar contenido sin relación con el ecosistema educativo.
- Añadir funcionalidades no justificadas por el alcance MVP.

### Comportamiento del sistema

- El sistema debe responder siempre con una ruta clara de avance o retorno.
- Si el usuario falla en un minijuego, debe poder intentarlo de nuevo.
- Si el usuario termina una actividad, debe recibir un cierre comprensible.
- Si un contenido no está disponible, el sistema debe evitar estados rotos o vacíos confusos.

## 10. Restricciones técnicas

Sin elegir tecnologías específicas, el producto debe respetar estas restricciones:

- La solución debe poder implementarse como dos experiencias conectadas dentro de un mismo ecosistema.
- Debe existir una base común para reutilizar contenido y reglas.
- La arquitectura funcional debe permitir crecimiento posterior.
- El MVP no debe depender de procesos complejos para operar.
- La implementación debe ser viable dentro del tiempo del proyecto antes del 10 de agosto.
- No se deben introducir dependencias funcionales que obliguen a construir una plataforma demasiado grande para el MVP.

## 11. Criterios de aceptación

### Inicio del ecosistema

- El usuario reconoce el producto y puede empezar a navegar sin ayuda.

### Navegación principal

- El usuario puede entrar a una sección, volver atrás y regresar al inicio sin perderse.

### Catálogo de contenidos

- Existe una lista navegable de temas seleccionados.

### Vista de detalle

- Cada contenido abre una vista legible y cerrable.

### Minijuegos

- Al menos un minijuego funciona de inicio a fin.
- El usuario entiende qué hacer y recibe retroalimentación.

### Identidad compartida

- Web y Android se perciben como parte del mismo producto.

### Créditos

- La información básica de atribución está visible.

### Requisitos no funcionales

- La web se adapta a pantallas comunes.
- La app Android es utilizable en un dispositivo compatible.
- La experiencia no presenta bloqueos graves en la navegación básica.

## 12. Riesgos funcionales

- El alcance puede volverse demasiado grande si se intenta reproducir toda la revista.
- Los minijuegos pueden volverse demasiado complejos y retrasar el MVP.
- La web y la app pueden terminar con comportamientos distintos si no se controla la coherencia funcional.
- El contenido puede quedar demasiado escaso si se recorta en exceso.
- La navegación puede volverse confusa si se añaden demasiados niveles o accesos.
- La retroalimentación del juego puede ser insuficiente y hacer que la actividad pierda valor educativo.

## 13. Supuestos

- Se asume que el MVP se entregará antes del 10 de agosto.
- Se asume que el contenido educativo seleccionado será suficiente para demostrar el concepto.
- Se asume que el equipo podrá construir al menos un minijuego completo y funcional.
- Se asume que web y Android compartirán identidad y parte del contenido.
- Se asume que no será necesario cubrir toda la revista para validar el producto.
- Se asume que la experiencia debe priorizar claridad y coherencia sobre cantidad de funciones.

## 14. Dependencias

### Dependencias entre módulos

- El inicio depende de la identidad visual y del nombre del producto.
- La navegación depende de una estructura clara de secciones.
- El catálogo de contenidos depende de la definición previa de temas seleccionados.
- La vista de detalle depende del catálogo y del contenido redactado.
- Los minijuegos dependen de la selección previa de temas educativos.
- La retroalimentación depende de la lógica del minijuego.
- Los créditos dependen de la definición final de autoría y atribución.

### Dependencias de alcance

- No puede existir una experiencia cerrada o coherente sin navegación principal.
- No puede existir un minijuego útil sin instrucciones y cierre.
- No puede existir coherencia multiplataforma sin reglas comunes de identidad y contenido.

## 15. Backlog inicial

Elementos que quedan fuera del MVP pero que podrían considerarse después:

- Más contenidos por tema.
- Más minijuegos educativos.
- Progreso persistente del usuario.
- Sistema de logros.
- Perfil o historial de actividad.
- Recomendaciones personalizadas.
- Experiencias especiales por temporada o campaña.
- Funciones de administración de contenido.
- Búsqueda avanzada.
- Filtros por edad o nivel escolar.
- Funcionalidades sociales o de compartir.
- Modo offline robusto.
- Soporte multilenguaje.
- Analítica avanzada de uso.
