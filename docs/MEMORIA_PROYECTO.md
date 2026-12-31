# Memoria del Proyecto — StepMind Web

Documento maestro de contexto para retomar el trabajo en nuevos hilos y crear el resto de páginas manteniendo **100 % de coherencia visual, de producto y técnica**.

---

## 1. Propósito del repositorio y doble objetivo

- **Repositorio:** `/Users/raul/proyectos/stepmind-web` (`https://github.com/raul-drupal-dev/uax-stepmind-web`)
- **Objetivo comercial:** Web principal de acceso, presentación y venta de **StepMind** (galaxia de 9 mundos educativos en 3D para niños de 4 a 12 años).
- **Objetivo académico (UAX — Ingeniería Web 1):** Cumplir al 100 % [RUBRICA.md](../RUBRICA.md) (HTML5 semántico, CSS3 responsive, JS vanilla + DOM + Fetch API, PHP POO + MySQL en Docker, con **énfasis especial en seguridad**: SQLi, XSS, CSRF, Argon2id, Rate Limiting, CSP sin JS inline) y mantener frontera limpia Frontend/Backend para futura migración a **Node.js + Express + PostgreSQL** ([CONTROL_MIGRACION.md](../CONTROL_MIGRACION.md)).

---

## 2. Identidad visual y sistema de diseño (obligatorio en todas las páginas)

Definido en [maquetacion/css/style.css](../maquetacion/css/style.css):

- **Tipografías (Google Fonts):**
  - Display / títulos / botones: `'Fredoka'` (`500, 600, 700`)
  - Cuerpo / UI: `'Plus Jakarta Sans'` (`400, 500, 600, 700, 800`)
- **Paleta oficial:**
  - Cielo espacial (zonas oscuras / galaxia / tarjetas destacadas): `--bg-space-top: #182357`, `--bg-space-mid: #0F183D`, `--bg-space-deep: #090F28`
  - Superficies claras (cortina editorial / páginas informativas): `--surface-cream: #FAF7F2`, `--surface-sand: #EFE8DC`, `--surface-white: #FFFFFF`
  - Textos: `--ink-light: #F8FAFC`, `--ink-light-muted: #B9C6E6`, `--ink-dark: #131629`, `--ink-dark-muted: #464B6B`
  - Acentos: `--accent-gold: #F6B93B`, `--accent-orange: #F05D23`, `--accent-mint: #34D399`, `--error-red: #DC2626`
- **Lenguaje de formas:**
  - Cortinas con borde superior redondeado (`border-radius: 44px 44px 0 0` en escritorio, `32px` en móvil).
  - Tarjetas redondeadas (`20px–32px`), botones tipo píldora (`999px`) sin bordes pesados, sombras suaves con tinte azul noche.
  - **Modo lectura amigable / dislexia** (`body.dyslexia-mode`) accesible desde el botón del `<header>`.
  - **Regla de rendimiento:** cero `backdrop-filter: blur()` pesados sobre animaciones de scroll, máximo 1 `<model-viewer>` WebGL activo en pantalla, imágenes en `.webp`/`.jpg` optimizados.
- **Assets clave disponibles en `maquetacion/assets/`:**
  - Logo oficial: `assets/studio/stepmind-logo-official.webp`
  - 9 planetas 3D (`.glb` + `.webp`): `math`, `literacy`, `reading`, `logic`, `focus`, `music`, `boardgames`, `blocks`, `languages` + cohete `rider.glb`
  - Capturas de juegos: `assets/games/*.jpg`
  - Retratos de familias: `assets/studio/parent-laura.jpg`, `assets/studio/parent-carlos.jpg`
  - Vídeo real de sesión en tablet (editado, 45,7 s, 3,5 MB, sin audio): `assets/studio/stepmind-demo-tablet.mp4`

---

## 3. Decisiones de producto y copy confirmadas por el cliente

