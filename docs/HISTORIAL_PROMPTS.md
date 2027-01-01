# Historial de Prompts e Iteración con IA — StepMind Web

Registro cronológico y estructurado de las instrucciones (*prompts*) utilizadas durante la fase de diseño, arquitectura y maquetación de **StepMind Web** para la asignatura de **Ingeniería Web 1 (UAX)**. Los prompts han sido redactados de forma clara para documentar el proceso iterativo de toma de decisiones, corrección de errores y control de calidad asistido por IA.

---

## Fase 1 — Análisis del producto original y exploración visual inicial

### Prompt 1 · Exploración de StepMind y primeras 4 propuestas creativas
> **Prompt:** «Antes de empezar a codificar nada en `stepmind-web`, revisa el proyecto principal **StepMind** para conocer su identidad visual, sus mundos y su propuesta de valor. Como esta web será la página de acceso y venta de la app, prepara 4 propuestas creativas de diseño de landing page con enfoque comercial, efecto parallax narrativo al hacer scroll (contando una historia al ser un juego), bloque de productos/planes y botones limpios sin bordes pesados.»
>
> **Resultado y decisión:** Se analizaron el catálogo de 9 mundos 3D, los planes familiares y los requisitos de `RUBRICA.md`. Se generaron 4 prototipos interactivos iniciales (*El Despegue del Cohete*, *El Libro Mágico*, *Arcade Cósmico* y *El Mapa del Tesoro*). Tras revisarlos, se descartaron por resultar demasiado genéricos y depender de iconos simples en lugar de los assets 3D reales del proyecto.

---

## Fase 2 — Auditoría e instalación de *skills* de diseño profesional

### Prompt 2 · Evaluación de repositorios de *skills* de diseño para agentes de IA
> **Prompt:** «Ninguno de los 4 bocetos iniciales termina de convencerme. Evalúa estos cinco repositorios de *skills* de diseño (`vercel-labs/agent-skills`, `pbakaus/impeccable`, `elayadesign/ai-design-skills`, `ConardLi/garden-skills` y `nextlevelbuilder/ui-ux-pro-max-skill`) y dime cuáles aportan valor real para elevar el nivel visual de nuestra landing sin generar reglas contradictorias.»
>
> **Resultado y decisión:** Se seleccionó el combo óptimo para HTML5/CSS3/JS vanilla: `ui-ux-pro-max-skill` (sistema de diseño y UX), `landing-page-design` de `elayadesign` (estructura y conversión) e `impeccable` (dirección de arte y eliminación de patrones genéricos de IA). Se decidió reservar `garden-skills` para el proyecto de generación de vídeo y descartar `vercel-labs` por estar centrado en React/Next.js.

### Prompt 3 · Estrategia de instalación (global vs. proyecto) y compatibilidad multi-herramienta
> **Prompt:** «Antes de instalar nada, indícame si conviene instalar las *skills* de diseño a nivel de proyecto o a nivel global para reutilizarlas en otros proyectos sin ensuciar el repositorio universitario, y enlaza también el acceso para OpenCode 2.»
>
> **Resultado y decisión:** Se instalaron las 3 *skills* de diseño de forma global (`~/.agents/skills/` enlazadas mediante symlinks en `~/.gemini/config/skills/` y `~/.config/opencode/skills/`), evitando añadir archivos ajenos a la entrega final de `stepmind-web`.

---

## Fase 3 — Rediseño desde cero con assets 3D reales y definición de la fusión A + C

### Prompt 4 · Cuatro nuevas direcciones visuales desde cero aplicando las *skills*
> **Prompt:** «Empezando de cero y aplicando las *skills* recién instaladas, genera 4 nuevas variantes de landing para StepMind evitando clichés de plantillas genéricas y utilizando los assets 3D reales del proyecto.»
>
> **Resultado y decisión:** Se crearon 4 direcciones editoriales (*Cine Diorama*, *Museo de Juguetes 3D*, *Observatorio Nocturno 3D* y *Revista Split-Screen*). Se eligió fusionar **Propuesta A (Cine Diorama)** y **Propuesta C (Observatorio Nocturno)**.

