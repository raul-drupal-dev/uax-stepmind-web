# Documento de Control y Migración a Node.js (StepMind)

Este archivo mantiene el inventario técnico para que, tras presentar el proyecto de la universidad en **PHP + MySQL**, podamos migrar la web principal a **Node.js + Express + PostgreSQL** e integrarla en **StepMind** reutilizando el frontend casi al 100%.

---

## 1. Principio de diseño: Frontera limpia Frontend / Backend

- **Frontend 100% reutilizable (`public/`):** HTML5 puro + CSS3 puro + JS vanilla. **Cero código PHP embebido dentro del HTML.**
- **Backend sustituible (`api/` + `src/`):** PHP orientado a objetos que expone endpoints JSON. En el futuro, estos endpoints se reescriben en Express respetando exactamente el mismo contrato JSON.
- **Configuración de rutas en JS:** todas las llamadas `fetch()` usarán una constante centralizada (p. ej. `API_ENDPOINTS`) para que cambiar de `/api/register.php` a `/api/register` sea editar un único bloque.

---

## 2. Mapa de portabilidad de archivos

| Carpeta / Archivo | ¿Reutilizable en Node.js? | Notas |
| --- | :---: | --- |
| `public/index.html` y vistas HTML | Sí (100%) | HTML5 semántico limpio, sin PHP inline. |
| `public/css/` | Sí (100%) | Flexbox, Grid, variables CSS, responsive. |
| `public/js/` | Sí (~95%) | Solo ajustar mapa de URLs de `API_ENDPOINTS` si cambian de `.php` a rutas Express. |
| `public/assets/` | Sí (100%) | Imágenes, iconos, recursos estáticos de StepMind. |
| `api/*.php` y `src/**/*.php` | No (se reescribe en Express) | Se replica 1:1 siguiendo el contrato JSON de la sección 3. |
| `database/stepmind_web.sql` | Parcial (esquema equivalente) | Adaptar tipos menores de MySQL a PostgreSQL (`AUTO_INCREMENT` → `BIGSERIAL`, `DATETIME` → `TIMESTAMPTZ`). |

---

## 3. Contrato de API (a completar conforme se implemente)

> Cada endpoint implementado en PHP debe documentarse aquí antes de darlo por cerrado.

| Endpoint (PHP) | Futuro endpoint (Node) | Método | Auth / CSRF | Payload entrada (JSON) | Respuesta éxito (JSON) | Códigos error |
| --- | --- | :---: | :---: | --- | --- | --- |
| `/api/csrf.php` | `/api/csrf` | `GET` | Pública | — | `{ "csrfToken": "..." }` | `500` |
| `/api/register.php` | `/api/auth/register` | `POST` | CSRF | `{ "name", "email", "password", "role" }` | `{ "ok": true, "user": { ... } }` | `400, 409, 422, 429` |
| `/api/login.php` | `/api/auth/login` | `POST` | CSRF | `{ "email", "password" }` | `{ "ok": true, "user": { ... } }` | `401, 422, 429` |
| `/api/logout.php` | `/api/auth/logout` | `POST` | Auth + CSRF | — | `{ "ok": true }` | `401, 403` |
| `/api/me.php` | `/api/auth/me` | `GET` | Auth | — | `{ "authenticated": true, "user": { ... } }` | `200` |
| `/api/contact.php` | `/api/contact` | `POST` | CSRF | `{ "name", "email", "subject", "message" }` | `{ "ok": true, "message": "..." }` | `400, 422, 429` |
| `/api/reviews.php` | `/api/reviews` | `GET` / `POST` | Pública / Auth+CSRF | `{ "rating", "comment" }` | `{ "ok": true, "reviews": [...] }` | `401, 422, 429` |

---

## 4. Equivalencias MySQL → PostgreSQL (referencia rápida)

| Concepto | MySQL (Proyecto UAX) | PostgreSQL (StepMind) |
| --- | --- | --- |
| Clave primaria autoincremental | `INT UNSIGNED AUTO_INCREMENT PRIMARY KEY` | `BIGSERIAL PRIMARY KEY` |
| Timestamps | `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` | `TIMESTAMPTZ NOT NULL DEFAULT NOW()` |
| Booleanos | `TINYINT(1)` | `BOOLEAN` |
| Consultas preparadas | `PDO` (`?` o `:param`) | `pg` (`$1, $2...`) |
| Hash de contraseñas | `password_hash(..., PASSWORD_ARGON2ID)` | `argon2` o `crypto.scrypt` |

---

## 5. Estado de avance

- [x] Repositorio aislado creado (`uax-stepmind-web`)
- [x] Enunciado PDF copiado en `docs/Proyecto_Full_Stack.pdf`
- [x] Rúbrica y requisitos de seguridad definidos en `RUBRICA.md`
- [ ] Entorno Docker (Apache + PHP + MySQL + phpMyAdmin)
- [ ] Esquema de base de datos (`database/stepmind_web.sql`)
- [ ] UD 2: HTML5 + CSS3 Landing StepMind
- [ ] UD 3: JS + DOM + Validaciones cliente
- [ ] UD 4 + UD 5: Backend PHP POO + MySQL + Seguridad avanzada
- [ ] UD 6: Integración completa Fetch API + JSON + Responsive avanzado
- [ ] Documentación final (`README.md`, `documentacion_proyecto.md`) y `.zip` de entrega
