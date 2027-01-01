# StepMind Web — Aplicación Full Stack (PHP POO + MySQL + Docker)

Web principal, sistema de acceso con roles, lanzador de demostración y **Panel de Padres / Administración con telemetría educativa en 3 capas** para **StepMind** (galaxia de 9 mundos educativos en 3D para niños de 4 a 12 años).

Proyecto desarrollado para **Ingeniería Web 1 (UAX)** cumpliendo íntegramente [RUBRICA.md](RUBRICA.md) y diseñado con frontera limpia Frontend/Backend para futura migración a Node.js + Express + PostgreSQL ([CONTROL_MIGRACION.md](CONTROL_MIGRACION.md)).

---

## 1. Arquitectura del proyecto

```text
stepmind-web/
├── public/                 # Frontend 100% reutilizable (HTML5, CSS3, JS vanilla, 0 PHP inline)
│   ├── index.html          # Landing 3D interactiva (9 Mundos + Zona Padres + Planes + Contacto)
│   ├── acceso.html         # Login y Registro con política de contraseñas y cuentas demo
│   ├── juego.html          # Pantalla dummy del juego 3D tras login + botón «Ir al Admin»
│   ├── admin.html          # Panel de Padres y Admin (gráficas 3 capas, telemetría, Plan Pro, RBAC)
│   ├── mi-cuenta.html      # Perfil de usuario y reseñas persistidas en MySQL
│   ├── padres.html         # Guía completa del Panel de Padres
│   ├── profesionales.html  # Espacio para docentes, logopedas y colegios (formulario demo)
│   ├── nosotros.html       # Quiénes somos y metodología
│   ├── contacto.html       # Formulario de contacto persistido en MySQL
│   ├── privacidad.html     # Privacidad RGPD y términos
│   ├── css/                # style.css, pages.css, app.css
│   └── js/                 # api.js (cliente Fetch + CSRF), main.js, pages.js, juego.js, admin.js
├── api/                    # Endpoints JSON finos (Apache Alias /api -> /var/www/html/api)
│   ├── bootstrap.php       # Autoloader, manejo seguro de excepciones y sesión endurecida
│   ├── csrf.php            # GET token CSRF
│   ├── register.php        # POST registro con Argon2id + perfil infantil inicial
│   ├── login.php           # POST login con Rate Limiting + session_regenerate_id
│   ├── logout.php          # POST cierre seguro de sesión
│   ├── me.php              # GET usuario autenticado y perfiles infantiles
│   ├── dashboard.php       # GET telemetría, 3 capas, señales preventivas y KPIs
│   ├── child.php           # POST crear/editar perfil infantil y PIN parental
│   ├── upgrade.php         # POST cambio de plan Familia Gratis ↔ Familia Pro
│   ├── contact.php         # POST contacto / solicitud de demo persistida en MySQL
│   ├── reviews.php         # GET/POST reseñas de la comunidad
│   └── admin.php           # GET/POST exclusivo rol admin (usuarios, roles, contactos, reseñas)
├── src/                    # Lógica de negocio PHP 8.3 Orientada a Objetos (UD 5)
│   ├── Autoload.php
│   ├── Config/Env.php
│   ├── Core/               # Database (PDO), Security, Response, Validator, RateLimiter
│   ├── Models/             # User, ChildProfile
│   └── Repositories/       # BaseRepository + User, Child, Telemetry, Contact, Review
├── database/
│   └── stepmind_web.sql    # Esquema normalizado MySQL 8 + datos semilla con telemetría real
├── docker/
│   ├── Dockerfile          # php:8.3-apache + PDO MySQL + headers + rewrite
│   ├── apache-vhost.conf   # DocumentRoot en public/, cabeceras CSP/seguridad, src/ oculto
│   └── php.ini             # display_errors=Off, sesiones seguras
├── docker-compose.yml      # Servicios web (0.0.0.0:8090), db (MySQL 8), phpmyadmin (0.0.0.0:8091)
├── Makefile                # Comandos rápidos (up, down, db-reset, db-dump, status, zip...)
└── .env.example            # Plantilla de variables de entorno
```

---

## 2. Puesta en marcha rápida con Docker y Makefile

### Requisitos previos
- Docker y Docker Compose v2 (`docker compose`)
- `make` (opcional, también puedes usar `docker compose` directamente)

### Arrancar el entorno
```bash
# 1. Crear .env (si no existe) y levantar Apache/PHP + MySQL + phpMyAdmin
make up
```

Equivalente sin `make`:
```bash
cp .env.example .env
docker compose up -d --build
```

### URLs de acceso (Local y Red Local / LAN)
Los puertos están enlazados en `0.0.0.0`, por lo que cualquier ordenador, tablet o móvil conectado a la misma red Wi-Fi puede acceder usando la IP local del equipo:

- **Web (local):** `http://localhost:8090`
- **Web (desde otro ordenador en la red):** `http://<TU_IP_LAN>:8090` (ejecuta `make lan-url` para ver tu IP exacta)
- **Login / Registro:** `http://<TU_IP_LAN>:8090/acceso.html`
- **phpMyAdmin:** `http://<TU_IP_LAN>:8091`