### Prompt 5 · Definición del *scrollytelling* de la fusión A + C
> **Prompt:** «Fusiona el fondo espacial 3D de la Propuesta C con la narrativa de cortinas de la Propuesta A. En el Hero, bloquea la pantalla mientras los 9 mundos 3D desfilan al hacer scroll; después, que el cohete 3D nos acompañe por cada uno de los 9 mundos explicando sus juegos con imágenes representativas alternando izquierda y derecha, manteniendo el planeta 3D fijo a un lado sobre fondo transparente y el cielo siempre tocando la parte baja de la pantalla. Al terminar los mundos, que suba la sección clara estilo A con métricas, historia pedagógica, Panel de Padres, planes, reseñas y acceso/contacto.»
>
> **Resultado y decisión:** Se acordó una estrategia **híbrida de 3D** (renders `.webp` ligeros en el Hero + carga bajo demanda de los modelos `.glb` reales con `<model-viewer>` al entrar en cada mundo) y la integración completa de los formularios requeridos en la rúbrica UAX.

---

## Fase 4 — Refinamiento del Hero interactivo, prueba en PNG y primera maquetación

### Prompt 6 · Físicas detalladas del Hero a pantalla completa
> **Prompt:** «Para el Hero a pantalla completa quiero: fila de los 9 mundos 3D que entren desde abajo y queden flotando; avance al hacer scroll vertical hacia abajo con inercia suave; el mundo central se agranda y queda nítido mientras los laterales se encogen y desenfocan; parallax de ratón donde los mundos más lejanos se muevan más que los cercanos; giro sutil del planeta central al pasar el ratón por encima (sin hacer un 360°); fondo con nubes en distintos planos de profundidad (grandes delante, pequeñas y difuminadas detrás); botón CTA visible para entrar a jugar gratis y solo una frase corta abajo indicando hacer scroll.»
>
> **Resultado y decisión:** Se ajustó el comportamiento para garantizar que el scroll vertical funcione de forma 100 % nativa tanto en móvil como en escritorio sin bloquear al usuario, y se generó una captura completa en PNG (`1440×5200`) para validar la jerarquía visual antes de maquetar.

### Prompt 7 · Creación de la primera maquetación estática aislada (`maquetacion/`)
> **Prompt:** «Con el diseño validado, genera la primera maquetación en una carpeta aparte (`maquetacion/`) usando solo HTML5, CSS3 y JavaScript vanilla (sin PHP todavía). Que cada mundo aparezca en modo parallax ocupando la pantalla al desvanecerse el Hero, con el planeta 3D flotando mientras lees y el cohete 3D acompañándonos durante todo el recorrido. Levanta un servidor local en un puerto libre para probarlo en PC y móvil.»
>
> **Resultado y decisión:** Se creó `maquetacion/` con HTML5 semántico, CSS3 modular, carga híbrida de `.glb` y servidor local en el puerto `8090` (al estar el `8080` ocupado por Docker).

---

## Fase 5 — Correcciones tras pruebas reales en navegador (PC y móvil)

### Prompt 8 · Corrección visual de nubes, fondo, separación de mundos, catálogo completo de juegos y salida lateral
> **Prompt:** «Tras probar la maquetación en directo, aplica estas mejoras:
> 1. **Nubes delanteras:** deben quedarse siempre en primera capa en la parte baja de la pantalla, moviéndose sutilmente de lado a lado sin subir nunca al hacer scroll.
> 2. **Franja negra inferior:** corrige el desplazamiento vertical del fondo galáctico para que cubra siempre el 100 % de la pantalla sin mostrar cortes negros abajo.
> 3. **Luminosidad y contraste entre secciones:** da un poco más de luz al Hero principal y añade un fondo translúcido un poco más opaco con sombra a cada mundo en la descripción para que se distinga claramente el corte entre un mundo y el siguiente.
> 4. **Juegos desglosados uno a uno:** no agrupes juegos; explica cada juego de cada mundo de forma individual indicando qué hace y cuál es su propósito pedagógico.
> 5. **Transición parallax lateral reversible en los mundos:** al hacer scroll hacia abajo saliendo de un mundo, en lugar de subir de forma convencional, el planeta 3D debe desplazarse hacia su lado difuminándose y el bloque de texto hacia el lado contrario; al hacer scroll hacia arriba, el efecto se invierte exactamente igual.
> 6. **Historial de prompts:** crea y mantén actualizado este documento en `docs/HISTORIAL_PROMPTS.md` para integrarlo en la documentación final de la asignatura.»
>
> **Resultado y decisión:** Se corrigió el fondo fijo para eliminar la franja negra, se separaron las nubes frontales a una capa fija inferior con movimiento lateral suave, se incorporaron paneles translúcidos con sombra diferenciada por mundo, se desglosaron los juegos individuales de los 9 mundos y se programó la transición parallax lateral reversible (scroll abajo/arriba).

