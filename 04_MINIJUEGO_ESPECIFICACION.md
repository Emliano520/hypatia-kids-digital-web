# 04 Especificación del minijuego

**Producto:** Hypatia Kids Digital  
**Plataforma:** Aplicación móvil Android  
**Sección:** Dinosaurios  
**Nombre provisional:** Arma el dinosaurio  
**Alcance:** MVP

## 1. Propósito

Definir de forma precisa el minijuego principal del MVP para que pueda implementarse con bajo riesgo, mecánica simple y valor educativo suficiente.

El minijuego debe ser visual, fácil de entender y corto de completar. Su objetivo no es evaluar conocimiento avanzado, sino reforzar observación, asociación visual y relación básica entre partes de un dinosaurio.

## 2. Idea general

El usuario debe **armar la figura de un dinosaurio** colocando sus piezas o partes en el lugar correcto.

La experiencia debe sentirse como un rompecabezas simple:

- Se muestra una silueta, base o tablero.
- Se muestran piezas del dinosaurio.
- El usuario acomoda las piezas hasta completar la figura.
- Al terminar, el sistema reconoce el logro y lo invita a explorar la web.

## 3. Objetivo del juego

Lograr que el usuario complete la figura del dinosaurio de forma correcta dentro de una ronda corta y controlada.

El juego debe reforzar:

- observación visual,
- coordinación simple,
- reconocimiento de partes,
- relación entre forma y estructura.

## 4. Público objetivo

El minijuego está dirigido principalmente a:

- niñas y niños,
- usuarios familiares,
- visitantes del museo,
- usuarios del MVP que quieran una experiencia rápida y entretenida.

## 5. Mecánica principal

### 5.1 Inicio

Al entrar al minijuego, el sistema debe mostrar:

- el nombre del juego,
- una instrucción breve,
- el objetivo de la actividad.

### 5.2 Desarrollo

El usuario debe completar la figura del dinosaurio colocando las piezas en el lugar correcto.

El juego puede funcionar de una de estas dos maneras:

1. **Arrastrar y soltar piezas**
   - El usuario toma una pieza y la coloca en su espacio correspondiente.

2. **Seleccionar una pieza y ubicarla**
   - El usuario toca una pieza y luego toca la posición correcta.

Para el MVP se recomienda usar la versión más sencilla de implementar dentro del equipo disponible.

### 5.3 Cierre

Cuando el usuario complete correctamente la figura:

- el sistema debe reconocer el éxito,
- debe mostrar el dinosaurio completo,
- debe indicar que terminó la actividad,
- debe invitar a aprender más en la web.

## 6. Estructura de ronda

El minijuego debe funcionar con **3 rondas cortas**.

### Configuración del MVP

- **Número de rondas:** 3.
- **Número de piezas por ronda:** entre 3 y 5 piezas máximo.
- **Duración estimada por ronda:** corta, para que la experiencia no se vuelva pesada.
- **Duración total esperada:** breve, ideal para una sesión rápida y amigable.

### Regla de simplicidad

El MVP no debe incluir niveles largos, temporizadores agresivos ni dificultad progresiva compleja.

### Dinosaurios sugeridos para las 3 rondas

1. **Tyrannosaurus Rex**
2. **Triceratops**
3. **Diplodocus**

La selección definitiva puede ajustarse si un dinosaurio resulta más fácil de representar visualmente, pero la lógica de las 3 rondas debe mantenerse.

## 7. Comportamiento esperado

### Si el usuario acierta

- La pieza queda colocada correctamente.
- El sistema muestra una respuesta positiva breve.
- El usuario puede continuar con la siguiente pieza.

### Si el usuario se equivoca

- El sistema debe evitar bloquear al usuario.
- La pieza debe regresar a su estado anterior o permanecer sin validar.
- Debe mostrarse una guía corta o indicación visual.

### Si completa el juego

- El sistema muestra mensaje de felicitación.
- El sistema invita a visitar la web.
- El sistema ofrece opción de volver a jugar o regresar al menú.

## 8. Flujo completo del minijuego

### Ronda 1

- Se presenta el primer dinosaurio.
- El usuario arma la figura.
- El sistema valida que la figura está completa.
- Se muestra un mensaje breve de logro.
- Se muestra un texto breve de retroalimentación sobre ese dinosaurio.
- El usuario avanza a la siguiente ronda mediante un botón de continuidad.

**Mensaje de logro sugerido:**

¡Lo armaste correctamente!

**Texto de retroalimentación sugerido:**

¿Sabías que? El Tyrannosaurus Rex era un dinosaurio carnívoro. Sus dientes eran muy grandes y puntiagudos, perfectos para atrapar a sus presas. ¡Por eso es uno de los dinosaurios más famosos del Cretácico!