### Comandos útiles del `Makefile`
| Comando | Descripción |
| --- | --- |
| `make up` | Crea `.env` si falta, construye y levanta todos los contenedores |
| `make down` | Detiene y elimina los contenedores |
| `make rebuild` | Reconstruye la imagen PHP/Apache y reinicia |
| `make status` | Muestra contenedores activos y URLs local / LAN |
| `make lan-url` | Imprime la IP de red local para acceder desde otro ordenador |
| `make db-reset` | Borra el volumen de MySQL y reimporta `database/stepmind_web.sql` |
| `make db-dump` | Exporta la base de datos actual a `database/stepmind_web.sql` |
| `make test-api` | Comprueba rápidamente los endpoints JSON |
| `make zip` | Genera `StepMind_ProyectoFinal_WebApp.zip` listo para entrega |

---

## 3. Cuentas de demostración y flujo de prueba

La base de datos se inicializa automáticamente con 3 roles y datos de telemetría fieles al motor original de StepMind (`StepMind/src/lib/telemetryTypes.ts`):

| Rol | Correo | Contraseña | Qué incluye |
| --- | --- | --- | --- |
| **Padre / Familia** | `laura@stepmind.app` | `Padre1234!` | Plan **Gratis**, PIN `1234`, hija **Lucía (7 años)** con 8 sesiones reales (`reading_stories`, `literacy_words` con señal preventiva `b/d`, `math_arithmetic`, `math_shop`, `focus_memory`, `logic_maze`, `reading_true_false`, `literacy_syllables`). |
| **Administrador** | `admin@stepmind.app` | `Admin1234!` | Acceso total al **Panel de Administración Global** (usuarios, roles, planes Free/Pro, consultas de contacto recibidas y moderación de reseñas) + telemetría de todos los perfiles. |
| **Docente** | `elena@colegio.es` | `Docente1234!` | Plan **Pro**, alumno **Mateo (9 años)** con sesiones de aritmética con llevadas y cuentos. |

### Flujo de demostración recomendado
1. Entrar en `/acceso.html` y pulsar uno de los botones de autocompletado (**Padre** o **Administrador**).
2. Tras iniciar sesión, se abre `/juego.html` (pantalla dummy del juego 3D) con el botón **«Ir al Panel Admin / Padres»**.
3. En `/admin.html`:
   - Revisar las **gráficas de 3 capas** (Rango experto · Media edad · Media propia) y la **gráfica SVG de evolución**.
   - Pulsar **«Ver telemetría»** en cualquier sesión para ver las métricas exactas (`estimatedWpm`, `mirrorErrors`, `confusions`, `carryAccuracyPct`, `knownCardMismatchCount`...).
   - Probar el botón **«★ Hacerse Pro»** para cambiar entre Familia Gratis y Familia Pro (se persiste en MySQL).
   - Probar **Perfiles y Control Parental** (límite diario, nivel, PIN, crear nuevo niño).
   - Con la cuenta `admin@stepmind.app`, abrir la pestaña **«🛡️ Administración Global»** para gestionar roles, planes y ver los formularios enviados desde `index.html`, `contacto.html` y `profesionales.html`.

---

## 4. Medidas de seguridad implementadas ([RUBRICA.md](RUBRICA.md))

- **SQL Injection (SQLi):** `PDO` con `ATTR_EMULATE_PREPARES => false` y consultas preparadas con parámetros enlazados en todos los repositorios (`src/Repositories/*`).
- **XSS:** Respuestas JSON estrictas (`application/json`), sanitización y uso exclusivo de `textContent` / creación DOM en el frontend (cero `innerHTML` con datos de usuario).
- **Contraseñas:** Hash **Argon2id** (`PASSWORD_ARGON2ID`) y verificación con `password_verify()`. Política fuerte validada en cliente y servidor (mín. 8 caracteres, mayúscula, minúscula, número y símbolo).
- **CSRF:** Token criptográfico (`random_bytes(32)`) validado con `hash_equals()` vía cabecera `X-CSRF-Token` en todos los `POST`.
- **Sesiones endurecidas:** `HttpOnly`, `SameSite=Lax`, `use_strict_mode=1`, expiración por inactividad (30 min) y `session_regenerate_id(true)` en login/registro/logout.
- **Control de acceso por roles (RBAC):** Verificación en backend (`Security::requireRole(['admin'])`) y aislamiento de perfiles infantiles por `parent_user_id`.
- **Rate Limiting:** Tabla `login_attempts` en MySQL para frenar fuerza bruta en login, registro, contacto y reseñas (HTTP `429`).
- **Cabeceras HTTP de seguridad:** `Content-Security-Policy` sin `unsafe-inline` en `script-src`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `ServerTokens Prod` y `expose_php = Off`.
- **Privacidad y secretos:** Credenciales en `.env` (excluido de Git), usuario MySQL de privilegios mínimos (`stepmind_app`), `display_errors = Off`, mensajes de login genéricos (*«Credenciales incorrectas»*) y código fuente PHP (`src/`) fuera del `DocumentRoot`.