### Prompt 9 · Optimización de rendimiento (60 fps), dirección del parallax, fondo *full-width* sutil y responsive
> **Prompt:** «La maquetación iba muy lenta al hacer scroll; diagnostica la causa y optimízala. Además: invierte la lógica de entrada/salida para que el mundo nuevo entre unido desde abajo y sea únicamente el mundo saliente el que se separe hacia los lados al desaparecer; cambia el fondo de cada mundo a *full-width* y *full-height* con una transparencia muy sutil para ganar espacio de contenido; pule el diseño responsive para tablet y móvil y revisa la IP de red local para probar desde el teléfono.»
>
> **Resultado y decisión:** Se identificaron tres cuellos de botella en GPU (`backdrop-filter: blur(14px)` en los 9 paneles, `filter: blur()` animado fotograma a fotograma y hasta 9 contextos WebGL `<model-viewer>` activos a la vez). Se eliminaron los `blur` dinámicos en scroll, se limitó el 3D WebGL a un **único `<model-viewer>` activo** en el mundo visible (volviendo a WebP fuera de pantalla), se amplió cada mundo a *full-width/full-height* con lavado translúcido sutil, se ajustó la separación lateral solo para el mundo saliente y se añadió adaptación específica para tablet (`≤ 1024 px`) y móvil (`≤ 640 px`).

### Prompt 10 · Rediseño de fluidez (carga diferida por mundo), planetas del Hero más grandes y salida fija dividida
> **Prompt:** «Todavía noto lentitud al hacer scroll. Revisa qué la causa y haz que las secciones de los mundos se vayan cargando dinámicamente a medida que el usuario llega a ellas. Además: haz los planetas del Hero bastante más grandes para que tengan presencia real; y corrige el comportamiento de los mundos para que la sección quede fija en pantalla mientras solo sube el texto de los juegos, y al terminar el texto se abra hacia los lados difuminándose en el sitio, apareciendo el siguiente mundo desde abajo justo al 50 % del difuminado.»
>
> **Resultado y decisión:** Se eliminaron todos los `filter: drop-shadow()`, `mix-blend-mode: screen` y la carga automática de WebGL `.glb` durante el scroll (que congelaba el hilo principal al compilar *shaders* cada vez que entraba un mundo); ahora el 3D `.glb` se activa bajo clic («Girar en 3D») y cada mundo se hidrata dinámicamente en el DOM con `IntersectionObserver` solo al acercarse. Se ampliaron los planetas del Hero a 370 px (hasta ~460 px en el centro) y se implementó el sistema de pistas fijas (`sticky`) con scroll interno de juegos y apertura lateral solapada al 50 % del difuminado.

### Prompt 11 · Arquitectura de cortinas superpuestas (*stacked parallax*) entre mundos
> **Prompt:** «Las secciones de los mundos no deben ir simplemente una detrás de otra, sino sobreponerse unas sobre otras con efecto parallax de cortina (como sube la sección final de Padres sobre el último mundo y como en la Propuesta A).»
>
> **Resultado y decisión:** Se asignó `z-index` ascendente (`11` a `19`, más `35` para la cortina de Padres) y solapamiento vertical controlado (`margin-top` negativo) para que cada nuevo mundo suba desde abajo **por encima** del mundo anterior mientras el saliente se abre suavemente hacia los lados y se desvanece por detrás.

### Prompt 12 · Virtualización real (desmontaje de secciones salientes) y eliminación de huecos laterales
> **Prompt:** «Al entrar la siguiente sección sigue viéndose el fondo de la sección anterior con unos huecos laterales; en cuanto una sección termine de desvanecerse, elimínala por completo (fondo, textos y nodos) para ahorrar GPU y que la página no se haga más pesada al bajar.»
>
> **Resultado y decisión:** Se eliminó el `scale()` sobre `.world-stage` (que provocaba los huecos laterales), se aplicó desvanecimiento total de la sección saliente (incluido su fondo) y se implementó **virtualización real del DOM**: tanto el Hero (al desvanecerse) como cada mundo (al llegar al 99 % de salida o salir del viewport) se desmontan completamente (`unmountWorldTrack`), liberando 100 % de memoria y GPU, y se vuelven a montar instantáneamente si el usuario hace scroll hacia arriba.

