# 02 Estructura de navegación y secciones

**Producto:** Hypatia Kids Digital  
**Alcance:** MVP  
**Propósito:** Definir el orden de las secciones principales y la lógica general de navegación para la app móvil y la web.

## 1. Objetivo

Establecer una estructura común de navegación para ambos productos, de forma que la app móvil y la web se sientan parte del mismo ecosistema, pero con prioridades distintas según el contexto de uso.

La app móvil debe orientar al usuario hacia una experiencia rápida, lúdica e interactiva.  
La web debe orientar al usuario hacia una experiencia de consulta, lectura y profundización temática.

## 2. Secciones principales

Las 5 secciones base del MVP serán las siguientes:

1. **Dinosaurios**
2. **Paleontología y fósiles**
3. **Extinción y asteroide**
4. **Pangea y eras geológicas**
5. **Ciencia viva**

Estas secciones deben existir en ambos productos, aunque su contenido y comportamiento pueden variar según la plataforma.

## 3. Prioridad de aparición en la app móvil

En la app móvil, las secciones deben presentarse en el siguiente orden:

1. **Dinosaurios**
2. **Paleontología y fósiles**
3. **Extinción y asteroide**
4. **Pangea y eras geológicas**
5. **Ciencia viva**

### Motivo de este orden

- `Dinosaurios` debe ser la entrada principal porque es el tema más atractivo y reconocible para el público infantil.
- `Paleontología y fósiles` funciona como extensión natural del interés inicial y conecta bien con la idea del minijuego.
- `Extinción y asteroide` mantiene la narrativa central de la revista y aporta contexto científico.
- `Pangea y eras geológicas` introduce una capa más explicativa y de comprensión del tiempo geológico.
- `Ciencia viva` queda al final como una sección más amplia y transversal.

## 4. Prioridad de aparición en la web

En la web, las secciones deben presentarse en el siguiente orden:

1. **Dinosaurios**
2. **Extinción y asteroide**
3. **Paleontología y fósiles**
4. **Pangea y eras geológicas**
5. **Ciencia viva**

### Motivo de este orden

- `Dinosaurios` abre con el tema más reconocible y de mayor interés inmediato.
- `Extinción y asteroide` va después porque representa uno de los ejes más importantes del contenido resumido.
- `Paleontología y fósiles` acompaña la lectura con contexto científico y método.
- `Pangea y eras geológicas` aporta profundidad conceptual.
- `Ciencia viva` cierra como sección de expansión temática.

## 5. Descripción funcional por sección

### 5.1 Dinosaurios

Sección de entrada principal.

Debe contener:

- Resumen general sobre qué son los dinosaurios.
- Tipos básicos o categorías sencillas.
- Referencias a herbívoros y carnívoros.
- Relación con el minijuego principal en la app móvil.

### 5.2 Paleontología y fósiles

Sección educativa de soporte.

Debe contener:

- Qué hace un paleontólogo.
- Qué son los fósiles.
- Cómo se estudian los restos.
- Relación entre fósiles y reconstrucción científica.

### 5.3 Extinción y asteroide

Sección narrativa y científica central.

Debe contener:

- Resumen del evento de extinción masiva.
- Mención del asteroide.
- Consecuencias para la vida en la Tierra.
- Conexión con el cambio de era.

### 5.4 Pangea y eras geológicas

Sección de contexto histórico y geológico.

Debe contener:

- Explicación breve de Pangea.
- Idea general de la deriva continental.
- Referencia a las eras geológicas.
- Relación con la evolución de los seres vivos.

### 5.5 Ciencia viva

Sección transversal para temas de ciencia general.

Debe contener:

- Contenidos breves y educativos fuera del eje principal de dinosaurios.
- Temas como células, microbiota, ajolotes u otros contenidos de ciencia accesible.
- Material que amplíe el ecosistema sin romper la coherencia temática.

## 6. Comportamiento de la app móvil

La app móvil debe funcionar así:

- El usuario entra al inicio.
- Ve las 5 secciones como opciones principales.
- Elige una sección.
- Si la sección cuenta con minijuego, el usuario accede al minijuego.
- Al terminar el minijuego, el sistema muestra un mensaje de cierre.
- Ese mensaje debe invitar al usuario a conocer más en la web.

### Regla del MVP móvil

Solo una sección del MVP tendrá minijuego funcional completo.

La sección recomendada para ese minijuego es **Dinosaurios**.

## 7. Comportamiento de la web

La web debe funcionar así:

- El usuario entra al inicio.
- Ve las mismas 5 secciones.
- Elige una sección.
- Accede a un resumen del contenido de la revista sobre ese tema.
- No encuentra minijuegos ni actividades interactivas complejas.
- Puede regresar al inicio o seguir explorando otras secciones.

### Regla del MVP web

La web debe enfocarse únicamente en contenido resumido, lectura y continuidad educativa.

## 8. Regla de coherencia entre productos

Ambos productos deben compartir:

- Las mismas 5 secciones.
- El mismo orden conceptual base.
- La misma identidad verbal.
- Un mensaje de continuidad entre app y web.

La diferencia principal no debe estar en el tema, sino en la función:

- **App móvil:** aprender jugando.
- **Web:** aprender leyendo.

## 9. Conexión entre minijuego y web

Al finalizar el minijuego, el sistema debe mostrar un mensaje que:

- Reconozca que el usuario completó la actividad.
- Invite a seguir aprendiendo.
- Indique que en la web puede encontrar más información sobre el mismo tema.

Ese mensaje es parte esencial del ecosistema, porque convierte la app móvil en una puerta de entrada hacia la web.

## 10. Regla de prioridad de contenido

Cuando exista una duda de alcance, la prioridad será:

1. Mantener clara la navegación.
2. Mantener coherentes las 5 secciones.
3. Mantener funcional el minijuego principal.
4. Mantener resumido el contenido web.
5. Evitar agregar secciones nuevas antes de completar el MVP.