### Reglas estrictas de mensaje
- **NO mencionar voces ni audios adaptativos** en la Zona de Padres ni en los planes (se retiraron expresamente).
- **Acceso al Panel de Padres:** protegido con **PIN** (no contraseña).
- **Aviso obligatorio en detección preventiva:** los motores del juego adaptados por expertos muestran **únicamente recomendaciones y señales educativas** (letras espejo `b/d/p/q`, ritmo lector, cálculo, atención…); **nunca constituyen un diagnóstico** ni sustituyen la valoración de un profesional.
- **Tono del equipo experto:** mantenerlo en tono genérico (*«expertos en educación y desarrollo infantil»*, *«profesionales de StepMind»*) hasta crear la página dedicada de *Quiénes somos*.
- **Dispositivos:** optimizado para **Tablets**, compatible con **PC / Portátil** (en móvil la usabilidad de muchos juegos no es la óptima; indicarlo con honestidad).
- **0 anuncios** y privacidad RGPD.

### Funcionalidades clave de la Zona de Padres
1. **Juegos elegidos y adaptados por edad y nivel de dificultad** por expertos para fomentar áreas concretas.
2. **Panel de Padres con PIN** exclusivo para adultos.
3. **Múltiples niños** en una misma cuenta familiar (perfiles y progreso independientes; 2 en Gratis, hasta 5 en Pro).
4. **Límite de tiempo diario** programable por los padres.
5. **Seguimiento en directo remoto:** el padre ve en tiempo real qué está jugando su hijo sin estar encima, con telemetría propia de cada juego (tiempo por pantalla, aciertos/errores) y un **resumen final con 3 capas**:
   - **Capa 1:** rango propuesto por los expertos.
   - **Capa 2:** media de otros niños de su edad.
   - **Capa 3:** media propia del niño en ese juego.
6. **Detección preventiva orientativa** (dislexia / letras espejo, ritmo, cálculo, etc.) con el aviso de no diagnóstico.
7. **Adaptabilidad para dislexia** (tipografía y lectura amigable).
8. **Exportación en PDF imprimible** para compartir con docentes, tutores o logopedas.
9. **Asistencia con profesionales de StepMind:** apoyo profesional para adaptar el juego a las necesidades del niño, proponer juegos específicos y ofrecer también **soporte off-juego** (pedagogía tradicional o clases de repaso en asignaturas).

### Oferta y conversión en la landing principal
- **Planes:**
  - **StepMind Familia Pro:** `6,90 €/mes` o `59 €/año` · `14 días gratis` · los 9 mundos, hasta 5 perfiles, seguimiento en directo 3 capas, PDF imprimible, modo dislexia.
  - **Familia Gratis:** `0 €` · mundos esenciales, 2 perfiles, sin anuncios.
  - **Colegios y Logopedas:** *Pedir demo* · panel multialumno, seguimiento personalizado y exportación PDF pedagógica.
- **Opiniones de familias:** retrato circular real + **globo de diálogo** con rabillo apuntando al retrato (apilado en móvil).
- **Cierre de la landing:**
  - **Bloque de acceso (`#acceso`):** sin formulario de registro en portada; acceso directo mediante **Continuar con Google** y **Continuar con Apple**.
  - **Formulario único (`#contacto`):** *«¿Dudas o demo para colegios y logopedas?»* con validación en cliente.
  - *(Nota académica UAX: para la entrega PHP/MySQL de la asignatura, el flujo completo de registro/login propio con Argon2id y CSRF puede vivir en su ruta dedicada o conectarse al backend según `CONTROL_MIGRACION.md`.)*

---

## 4. Estado actual de la maquetación (`maquetacion/`)

Todo lo siguiente está implementado, verificado en escritorio/tablet/móvil y commiteado en `main` (`bdeb14c`):