### Prompt 13 · Centrado vertical equilibrado en mundos cortos e identidad de marca en el Hero sin menú invasivo
> **Prompt:** «En los mundos con menos juegos sobra mucho espacio vacío abajo porque el bloque se pega arriba; céntralo verticalmente con el mismo aire arriba y abajo (creciendo hacia arriba solo cuando haya más juegos). Además, en el Hero falta el nombre y propuesta de StepMind para que quien entra entienda al instante qué está viendo: oculta la barra de menú completa hasta llegar a la descripción de los mundos y deja solo acciones rápidas (Planes e Iniciar sesión) arriba a la derecha mientras estás en el Hero.»
>
> **Resultado y decisión:** Se ajustó `.world-content` con `align-self: center` y `.games-viewport` con `flex: 0 1 auto` (aplicando máscara de scroll solo cuando existe desbordamiento real), equilibrando visualmente los mundos de 2 y 4 juegos. En el Hero se añadió el logotipo oficial centrado con una línea breve de propuesta de valor, accesos rápidos discretos arriba a la derecha (`Planes` e `Iniciar sesión`) y aparición progresiva del menú completo al entrar en el Acto 2.

### Prompt 14 · Amortiguación suave entre mundos, proporciones del Hero y botón CTA totalmente sólido
> **Prompt:** «Al hacer scroll rápido entre mundos la transición a veces entra de golpe y cuesta detenerse a leer un mundo; añade amortiguación suave para evitar trompicones. Además, haz el logo del Hero un poco más prominente, reduce ligeramente el tamaño de los planetas del Hero para que todo respire mejor y asegúrate de que el botón CTA de jugar no quede lavado ni translúcido.»
>
> **Resultado y decisión:** Se añadió interpolación amortiguada (*damping*) individual en cada mundo (`_smoothP` y `_smoothEnter`) junto a una meseta de lectura más cómoda (`240 vh`), suavizando cualquier gesto rápido de rueda o trackpad. En el Hero se aumentó el logo oficial (`54–76 px`), se equilibraron los planetas (`310 px` base) y se elevó `.hero-bottom` por encima de la capa de nubes frontales (`z-index: 32`) para que el botón **«Entrar a jugar gratis»** sea 100 % sólido y nítido.

### Prompt 15 · Ritmo de scroll más pausado entre mundos
> **Prompt:** «Las secciones de los mundos siguen pasando demasiado rápido al hacer scroll; aumenta el recorrido de scroll necesario para pasar de un mundo al siguiente y suaviza todavía más la entrada.»
>
> **Resultado y decisión:** Se amplió el recorrido vertical de cada mundo (`.world-track`) de `240 vh` a `350 vh`, se redujo la ganancia de amortiguación (`0.09` / `0.10`) y se amplió la meseta de lectura antes de iniciar la apertura lateral (`0.76 → 1.00`), logrando un ritmo mucho más pausado y fácil de controlar incluso en trackpads rápidos.

---

## Fase 6 — Navegación interactiva del recorrido y pulido de interfaz

### Prompt 16 · Paginador interactivo de mundos con camino discontinuo a continuo y Zona de Padres
> **Prompt:** «En la zona libre inferior de la descripción de los mundos, añade un paginador interactivo con las miniaturas de los 9 mundos y un camino que los conecte mediante una línea discontinua que se convierta en línea continua a medida que avanzamos, dejando marcado el mundo actual y los visitados. El paginador debe permitir saltar directamente a cualquier mundo al hacer clic e incluir la Zona de Padres como último nodo con un icono representativo.»
>
> **Resultado y decisión:** Se implementó `<nav class="world-paginator">` como cápsula flotante en la parte baja (con tema oscuro en los mundos y adaptación automática `.on-light` en `#padres`). Muestra las miniaturas circulares de los 9 planetas más un medallón degradado con icono SVG de escudo y corazón para la **Zona de Padres**, tooltips por nodo, interpolación continua lineal sin saltos entre la posición asentada de cada módulo (`scaleX` a 60 fps) y navegación directa con guarda temporal para no compilar mundos 3D intermedios durante el salto.

