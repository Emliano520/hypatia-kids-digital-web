# 09. Especificación textual de pantallas

## 1. Propósito del documento

Este documento define, de forma textual y funcional, las pantallas necesarias para el MVP de **Hypatia Kids Digital**.

Su objetivo es servir como guía previa al diseño visual y a la implementación técnica, indicando qué debe mostrar cada pantalla, qué acciones podrá realizar el usuario y cómo debe comportarse el sistema.

Este documento no incluye diseño gráfico, wireframes, prototipos visuales, código ni selección adicional de tecnologías.

## 2. Alcance de la especificación

La especificación cubre las pantallas mínimas necesarias para:

- El sitio web informativo basado en la revista.
- La aplicación móvil Android orientada al Museo de Ciencias de Morelos.
- La conexión funcional entre la app móvil y el sitio web.
- El flujo completo del minijuego **Arma el dinosaurio**.

El alcance se limita al MVP definido para entrega antes del 10 de agosto.

## 3. Principios generales de pantallas

Todas las pantallas deben cumplir con los siguientes principios:

- Usar un lenguaje claro, curioso y apropiado para niñas y niños.
- Mantener coherencia entre web y app en nombres de secciones, tono y recursos visuales.
- Evitar saturar al usuario con demasiada información en una sola pantalla.
- Priorizar navegación simple y directa.
- Permitir regresar fácilmente a una pantalla anterior o al inicio.
- Reutilizar contenido, identidad visual y recursos siempre que sea posible.
- Diferenciar claramente entre contenido informativo y acciones interactivas.

## 4. Pantallas del sitio web

El sitio web será el producto principal del ecosistema. Su función es presentar contenido educativo resumido y enriquecido a partir de la revista, organizado en cinco secciones.

### 4.1 Pantalla de inicio web

#### Objetivo

Presentar el proyecto **Hypatia Kids Digital**, introducir el contenido científico de la revista y permitir el acceso a las cinco secciones principales.

#### Usuario principal

Visitante general, docente, padre, madre o estudiante.

#### Elementos visibles

- Nombre del proyecto.
- Mensaje introductorio breve.
- Acceso visible a las cinco secciones:
  - Dinosaurios.
  - Extinción y asteroide.
  - Paleontología y fósiles.
  - Pangea y eras geológicas.
  - Ciencia viva.
- Breve explicación del objetivo del sitio.
- Acceso a sección de créditos o información del proyecto.

#### Acciones disponibles

- Entrar a cualquiera de las cinco secciones.
- Navegar hacia la información del proyecto o créditos.
- Volver al inicio desde cualquier otra pantalla del sitio.

#### Comportamiento esperado

- Al seleccionar una sección, el usuario debe llegar a la página informativa correspondiente.
- La pantalla debe comunicar rápidamente que el sitio está relacionado con ciencia, curiosidad y aprendizaje infantil.
- No debe depender de que el usuario conozca previamente la revista.

#### Qué evitar

- No mostrar todo el contenido de la revista en el inicio.
- No incluir minijuegos en la web dentro del MVP.
- No usar textos largos que dificulten la entrada rápida a las secciones.

### 4.2 Pantalla de sección web

#### Objetivo

Mostrar el contenido educativo correspondiente a una sección específica, con un texto amplio, claro y adaptado para niñas y niños.

#### Usuario principal

Niño, docente, padre, madre o visitante interesado en aprender más sobre un tema.

#### Secciones aplicables

Esta estructura aplica para:

- Dinosaurios.
- Extinción y asteroide.
- Paleontología y fósiles.
- Pangea y eras geológicas.
- Ciencia viva.

#### Elementos visibles

- Título de la sección.
- Texto principal de la sección.
- Imagen, ilustración o recurso visual representativo, si está disponible.
- Enlaces o accesos para cambiar a otra sección.
- Opción para volver al inicio.

#### Acciones disponibles

- Leer el contenido de la sección.
- Cambiar a otra sección.
- Regresar al inicio.

#### Comportamiento esperado

- Cada sección debe mostrar únicamente el contenido correspondiente a su tema.
- El contenido debe mantener un tono curioso, educativo y accesible.
- La lectura debe ser más amplia que en la app móvil.
- El usuario debe poder identificar fácilmente en qué sección se encuentra.

#### Qué evitar

- No incluir actividades interactivas complejas.
- No mezclar contenido de varias secciones sin una razón clara.
- No copiar la revista de forma desordenada; el contenido debe estar adaptado y organizado.

### 4.3 Pantalla de créditos o acerca del proyecto

#### Objetivo