- **Acto 1 (Hero):** Carrusel 3D de los 9 planetas con scroll vertical, parallax de ratón, nubes en profundidad, logo oficial, CTA sólido *«Entrar a jugar gratis»* y acciones rápidas (*Planes · Iniciar sesión*).
- **Acto 2 (9 Mundos):** Recorrido en cortinas superpuestas (*stacked parallax*) con virtualización DOM, carga 3D `.glb` bajo demanda, cohete 3D acompañante, juegos desglosados uno a uno y paginador inferior interactivo que se ancla sobre el footer.
- **Acto 3 (Variante A implementada en `#padres`):**
  - Resumen de 4 tarjetas + aviso orientativo + CTA *«Ver guía completa para padres →»* + pastilla *Optimizado para Tablet y PC · 0 anuncios*.
  - **Mockup de tablet compacto (`16:10`)** reproduciendo [stepmind-demo-tablet.mp4](../maquetacion/assets/studio/stepmind-demo-tablet.mp4) en bucle (`Cuentos → Ajedrez → Piano → Laberinto → Sopa`), con 5 botones translúcidos abajo a la izquierda **sin caja blanca** y **barra de progreso animada a 60 fps** sincronizados con el **Panel de Padres** inferior (selector `Lucía / Mateo`, telemetría en vivo y gráfica de 3 capas).
  - Banner *«¿Eres docente, logopeda o formador?»* enlazando al futuro espacio profesional.
  - Planes, opiniones con foto + globo, bloque Google/Apple y formulario único de consulta/demo.

### Entorno local activo
- **Maquetación web:** `http://localhost:8090` (y red local `http://192.168.1.16:8090`) sirviendo `maquetacion/`.
- **App real StepMind (Docker):** `http://localhost:8081` (contenedor `stepmind`, también publicada en `https://stepmind.drupalia.cat`).
- **Archivo temporal local no subido a Git:** `maquetacion/juego-stepmind.mov` (`138 MB`, grabación original en bruto ya editada en `stepmind-demo-tablet.mp4`).

---

## 5. Páginas pendientes (roadmap para próximos hilos)

Al crear estas páginas dedicadas, reutilizar exactamente el mismo `<header class="topbar">`, `<footer>`, tipografías (`Fredoka` + `Plus Jakarta Sans`), paleta (`#FAF7F2`, `#EFE8DC`, `#090F28`, `#F6B93B`, `#F05D23`) y botón de modo dislexia:

1. **Página dedicada para Padres (`maquetacion/padres.html`)** — enlazada desde *«Ver guía completa para padres →»*:
   - Explicación en profundidad del Panel con PIN, múltiples hijos y límites de tiempo.
   - Desglose visual del **seguimiento en directo** y de las **3 capas** (rango experto, media otros niños, media propia).
   - Detalle de **alertas preventivas** (con aviso legal claro de no diagnóstico) y ejemplo visual de **informe PDF imprimible**.
   - **Adaptabilidad para dislexia**, dispositivos (Tablet/PC) y **asistencia con profesionales StepMind** (ajuste de juegos + apoyo pedagógico/repaso off-juego).
   - FAQ para padres + CTA de entrada con Google/Apple.
2. **Página dedicada para Profesionales (`maquetacion/profesionales.html`)** — enlazada desde *«Espacio profesionales →»*:
   - Enfocada a **docentes, logopedas, orientadores y formadores**.
   - Panel multialumno, asignación de áreas/niveles por objetivo pedagógico, exportación PDF imprimible para familias o expedientes, privacidad RGPD y formulario de solicitud de demo.
3. **Página «Quiénes somos» (`maquetacion/quienes-somos.html`):**
   - Presentación del equipo de expertos, metodología pedagógica detrás de la selección de los 9 mundos y misión de StepMind.
4. **Fase Full Stack UAX (UD 4–UD 6):**
   - Entorno Docker (`Apache + PHP POO + MySQL + phpMyAdmin`), esquema `database/stepmind_web.sql`, endpoints JSON (`/api/csrf.php`, `/api/contact.php`, `/api/reviews.php`, auth) y medidas de seguridad de [RUBRICA.md](../RUBRICA.md).

---

## 6. Convenciones de trabajo en este repo

- Mantener actualizado [docs/HISTORIAL_PROMPTS.md](HISTORIAL_PROMPTS.md) en cada iteración relevante.
- **No subir nunca** archivos pesados en bruto (`.mov`, `.env`, backups) a Git.
- Usar solo HTML5 semántico, CSS3 puro y JS vanilla (sin frameworks ni JS inline, para respetar CSP en la fase PHP).
- Verificar siempre responsive en escritorio (`1440 px`), tablet (`768 px`) y móvil (`≤ 640 px`) antes de dar una página por cerrada.