### Prompt 17 · Anclaje del paginador y botón «Arriba» por encima del footer
> **Prompt:** «Al bajar hasta el final de la página, el paginador flotante y el botón «Arriba» se superponen sobre el texto y el logo del footer. Haz que dejen de bajar cuando aparece el footer y se queden siempre entre el final del contenido y el footer.»
>
> **Resultado y decisión:** Se calculó dinámicamente el solapamiento del footer respecto al borde inferior de la ventana (`--footer-lift` en `updateScrollTargets()`) y se aplicó mediante `translate3d` en `.world-paginator` y `.btn-back-top` para que ambos controles se eleven suavemente justo por encima del footer. Además, se amplió el `padding-bottom` de `.curtain-a` (`128 px` en escritorio y `116 px` en móvil) para que los formularios y el footer mantengan aire visual limpio en todo momento.

### Prompt 18 · Rediseño comercial de la Zona de Padres (Variante A), opiniones con globo y acceso Google/Apple
> **Prompt:** «Amplía la Zona de Padres explicando el Panel con PIN, varios niños, seguimiento en directo con resumen en 3 capas (rango experto, media de otros niños y media propia), alertas preventivas aclarando que no son diagnóstico, PDF imprimible, modo dislexia, voces adaptativas, límite de tiempo, optimización en tablet/PC y asistencia con profesionales de StepMind. Muestra 3 variantes visuales antes de maquetar; tras elegir la Variante A, maqueta esta sección con un marco de tablet preparado para vídeo real de sesión, enlace a la futura página de profesionales, testimonios con retrato y globo de diálogo, botones de acceso con Google y Apple y un único formulario de dudas o demo.»
>
> **Resultado y decisión:** Se exploraron 3 variantes visuales completas en PNG (`Variante A`, `Variante B` y `Variante C`) y se implementó la **Variante A** en el Acto 3 de `maquetacion/` (`index.html`, `css/style.css` y `js/main.js`). Incluye un marco realista de tablet con ranura `<video>` preparada para la grabación real de sesión sincronizado con el Panel de Padres interactivo (selector de perfiles `Lucía / Mateo`, telemetría en vivo y gráfica animada de 3 capas), banner dedicado para docentes/logopedas, testimonios con retratos y globos de diálogo adaptativos en móvil, bloque de inicio de sesión con Google/Apple y formulario único de consulta/demo validado en cliente.

### Prompt 19 · Edición y sincronización del vídeo real de sesión en tablet
> **Prompt:** «Revisa el vídeo grabado en `maquetacion/juego-stepmind.mov`, edítalo eliminando tiempos muertos y acelerando transiciones lentas, e intégralo dentro del mockup de tablet de la Zona de Padres. Quita las menciones a voces/audios, elimina los saltos de carga de mundos 3D, retira la capa blanca y deja únicamente los botones de etapa flotando abajo a la izquierda dentro de la tablet con barra de progreso animada.»
>
> **Resultado y decisión:** Se analizó el vídeo original (`4 min 06 s`, `138 MB`), se recortaron tiempos muertos, saltos de carga 3D (*«Cargando el planeta…»*, cielo en blanco entre biblioteca y cuento y *«Volviendo al planeta…»*), menús intermedios y el cierre estático final, generando un bucle limpio de `45,7 s` (`3,5 MB`) en `maquetacion/assets/studio/stepmind-demo-tablet.mp4`. Se mantuvo el mockup compacto (`16:10` con encuadre inferior `object-position: center bottom` para ver las teclas del piano), se eliminó la capa blanca dejando solo los 5 botones translúcidos (`Cuentos · Ajedrez · Piano · Laberinto · Sopa`) flotando abajo a la izquierda con relleno progresivo a 60 fps (`--prog` mediante `requestAnimationFrame`), se retiraron los falsos botones no clicables y se eliminaron las referencias a voces/audios en el Acto 3.

---

## Fase 7 — Páginas dedicadas de Padres y Docentes / Profesionales