Explicar brevemente el origen del proyecto, su relación con la revista y reconocer a las instituciones o personas involucradas.

#### Usuario principal

Visitante general, docente, evaluador académico o representante institucional.

#### Elementos visibles

- Nombre del proyecto.
- Descripción breve del ecosistema digital.
- Mención del Museo de Ciencias de Morelos como interesado principal de la app.
- Mención del proyecto de estadías profesionales.
- Créditos de contenido, desarrollo o instituciones, según corresponda.
- Opción para volver al inicio.

#### Acciones disponibles

- Leer información general del proyecto.
- Regresar al inicio.

#### Comportamiento esperado

- La pantalla debe ser breve y formal.
- Debe dejar claro que el sitio y la app forman parte de un mismo ecosistema.

#### Qué evitar

- No convertir esta pantalla en una justificación extensa del proyecto.
- No incluir información técnica de implementación.

## 5. Pantallas de la aplicación móvil

La aplicación móvil funcionará como prototipo funcional para el Museo de Ciencias de Morelos. Su objetivo principal es demostrar el potencial educativo e interactivo del proyecto mediante un minijuego funcional basado en la sección de Dinosaurios.

### 5.1 Pantalla de inicio app

#### Objetivo

Dar la bienvenida al usuario y permitir el acceso rápido a las secciones de la app.

#### Usuario principal

Niña o niño visitante del museo.

#### Elementos visibles

- Nombre del proyecto.
- Mensaje breve de bienvenida.
- Botón principal para comenzar.
- Elemento visual relacionado con ciencia, dinosaurios o exploración.

#### Acciones disponibles

- Iniciar la experiencia.

#### Comportamiento esperado

- Al tocar el botón principal, el usuario debe avanzar a la pantalla de selección de secciones.
- La pantalla debe sentirse lúdica, clara y fácil de entender.

#### Qué evitar

- No solicitar registro.
- No pedir datos personales.
- No mostrar instrucciones largas.

### 5.2 Pantalla de selección de secciones

#### Objetivo

Permitir que el usuario elija uno de los cinco temas principales del ecosistema.

#### Usuario principal

Niña o niño.

#### Elementos visibles

- Título breve que invite a elegir un tema.
- Cinco opciones de sección:
  - Dinosaurios.
  - Paleontología y fósiles.
  - Extinción y asteroide.
  - Pangea y eras geológicas.
  - Ciencia viva.
- Nombre de cada sección.
- Descripción corta o frase atractiva para cada sección.
- Elemento visual o icono por sección, si está disponible.

#### Acciones disponibles

- Seleccionar una sección.
- Volver al inicio, si aplica.

#### Comportamiento esperado

- Al seleccionar **Dinosaurios**, el usuario debe avanzar al detalle de sección con acceso al minijuego.
- Al seleccionar cualquier otra sección, el usuario debe ver una pantalla breve de detalle informativo.
- La pantalla debe dejar claro que Dinosaurios contiene el minijuego disponible en el MVP.

#### Qué evitar

- No prometer minijuegos en secciones que no los tienen.
- No bloquear el acceso a las secciones sin minijuego.
- No mostrar contenido extenso en esta pantalla.

### 5.3 Pantalla de detalle de sección app

#### Objetivo

Mostrar una introducción breve de la sección elegida y, cuando corresponda, permitir iniciar el minijuego.

#### Usuario principal

Niña o niño.

#### Elementos visibles

- Título de la sección seleccionada.
- Texto breve de introducción.
- Imagen o ilustración representativa, si está disponible.
- Botón para iniciar minijuego, únicamente en la sección Dinosaurios.
- Botón o enlace para volver a la selección de secciones.

#### Acciones disponibles

- Iniciar el minijuego si la sección es Dinosaurios.
- Volver a la selección de secciones.

#### Comportamiento esperado

- En Dinosaurios, la pantalla debe preparar al usuario para jugar **Arma el dinosaurio**.
- En las demás secciones, la pantalla debe presentar una descripción corta y orientar al usuario a explorar más en el sitio web si se considera necesario.

#### Qué evitar

- No incluir textos largos de la web dentro de la app.
- No crear actividades falsas o botones sin funcionalidad.

### 5.4 Pantalla de instrucciones del minijuego

#### Objetivo

Explicar de manera sencilla cómo jugar **Arma el dinosaurio** antes de iniciar la primera ronda.

#### Usuario principal

Niña o niño.

#### Elementos visibles

- Nombre del minijuego.
- Instrucción breve sobre la mecánica.
- Indicación de que habrá tres dinosaurios por armar.
- Botón para comenzar.
- Opción para regresar al detalle de Dinosaurios.