**Botón sugerido:**

Siguiente dinosaurio

### Ronda 2

- Se presenta el segundo dinosaurio.
- El usuario repite la misma mecánica.
- El sistema valida que la figura está completa.
- Se muestra un mensaje breve de logro.
- Se muestra otro texto breve de retroalimentación.
- El usuario avanza a la tercera ronda mediante un botón de continuidad.

**Mensaje de logro sugerido:**

¡Muy bien, otro dinosaurio completo!

**Texto de retroalimentación sugerido:**

El Triceratops vivió durante el Cretácico, una época en la que existieron algunos de los dinosaurios más conocidos. Sus tres cuernos y su gran gola lo hacían verse muy poderoso y fácil de reconocer.

**Botón sugerido:**

Siguiente dinosaurio

### Ronda 3

- Se presenta el tercer dinosaurio.
- El usuario completa la última figura.
- El sistema valida que la figura está completa.
- Se muestra un mensaje final de logro.
- Se muestra el texto final de retroalimentación.
- Se muestra la invitación para visitar la web y aprender más.
- El usuario puede elegir visitar la web o regresar al menú.

**Mensaje de logro sugerido:**

¡Excelente, completaste todos los dinosaurios!

**Texto de retroalimentación sugerido:**

El Diplodocus era un dinosaurio herbívoro, es decir, se alimentaba de plantas, frutos y follaje. Su cuello largo le ayudaba a alcanzar comida en lugares altos. ¡Muy bien! Si quieres descubrir más sobre los dinosaurios, visita el sitio web de Hypatia Kids Digital.

**Botones sugeridos:**

- Visitar sitio web
- Volver al menú

### Regla de transición

Entre rondas, la transición debe ser clara y breve. El avance no debe ser automático inmediato, ya que el usuario necesita tiempo para leer la retroalimentación. No se requieren menús intermedios complejos ni pantallas adicionales innecesarias.

## 9. Elementos necesarios

El minijuego debe contar como mínimo con:

- una pantalla de instrucciones,
- una zona de juego,
- piezas del dinosaurio,
- un estado de retroalimentación,
- un cierre final,
- un regreso claro al menú o inicio.

## 10. Contenido visual

El minijuego debe usar contenido visual simple y claro:

- una silueta base,
- piezas del dinosaurio,
- un dinosaurio completo al finalizar,
- mensajes cortos de apoyo.

No es necesario incluir animaciones complejas, física avanzada ni ilustraciones excesivamente detalladas.

## 11. Dinosaurio recomendado

Para el MVP, el dinosaurio debe seleccionarse por estos criterios:

- ser visualmente reconocible,
- tener una forma fácil de reconstruir,
- permitir un rompecabezas con pocas piezas,
- estar alineado con la temática general de la revista.

La selección final del dinosaurio puede hacerse durante la producción, pero debe mantenerse dentro de una opción simple de representar y montar.

## 12. Reglas del minijuego

- El usuario debe poder iniciar la actividad sin registro.
- El usuario debe entender qué hacer con una instrucción breve.
- El juego debe poder completarse en poco tiempo.
- El usuario no debe quedar atrapado en un estado sin salida.
- El mensaje final debe conectar con la web.
- El minijuego debe ser autosuficiente dentro del MVP.

## 13. Qué no debe hacer

El minijuego no debe incluir:

- temporizadores estrictos,
- puntajes complejos,
- sistema de vidas,
- múltiples niveles,
- minijuegos dentro del minijuego,
- reglas difíciles de entender,
- mecánicas de conocimiento directo tipo examen,
- dependencia de internet,
- registro de progreso persistente.

## 14. Criterios de aceptación

El minijuego se considerará listo cuando:

- el usuario entienda la instrucción inicial,
- pueda completar la actividad sin ayuda externa,
- el juego reconozca aciertos y errores básicos,
- el cierre del juego se muestre correctamente,
- el mensaje final invite a visitar la web,
- la experiencia funcione como una actividad corta y agradable.

## 15. Riesgos funcionales

- Si se agregan demasiadas piezas, el juego se vuelve lento o confuso.
- Si la interacción es demasiado libre, la lógica puede complicarse.
- Si la validación es demasiado estricta, el usuario se frustra.
- Si la retroalimentación es insuficiente, el juego pierde claridad.
- Si el dinosaurio elegido es demasiado complejo, aumenta el esfuerzo de implementación.

## 16. Recomendación de implementación

Para este MVP, la versión más segura es una experiencia con:

- pocas piezas,
- una sola figura principal,
- retroalimentación clara,
- cierre directo,
- transición inmediata hacia la invitación de explorar la web.

La intención es maximizar estabilidad, velocidad de desarrollo y claridad para el usuario.