### Prompt 20 · Estrategia visual y bocetos en imagen de las páginas de Padres y Docentes
> **Prompt:** «Creo que estamos listos para crear la página de padres y la página de docentes. Quiero seguir la estética de la home, pero sin tanto jaleo (aquí no necesitamos los mundos 3D), con un enfoque más funcional. Mantén el efecto parallax explicando cada funcionalidad por separado porque hay mucho que mostrar. Usa las *skills* de diseño y crea primero un diseño en imagen con estas ideas antes de programar nada.»
>
> **Resultado y decisión:** Aplicando `landing-page-design`, `impeccable` y `ui-ux-pro-max`, se definió una arquitectura funcional coherente con la Home (hero espacial compacto con nubes sutiles en parallax ligero, cortina crema redondeada de `44 px`, subnavegación *sticky* por capítulos, bloques alternos con parallax únicamente en las tarjetas visuales —nunca en el texto— y banda intermedia *Tagline Reveal* palabra a palabra). Se generaron los dos bocetos completos en imagen para validar visualmente `padres.html` y `profesionales.html` antes de escribir código.

### Prompt 21 · Maquetación completa de `padres.html` y `profesionales.html` con base compartida
> **Prompt:** «Materializa ambos diseños aprobados manteniendo la coherencia con la home y actualiza el historial de prompts.»
>
> **Resultado y decisión:** Se creó la base compartida `maquetacion/css/pages.css` y `maquetacion/js/pages.js` (HTML5 semántico, CSS3 puro, JS vanilla sin código inline para compatibilidad CSP, modo lectura amigable persistente en `localStorage`, parallax suavizado por `requestAnimationFrame` con soporte `prefers-reduced-motion` y *Tagline Reveal*). Se maquetaron `maquetacion/padres.html` (panel en vivo en hero, simulador interactivo de PIN y límite diario, comparativa interactiva de 3 capas, prueba en vivo de modo dislexia + aviso legal de no diagnóstico, hoja PDF imprimible, apoyo profesional *on-game/off-game*, planes, FAQ y acceso Google/Apple) y `maquetacion/profesionales.html` (panel multialumno filtrable por aula/grupo, asignador interactivo de objetivos pedagógicos y dificultad, informe PDF para tutorías, requisitos RGPD, 3 perfiles profesionales, FAQ y formulario validado de solicitud de demo). Se conectó la navegación cruzada desde `maquetacion/index.html` y se pasó el detector automático de `impeccable` corrigiendo contraste, interlineado y jerarquía de tarjetas.

### Prompt 22 · Auditoría con los kits de diseño y efecto parallax de cortina subiendo sobre el Hero
> **Prompt:** «Pasa ambas páginas por los kits de diseño para comprobar que están bien ajustadas, y haz además que en Padres y Docentes el cuerpo suba con efecto parallax por encima del título del Hero.»
>
> **Resultado y decisión:** Se auditaron `padres.html` y `profesionales.html` con capturas reales en `1440 px` y `390 px` frente a `impeccable`, `landing-page-design` y `ui-ux-pro-max`. Se corrigieron los bloques `.reveal-up` para partir siempre de un estado visible (`opacity: 1`), el contraste del footer con fondo espacial oscuro (`--bg-space-deep`), badges `nowrap` y objetivos táctiles de `44 px` en móvil (incluyendo el botón *Aa Lectura amigable* en el menú móvil). Finalmente, se fijó `.sub-hero` con `position: sticky; top: 0` en escritorio (y retroceso suave con `scale`, `translate3d` y velo progresivo `--hero-dim` a 60 fps) para que la cortina redondeada `.sub-curtain` suba limpiamente por encima del título al hacer scroll, degradando de forma natural en móvil y `prefers-reduced-motion`.

---

## Fase 8 — Cierre del mapa completo de páginas y criterio de edad responsable

### Prompt 23 · Definición y maquetación del resto de páginas del producto y la rúbrica Full Stack
> **Prompt:** «Con la Home, Padres y Docentes ya tenemos una buena base. ¿Qué otras páginas recomiendas crear (como Quiénes somos o Contacto) antes de pasar a PHP y la base de datos? Crea esas páginas.»
>
> **Resultado y decisión:** Alineando el producto real con `RUBRICA.md` y `CONTROL_MIGRACION.md`, se diseñaron y maquetaron 6 nuevas páginas sobre la base compartida (`css/pages.css` y `js/pages.js`, 100 % HTML5 semántico y JS vanilla sin código inline para compatibilidad CSP): `nosotros.html` (misión, metodología de 3 capas, compromiso ético y equipo), `contacto.html` (canales directos, selector de perfil y formulario validado listo para `/api/contact.php`), `acceso.html` (pestañas *Iniciar sesión / Crear cuenta* con Google/Apple y validación en vivo de política de contraseñas seguras listo para `/api/login.php` y `/api/register.php`), `mi-cuenta.html` (área privada con cierre de sesión y publicación segura de reseñas con `textContent` para `/api/reviews.php`), `privacidad.html` (RGPD, protección de menores, términos y cookies) y `404.html`. Se unificaron además la barra de navegación superior, el menú móvil y el footer en las 9 páginas.