#### Acciones disponibles

- Comenzar el minijuego.
- Regresar a la sección Dinosaurios.

#### Comportamiento esperado

- Al comenzar, el sistema debe iniciar la ronda 1.
- El usuario debe entender que debe colocar piezas para completar el dinosaurio.

#### Texto sugerido

“¡Arma tres dinosaurios! Coloca cada pieza en su lugar y descubre un dato curioso al terminar cada ronda.”

#### Qué evitar

- No explicar reglas complejas.
- No incluir información científica extensa antes de jugar.

### 5.5 Pantalla de ronda del minijuego

#### Objetivo

Permitir que el usuario arme el dinosaurio correspondiente a la ronda actual.

#### Usuario principal

Niña o niño.

#### Rondas del MVP

- Ronda 1: Tyrannosaurus Rex.
- Ronda 2: Triceratops.
- Ronda 3: Diplodocus.

#### Elementos visibles

- Indicador de ronda.
- Nombre del dinosaurio actual.
- Área de armado.
- Piezas disponibles.
- Señal visual de progreso, si aplica.
- Botón para volver o salir del minijuego.

#### Acciones disponibles

- Seleccionar, mover o colocar piezas.
- Completar el dinosaurio.
- Salir del minijuego.

#### Comportamiento esperado

- El sistema debe validar cuando el dinosaurio esté armado correctamente.
- Al completar la ronda, debe mostrarse un mensaje breve de confirmación.
- Después de la confirmación, debe mostrarse la retroalimentación educativa correspondiente.
- El usuario no debe avanzar a la siguiente ronda sin completar la actual.

#### Mensaje de confirmación sugerido

“¡Muy bien! Armado correctamente.”

#### Qué evitar

- No castigar errores de forma negativa.
- No usar temporizador obligatorio.
- No exigir precisión excesiva que pueda frustrar al usuario.
- No hacer que el usuario repita la ronda si ya completó correctamente el dinosaurio.

### 5.6 Pantalla de retroalimentación del minijuego

#### Objetivo

Mostrar un texto educativo breve después de completar cada dinosaurio.

#### Usuario principal

Niña o niño.

#### Elementos visibles

- Mensaje de logro.
- Nombre del dinosaurio completado.
- Texto educativo correspondiente.
- Botón para continuar.

#### Acciones disponibles

- Pasar a la siguiente ronda.
- En la última ronda, avanzar al cierre del minijuego.

#### Comportamiento esperado

- Después de completar Tyrannosaurus Rex, el usuario debe ver su texto educativo y avanzar a Triceratops.
- Después de completar Triceratops, el usuario debe ver su texto educativo y avanzar a Diplodocus.
- Después de completar Diplodocus, el usuario debe ver su texto educativo y avanzar al cierre con invitación al sitio web.

#### Textos educativos

##### Tyrannosaurus Rex

¿Sabías que? El Tyrannosaurus Rex fue uno de los dinosaurios carnívoros más famosos. Tenía dientes grandes y puntiagudos que le ayudaban a alimentarse de otros animales. Vivió durante el periodo Cretácico, hace millones de años, cuando la Tierra era muy diferente a como la conocemos hoy.

##### Triceratops

El Triceratops es fácil de reconocer por sus tres cuernos y la gran placa que tenía detrás de la cabeza. Aunque parecía muy fuerte e imponente, era herbívoro: se alimentaba de plantas. También vivió durante el Cretácico, el último periodo de la era de los dinosaurios.

##### Diplodocus

El Diplodocus era un dinosaurio herbívoro de cuello muy largo. Gracias a su tamaño podía alcanzar hojas y plantas que otros animales no alcanzaban. Si quieres seguir descubriendo más sobre dinosaurios, fósiles y la vida antigua de la Tierra, visita nuestro sitio web y continúa la aventura científica.

#### Qué evitar

- No mostrar textos demasiado largos.
- No usar lenguaje técnico sin explicación.
- No interrumpir el flujo con demasiadas pantallas intermedias.

### 5.7 Pantalla de cierre del minijuego

#### Objetivo

Felicitar al usuario por completar las tres rondas e invitarlo a visitar el sitio web para aprender más.

#### Usuario principal

Niña o niño, con posible acompañamiento de docente, padre o madre.

#### Elementos visibles

- Mensaje de felicitación.
- Indicación de que completó los tres dinosaurios.
- Invitación a visitar el sitio web.
- Botón para visitar el sitio web.
- Botón para volver al menú o selección de secciones.

