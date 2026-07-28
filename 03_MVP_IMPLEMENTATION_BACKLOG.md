# 03 Backlog de implementación del MVP

**Producto:** Hypatia Kids Digital  
**Alcance:** MVP antes del 10 de agosto  
**Propósito:** Traducir el PRD y la estructura de navegación en trabajo ejecutable, ordenado por prioridad y dependencias.

## 1. Objetivo del backlog

Este backlog define el orden recomendado de implementación para entregar el MVP de manera coherente y controlada.

La prioridad principal es construir primero la base compartida del ecosistema, después la experiencia web, y finalmente la experiencia móvil con el minijuego principal.

## 2. Criterio de orden

El orden de trabajo se define por estas reglas:

- Primero se construye lo que comparten web y móvil.
- Después se implementa la navegación y el contenido base.
- Luego se desarrolla la web como producto principal.
- Al final se desarrolla la app móvil con un solo minijuego funcional.
- Todo lo que no sea necesario para el MVP queda fuera de este backlog.

## 3. Épica 1: Base compartida del ecosistema

### 3.1 Definir identidad común

**Prioridad:** Alta  
**Dependencia:** Ninguna

**Tareas:**

- Confirmar nombre del proyecto.
- Confirmar las 5 secciones base.
- Definir el mensaje central del ecosistema.
- Alinear el tono verbal entre web y app.

**Resultado esperado:** ambas plataformas hablan el mismo lenguaje visual y conceptual.

### 3.2 Definir estructura compartida de contenido

**Prioridad:** Alta  
**Dependencia:** Identidad común

**Tareas:**

- Establecer la lista final de secciones.
- Definir qué tipo de contenido tendrá cada sección.
- Definir cuál sección tendrá el minijuego principal.
- Definir qué contenido será resumido en web.

**Resultado esperado:** la información base queda lista para reutilizarse en ambas plataformas.

### 3.3 Definir reglas de continuidad entre app y web

**Prioridad:** Alta  
**Dependencia:** Identidad común

**Tareas:**

- Definir el mensaje de cierre del minijuego.
- Definir la invitación a visitar la web.
- Definir el comportamiento de regreso al inicio.
- Definir el comportamiento al cambiar de sección.

**Resultado esperado:** el usuario entiende que app y web forman parte del mismo producto.

## 4. Épica 2: Navegación principal

### 4.1 Construir inicio del ecosistema

**Prioridad:** Alta  
**Dependencia:** Identidad común

**Tareas:**

- Crear la entrada principal del producto.
- Mostrar acceso a las 5 secciones.
- Hacer visible la relación entre app y web.
- Asegurar que el usuario identifique el propósito del producto desde el inicio.

**Resultado esperado:** el usuario entiende qué es el producto y por dónde empezar.

### 4.2 Construir navegación entre secciones

**Prioridad:** Alta  
**Dependencia:** Inicio del ecosistema

**Tareas:**

- Permitir abrir una sección desde el inicio.
- Permitir regresar al listado principal.
- Permitir cambiar entre secciones sin perder contexto.
- Mantener el mismo orden conceptual en ambas plataformas.

**Resultado esperado:** la navegación básica funciona de manera simple y predecible.

## 5. Épica 3: Contenido base para la web

### 5.1 Construir sección Dinosaurios en web

**Prioridad:** Alta  
**Dependencia:** Navegación principal, contenido base

**Tareas:**

- Redactar el resumen del tema.
- Mostrar información breve y clara.
- Mantener el contenido resumido y comprensible.

**Resultado esperado:** la sección puede leerse como una introducción al tema.

### 5.2 Construir sección Extinción y asteroide en web

**Prioridad:** Alta  
**Dependencia:** Navegación principal, contenido base

**Tareas:**

- Redactar el resumen del evento de extinción.
- Explicar el papel del asteroide.
- Resumir las consecuencias principales.

**Resultado esperado:** el usuario comprende el eje central de la narrativa científica.

### 5.3 Construir sección Paleontología y fósiles en web

**Prioridad:** Alta  
**Dependencia:** Navegación principal, contenido base

**Tareas:**

- Resumir qué hace un paleontólogo.
- Resumir qué son los fósiles.
- Explicar de forma simple cómo se estudian.

**Resultado esperado:** el usuario entiende la base científica detrás del tema.

### 5.4 Construir sección Pangea y eras geológicas en web

**Prioridad:** Media  
**Dependencia:** Navegación principal, contenido base

**Tareas:**

- Resumir qué es Pangea.
- Explicar la idea de la deriva continental.
- Incluir una explicación breve de las eras geológicas.

**Resultado esperado:** el usuario obtiene contexto histórico y geológico.

### 5.5 Construir sección Ciencia viva en web

**Prioridad:** Media  
**Dependencia:** Navegación principal, contenido base

**Tareas:**

- Seleccionar contenidos de ciencia general.
- Redactar resúmenes breves.
- Mantenerlos alineados con el tono de la revista.

**Resultado esperado:** la web incluye una sección transversal que amplía el ecosistema.