### Prompt 24 · Ajuste de la franja de edad recomendada y uso responsable de pantallas
> **Prompt:** «En varios textos aparece que StepMind es para menores de 3 a 12 años, pero nuestra idea real es a partir de 5–6 años en adelante; desaconsejamos dejar tablets a niños tan pequeños y cualquier uso por debajo de esa edad deberá estar supervisado, validado y bajo responsabilidad de los padres.»
>
> **Resultado y decisión:** Se eliminaron todas las menciones a 3 y 4 años en toda la maquetación (`index.html`, `padres.html`, `profesionales.html`, `nosotros.html` y `privacidad.html`), estableciendo la recomendación oficial en **5–6 a 12 años**. Se incorporó de forma visible el compromiso de uso responsable de pantallas en *Nosotros* («Pantallas solo cuando toca»), en el FAQ de *Padres* y formalmente en el apartado *Protección de menores y uso en centros* de `privacidad.html`.

---

## Fase 9 — Entorno Docker, Backend PHP POO + MySQL, Roles y Panel con Telemetría Real

### Prompt 25 · Puesta en marcha Full Stack (Docker, Makefile, README, Login con roles, pantalla dummy del juego y Panel Admin con telemetría fiel)
> **Prompt:** «Ya estamos listos para crear la web Full Stack: añade Docker, `Makefile` y `README.md` cumpliendo la rúbrica. Implementa un login real con capa de roles (admin y padre con su hijo) para que tras entrar se cargue una página dummy indicando «aquí estaría el juego» con un botón para ir al panel de administración/padres. Incluye un niño precargado con datos inventados pero fieles a la telemetría del juego original StepMind, gráficas, opción de hacerse Pro y persistencia en backend para todos los formularios. Configura Docker para que sea accesible desde otro ordenador de la red.»
>
> **Resultado y decisión:** Se creó el stack completo en `docker-compose.yml` (`php:8.3-apache`, `mysql:8.0` y `phpmyadmin:5.2`) enlazado a `0.0.0.0:8090` y `0.0.0.0:8091` para acceso en red local (`LAN`), junto con `Makefile`, `.env.example` y `README.md`. Se construyó el backend en PHP 8.3 Orientado a Objetos (`src/Core/*`, `src/Models/*`, `src/Repositories/*`, fuera del `DocumentRoot`) y los endpoints JSON en `api/` con PDO sin emulación, Argon2id, CSRF (`hash_equals`), RBAC, Rate Limiting y cabeceras CSP sin `unsafe-inline` en scripts. Se diseñó `database/stepmind_web.sql` con telemetría JSON fiel a `StepMind/src/lib/telemetryTypes.ts` para **Lucía (7 años)** y **Mateo (9 años)**. Se migró la maquetación a `public/`, se añadieron `public/juego.html` (lanzador dummy) y `public/admin.html` (gráficas de 3 capas, gráfica SVG de precisión, modal de telemetría detallada, cambio a Familia Pro, gestión de perfiles/PIN y pestaña de Administración Global exclusiva para `admin`), y se conectaron todos los formularios al backend mediante `public/js/api.js`.

### Prompt 26 · Botón de acceso rápido para el rol Docente en las pruebas demo
> **Prompt:** «Para las pruebas demo, además de las cuentas de padre y admin, añade también el acceso rápido de docente.»
>
> **Resultado y decisión:** Se incorporó el tercer botón de autocompletado en `public/acceso.html` para la cuenta `elena@colegio.es` (rol `docente`, plan `Pro`, alumna/o **Mateo**) y se ajustó la cuadrícula en `public/css/app.css` para mostrar los 3 roles (`Padre`, `Docente`, `Administrador`) de forma equilibrada.