#### Acciones disponibles

- Abrir el sitio web.
- Volver al menú de secciones.

#### Comportamiento esperado

- Si el usuario elige visitar el sitio web, la app debe dirigirlo al contenido web relacionado con Dinosaurios cuando sea posible.
- Si el usuario decide volver al menú, debe regresar a la selección de secciones.
- La experiencia debe cerrar de forma positiva y motivadora.

#### Texto sugerido

“¡Explorador completado! Armamos tres dinosaurios y descubrimos datos increíbles. ¿Quieres aprender más sobre ellos? Visita el sitio web de Hypatia Kids Digital.”

#### Qué evitar

- No obligar al usuario a abrir el sitio web.
- No cerrar la app automáticamente.
- No mostrar enlaces confusos o sin contexto.

## 6. Estados generales de pantalla

### 6.1 Estado inicial

Cada pantalla debe cargar con la información mínima necesaria para que el usuario entienda dónde está y qué puede hacer.

### 6.2 Estado de interacción

Cuando el usuario seleccione botones, piezas o secciones, el sistema debe responder de forma visible y clara.

### 6.3 Estado de error

Si ocurre un error, el mensaje debe ser simple, amable y no técnico.

Ejemplo:

“Algo no salió bien. Intenta de nuevo.”

### 6.4 Estado sin recurso visual

Si una imagen o recurso visual no está disponible, la pantalla debe seguir funcionando con texto y estructura básica.

### 6.5 Estado de salida

Cuando el usuario quiera salir de una actividad, debe poder regresar a una pantalla clara, como el menú de secciones o el inicio.

## 7. Relación entre pantallas web y app

La app y la web deben sentirse parte del mismo ecosistema, aunque tengan funciones distintas.

### 7.1 Relación funcional

- La app presenta secciones breves y un minijuego.
- La web presenta contenido más amplio por sección.
- El minijuego debe funcionar como puente hacia el sitio web.

### 7.2 Relación de contenido

- Los nombres de las secciones deben ser los mismos en app y web.
- La sección Dinosaurios debe tener correspondencia directa entre minijuego y página web.
- Los textos de la app deben ser más breves que los textos de la web.

### 7.3 Relación de experiencia

- La app debe despertar curiosidad.
- La web debe ampliar el aprendizaje.
- Ambas plataformas deben mantener un tono infantil, educativo y científico.

## 8. Reglas de navegación

- Desde el inicio web se puede acceder a cualquier sección web.
- Desde cualquier sección web se debe poder volver al inicio.
- Desde el inicio app se accede a selección de secciones.
- Desde selección de secciones se accede al detalle de cada sección.
- Desde detalle de Dinosaurios se accede al minijuego.
- El minijuego avanza en orden fijo: Tyrannosaurus Rex, Triceratops y Diplodocus.
- Al finalizar el minijuego, el usuario puede visitar el sitio web o volver al menú.
- Las secciones sin minijuego no deben llevar a pantallas de juego.

## 9. Criterios de aceptación por pantalla

### 9.1 Web

- La pantalla de inicio permite acceder a las cinco secciones.
- Cada sección muestra título, texto correspondiente y navegación básica.
- La pantalla de créditos explica brevemente el proyecto.
- El usuario puede regresar al inicio desde las secciones principales.
- El contenido web es más amplio que el contenido de la app.

### 9.2 App

- La pantalla de inicio permite comenzar la experiencia.
- La selección de secciones muestra las cinco secciones definidas.
- Dinosaurios permite iniciar el minijuego.
- Las demás secciones muestran información breve sin prometer juegos.
- El minijuego tiene tres rondas en orden fijo.
- Cada ronda muestra confirmación al completarse correctamente.
- Cada ronda muestra retroalimentación educativa.
- La última ronda invita a visitar el sitio web.
- El usuario puede volver al menú después de terminar.

## 10. Fuera del alcance de este documento

Este documento no define:

- Diseño visual final.
- Paleta de colores.
- Tipografías.
- Wireframes.
- Mockups.
- Componentes técnicos.
- Código.
- Animaciones específicas.
- Arquitectura de software.
- Publicación en tiendas.
- Panel administrativo.

## 11. Próximo paso recomendado

Con esta especificación aprobada, el siguiente paso natural será definir una guía visual mínima del MVP, incluyendo estilo general, referencias de tono visual, criterios para ilustraciones, uso de colores, botones, tarjetas y jerarquía visual.

Esa guía permitirá comenzar la implementación web y móvil con mayor coherencia sin necesidad de diseñar todavía un prototipo de alta fidelidad.