## 6. Épica 4: Contenido base para la app móvil

### 6.1 Construir menú principal de secciones en app

**Prioridad:** Alta  
**Dependencia:** Navegación principal

**Tareas:**

- Mostrar las 5 secciones.
- Respetar el orden definido para app.
- Hacer que el usuario pueda elegir una sección fácilmente.

**Resultado esperado:** el usuario accede a la sección deseada sin fricción.

### 6.2 Construir sección Dinosaurios en app

**Prioridad:** Alta  
**Dependencia:** Menú principal, contenido base

**Tareas:**

- Mostrar introducción breve al tema.
- Conectar la sección con el minijuego principal.
- Mostrar el acceso claro a la actividad interactiva.

**Resultado esperado:** la sección de entrada funciona como puerta al juego.

### 6.3 Preparar las otras 4 secciones en app

**Prioridad:** Media  
**Dependencia:** Menú principal

**Tareas:**

- Mostrar vista informativa mínima de cada sección.
- Evitar que parezcan secciones vacías.
- Mantener coherencia visual con la sección principal.

**Resultado esperado:** las 5 secciones existen en la app aunque solo una tenga minijuego completo.

## 7. Épica 5: Minijuego principal

### 7.1 Definir el minijuego del MVP

**Prioridad:** Alta  
**Dependencia:** Selección final de sección principal

**Tareas:**

- Elegir el tema del minijuego.
- Definir la mecánica central.
- Definir cómo inicia, cómo termina y cómo se reinicia.
- Definir la retroalimentación mínima.

**Resultado esperado:** el minijuego tiene reglas claras y alcance controlado.

### 7.2 Construir la interacción del minijuego

**Prioridad:** Alta  
**Dependencia:** Definición del minijuego

**Tareas:**

- Implementar la lógica básica de juego.
- Permitir responder, avanzar o completar la actividad.
- Manejar acierto, error y cierre.

**Resultado esperado:** el usuario puede jugar una ronda completa sin bloqueos.

### 7.3 Construir mensaje final del minijuego

**Prioridad:** Alta  
**Dependencia:** Interacción del minijuego

**Tareas:**

- Mostrar reconocimiento de logro.
- Invitar a aprender más.
- Dirigir al usuario a la web.

**Resultado esperado:** el minijuego conecta con la experiencia web.

## 8. Épica 6: Coherencia visual y verbal

### 8.1 Unificar lenguaje y tono

**Prioridad:** Alta  
**Dependencia:** Identidad común

**Tareas:**

- Usar el mismo nombre de secciones en ambas plataformas.
- Mantener lenguaje accesible para público infantil.
- Evitar términos inconsistentes entre app y web.

**Resultado esperado:** el usuario reconoce el mismo producto en ambos canales.

### 8.2 Unificar comportamiento general

**Prioridad:** Alta  
**Dependencia:** Navegación principal

**Tareas:**

- Mantener lógica similar para volver al inicio.
- Mantener lógica similar para cambiar de sección.
- Mantener una experiencia predecible entre plataformas.

**Resultado esperado:** app y web se sienten relacionadas.

## 9. Épica 7: Cierre y validación del MVP

### 9.1 Validación funcional básica

**Prioridad:** Alta  
**Dependencia:** Funcionalidades principales completas

**Tareas:**

- Verificar que la navegación principal funciona.
- Verificar que la web carga las 5 secciones.
- Verificar que el minijuego principal termina correctamente.
- Verificar que el mensaje final conduce a la web.

**Resultado esperado:** el MVP se puede demostrar sin fallos graves.

### 9.2 Ajustes de consistencia

**Prioridad:** Media  
**Dependencia:** Validación funcional básica

**Tareas:**

- Corregir diferencias de tono o navegación.
- Ajustar textos confusos o largos.
- Revisar que web y app no se contradigan.

**Resultado esperado:** el producto final se presenta como un ecosistema coherente.

## 10. Fuera del MVP

Estas tareas no forman parte del backlog de implementación del MVP:

- Registro de usuarios.
- Inicio de sesión.
- Contadores avanzados de progreso.
- Más de un minijuego funcional.
- Sistema de logros.
- Recompensas persistentes.
- Personalización avanzada.
- Multilenguaje.
- Funciones sociales.
- Integraciones externas.
- Cobertura completa de toda la revista.
- Administración de contenido.

## 11. Orden recomendado de ejecución

1. Definir identidad común.
2. Cerrar estructura compartida de contenido.
3. Construir inicio y navegación principal.
4. Implementar las 5 secciones en web.
5. Implementar las 5 secciones en app.
6. Desarrollar el minijuego principal.
7. Integrar el mensaje final que lleva a la web.
8. Validar coherencia y corregir errores.

## 12. Resultado esperado del backlog

Al terminar este backlog, el proyecto deberá contar con:

- Un ecosistema con identidad única.
- Una web funcional con las 5 secciones.
- Una app móvil funcional con las 5 secciones y un minijuego principal.
- Un mensaje claro que conecte la app con la web.
- Un MVP demostrable antes del 10 de agosto.

