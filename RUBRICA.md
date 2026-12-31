# Rúbrica y Requisitos del Proyecto — Ingeniería Web 1 (UAX)

Documento de referencia extraído de [`docs/Proyecto_Full_Stack.pdf`](docs/Proyecto_Full_Stack.pdf) y adaptado al proyecto **StepMind Web** (entorno Docker + PHP + MySQL, con frontend desacoplado reutilizable para la futura migración a Node.js).

---

## 1. Objetivo del proyecto

Desarrollar una aplicación web **Full Stack** funcional y segura que sirva como **web principal (landing + registro/login de familias + contacto/reseñas)** de **StepMind**, aplicando de forma progresiva las tecnologías del curso:

- **Frontend:** HTML5 semántico, CSS3 (Flexbox, CSS Grid, media queries), JavaScript (DOM, eventos, validaciones, Fetch API / AJAX).
- **Backend:** PHP (orientado a objetos) + MySQL (con opción a añadir un módulo/endpoint de demostración en Node.js + Express).
- **Entorno:** Docker (`docker-compose.yml` con Apache/PHP + MySQL + phpMyAdmin), aprobado por el profesor en sustitución de XAMPP.

---

## 2. Ponderación de la nota final (Rúbrica oficial)

| Unidad Didáctica | Bloque | Peso | Criterios evaluados |
| --- | --- | :---: | --- |
| **UD 2** | HTML y CSS | **20%** | Estructura HTML5 correcta y semántica (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`). Estilos CSS coherentes y diseño responsivo básico (media queries). |
| **UD 3** | JavaScript y DOM | **20%** | Interactividad y validaciones en el lado del cliente. Uso adecuado de eventos (`click`, `submit`, `change`, `input`) y manipulación del DOM. Mensajes de error amigables. |
| **UD 4** | PHP y MySQL | **25%** | Conexión correcta a MySQL (`PDO` o `mysqli`). Procesamiento seguro de formularios y persistencia en BD. Medidas de seguridad básicas y avanzadas (SQLi, XSS, contraseñas). |
| **UD 5** | PHP Avanzado (POO) y Node.js | **15%** | Uso de **Programación Orientada a Objetos (POO) en PHP** (clases, objetos, propiedades, métodos, encapsulación/herencia) para estructurar la lógica. *Opcional:* reimplementar alguna funcionalidad/endpoint con Node.js + Express. |
| **UD 6** | Diseño Responsivo Avanzado y AJAX | **20%** | Diseño responsivo avanzado con **Flexbox y CSS Grid** y compatibilidad multidispositivo. Intercambio de datos en **JSON** y comunicación asíncrona con **Fetch API** (GET y POST sin recargar la página, manejo de respuestas y errores). |
| **Total** | | **100%** | |

### Criterios adicionales de evaluación
- **Funcionalidad completa:** si cumple todos los requisitos y funciona correctamente, opta al 10.
- **Calidad del código:** código limpio, comentado y bien estructurado.
- **Originalidad y creatividad:** funcionalidades adicionales o mejoras creativas (p. ej. modo lectura amigable, mini-preview interactiva de StepMind, panel de usuario, etc.).
- **Evaluación continua:** subidas progresivas al repositorio de GitHub por unidad didáctica.

---

## 3. Foco prioritario: Seguridad (énfasis especial del profesor)

> El profesor ha indicado expresamente que prestará **especial atención a la seguridad**. Además de los mínimos del PDF, este proyecto aplicará estándares altos de seguridad web.

### 3.1. Requisitos mínimos del PDF (obligatorios)
- [ ] **Validación en el lado del servidor** de todos los campos (nunca confiar solo en la validación JS del cliente).
- [ ] **Protección contra Inyección SQL (SQLi):** uso estricto de *prepared statements* (`PDO` con `ATTR_EMULATE_PREPARES => false` y parámetros enlazados). Cero concatenación de variables en SQL.
- [ ] **Protección contra XSS:** sanitización/escape en salida (`htmlspecialchars($str, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`) y en cliente usar `textContent` en lugar de `innerHTML` para cualquier dato de usuario.
- [ ] **Almacenamiento seguro de contraseñas:** `password_hash()` (preferiblemente `PASSWORD_ARGON2ID` o `PASSWORD_DEFAULT`/bcrypt) y verificación con `password_verify()`. Nunca contraseñas en texto plano ni MD5/SHA1.

### 3.2. Nivel alto de seguridad (para sobresalir)
- [ ] **Protección CSRF:** generación y verificación de token CSRF (`random_bytes(32)` + `hash_equals()`) en formularios y peticiones `POST`/`PUT`/`DELETE`.
- [ ] **Seguridad de sesiones y cookies:**
  - `session.cookie_httponly = 1`
  - `session.cookie_samesite = Lax` (o `Strict`)
  - `session.use_strict_mode = 1`
  - `session.cookie_secure = 1` (cuando haya HTTPS)
  - `session_regenerate_id(true)` al iniciar sesión y al cerrar sesión (evita *Session Fixation*).
  - Expiración por inactividad.
- [ ] **Cabeceras HTTP de seguridad** (desde Apache/PHP):
  - `Content-Security-Policy` (CSP) estricta sin `unsafe-inline` en scripts.
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` restrictiva.
- [ ] **Protección contra fuerza bruta (Rate Limiting):** límite de intentos fallidos de login y envíos de formulario por IP/cuenta con bloqueo temporal.
- [ ] **Control de errores y privacidad:**
  - `display_errors = Off` en producción/entorno final; logs solo en servidor.
  - Mensajes de error genéricos en login (*«Credenciales incorrectas»*) para evitar enumeración de usuarios/emails.
- [ ] **Gestión de secretos y BD:**
  - Credenciales de MySQL exclusivamente en `.env` (excluido de Git) con `.env.example` documentado.
  - Usuario de MySQL con privilegios mínimos (solo sobre la BD del proyecto, nunca `root` desde la app).
- [ ] **Política de contraseñas robusta:** mínimo 8–10 caracteres, combinación de mayúsculas, minúsculas, números y símbolo (validada tanto en cliente como en servidor).

---

## 4. Checklist funcional por Unidad Didáctica

### UD 2 — HTML5 y CSS3 (20%)
- [ ] Estructura HTML5 semántica completa (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- [ ] Accesibilidad básica (`lang="es"`, etiquetas `<label>`, `alt` en imágenes, contraste adecuado).
- [ ] Hoja de estilos `css/style.css` limpia, variables CSS y diseño responsivo base.

### UD 3 — JavaScript y DOM (20%)
- [ ] `js/script.js` enlazado correctamente (sin JS inline para respetar CSP).
- [ ] Eventos `click`, `submit`, `change`, `input` gestionados con `addEventListener`.
- [ ] Manipulación dinámica del DOM (interactividad real: selector de mundos, modo dislexia/lectura amigable, FAQ interactiva, feedback de formularios).
- [ ] Validaciones en cliente: campos obligatorios, formato de email, contraseña segura, coincidencia de contraseñas y mensajes de error claros por campo.

### UD 4 — PHP y MySQL (25%)
- [ ] Base de datos MySQL creada con tablas normalizadas (p. ej. `usuarios`, `contactos`, `resenas`, `login_attempts`).
- [ ] Script de exportación SQL (`database/stepmind_web.sql`) listo para importar.
- [ ] Registro de usuarios, inicio/cierre de sesión y formulario de contacto/reseñas persistidos en MySQL.
- [ ] Todas las medidas de seguridad de la sección 3 aplicadas.

### UD 5 — POO en PHP y Node.js opcional (15%)
- [ ] Arquitectura POO en PHP con clases bien encapsuladas (p. ej. `Database`, `Security`, `UserRepository`/`Usuario`, `ContactRepository`/`Contacto`, `ReviewRepository`/`Resena`, `AuthController`).
- [ ] Uso claro de propiedades, visibilidad (`private`/`protected`/`public`), métodos, constructores y, donde aporte valor, herencia o interfaces.
- [ ] *(Opcional)* Micro-servidor/endpoint demostrativo en Node.js + Express replicando una funcionalidad clave para mostrar la comparativa PHP vs. Node.js.

### UD 6 — Diseño Responsivo Avanzado, JSON y Fetch API (20%)
- [ ] Layout avanzado con **Flexbox y CSS Grid** adaptado a móvil, tablet y escritorio.
- [ ] Backend devolviendo y aceptando **JSON** con códigos HTTP adecuados (`200`, `201`, `400`, `401`, `403`, `422`, `429`, `500`).
- [ ] Comunicación asíncrona con **Fetch API** (`GET` y `POST`) sin recargar la página (registro, login, envío de contacto, carga dinámica de reseñas) y manejo elegante de errores de red/servidor.

---

## 5. Instrucciones de entrega final (obligatorio)

1. **Repositorio de GitHub:**
   - URL: `https://github.com/raul-drupal-dev/uax-stepmind-web`
   - Debe contener el código fuente actualizado y funcional, `database/*.sql`, `documentacion_proyecto.md` (o `.pdf`) y `README.md` con instrucciones claras de ejecución.
   - Enviar el enlace del repositorio por correo al profesor antes de la fecha límite e incluirlo también dentro de la documentación.
2. **Archivo comprimido:**
   - Formato `.zip` (o `.rar`) nombrado exactamente:
     `NombreApellido_ProyectoFinal_WebApp.zip`
   - Debe incluir código fuente, dump `.sql`, `README.md` y `documentacion_proyecto.md` / `documentacion_proyecto.pdf` (excluyendo `.env`, `node_modules` o archivos temporales).
3. **Documentación (`documentacion_proyecto.md` / `.pdf`):**
   - Descripción del proyecto.
   - Tecnologías utilizadas.
   - Funcionalidades implementadas (incluyendo apartado detallado de **seguridad**).
   - Instrucciones detalladas para ejecutar el proyecto con Docker (y compatibilidad SQL).
   - Enlace al repositorio de GitHub.
4. **Presentación final:**
   - Demostración en vivo de la aplicación.
   - Explicación de decisiones técnicas, diseño y medidas de seguridad.
