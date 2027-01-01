# StepMind Web — Makefile (Docker + MySQL + Utilidades de entrega UAX)
SHELL := /bin/bash
COMPOSE := docker compose
WEB_PORT ?= 8090
PMA_PORT ?= 8091
LAN_IP := $(shell ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || hostname -I 2>/dev/null | awk '{print $$1}' || echo "localhost")

.PHONY: help env up down restart rebuild logs status lan-url shell db-shell db-reset db-dump test-api zip

help:
	@echo "StepMind Web — Comandos disponibles:"
	@echo "  make up        Levanta Apache/PHP + MySQL + phpMyAdmin en Docker (accesible en LAN)"
	@echo "  make down      Detiene y elimina los contenedores"
	@echo "  make rebuild   Reconstruye la imagen PHP/Apache y levanta el stack"
	@echo "  make restart   Reinicia los contenedores"
	@echo "  make logs      Muestra logs en tiempo real"
	@echo "  make status    Estado de contenedores y URLs locales / LAN"
	@echo "  make lan-url   Muestra las URLs para acceder desde otro ordenador en la red"
	@echo "  make db-reset  Recrea el volumen de MySQL y reimporta database/stepmind_web.sql"
	@echo "  make db-dump   Exporta el estado actual de la BD a database/stepmind_web.sql"
	@echo "  make shell     Abre una terminal bash dentro del contenedor web"
	@echo "  make db-shell  Abre cliente MySQL dentro del contenedor db"
	@echo "  make test-api  Ejecuta comprobaciones rápidas de los endpoints JSON"
	@echo "  make zip       Genera el paquete .zip limpio para entrega académica"

env:
	@if [ ! -f .env ]; then cp .env.example .env && echo "Creado .env desde .env.example"; fi

up: env
	$(COMPOSE) up -d --build
	@$(MAKE) --no-print-directory lan-url

down:
	$(COMPOSE) down

restart:
	$(COMPOSE) restart

rebuild: env
	$(COMPOSE) up -d --build --force-recreate
	@$(MAKE) --no-print-directory lan-url

logs:
	$(COMPOSE) logs -f --tail=100

status:
	$(COMPOSE) ps
	@$(MAKE) --no-print-directory lan-url

lan-url:
	@echo ""
	@echo "  StepMind Web listo:"
	@echo "    - Local:      http://localhost:$(WEB_PORT)"
	@echo "    - Red local:  http://$(LAN_IP):$(WEB_PORT)"
	@echo "    - Acceso:     http://$(LAN_IP):$(WEB_PORT)/acceso.html"
	@echo "    - phpMyAdmin: http://$(LAN_IP):$(PMA_PORT)"
	@echo ""

shell:
	$(COMPOSE) exec web bash

db-shell:
	$(COMPOSE) exec db sh -c 'mysql -u"$$MYSQL_USER" -p"$$MYSQL_PASSWORD" "$$MYSQL_DATABASE"'

db-reset:
	$(COMPOSE) down -v
	$(COMPOSE) up -d --build
	@echo "Esperando a que MySQL inicialice el esquema..."
	@sleep 6
	@$(MAKE) --no-print-directory status

db-dump:
	$(COMPOSE) exec -T db sh -c 'mysqldump -u"$$MYSQL_USER" -p"$$MYSQL_PASSWORD" --no-tablespaces --routines --triggers "$$MYSQL_DATABASE"' > database/stepmind_web.sql
	@echo "Exportado a database/stepmind_web.sql"

test-api:
	@echo "1) GET /api/csrf.php"
	@curl -fsS http://127.0.0.1:$(WEB_PORT)/api/csrf.php | head -c 200; echo ""
	@echo "2) GET /api/reviews.php"
	@curl -fsS http://127.0.0.1:$(WEB_PORT)/api/reviews.php | head -c 200; echo ""
	@echo "3) GET /api/me.php (sin sesión)"
	@curl -fsS http://127.0.0.1:$(WEB_PORT)/api/me.php | head -c 200; echo ""

zip:
	@rm -f StepMind_ProyectoFinal_WebApp.zip
	@zip -r StepMind_ProyectoFinal_WebApp.zip \
		public api src database docker docker-compose.yml Makefile .env.example README.md RUBRICA.md CONTROL_MIGRACION.md docs/MEMORIA_PROYECTO.md \
		-x "*.DS_Store" "*.mov" "*.log" ".env"
	@echo "Generado StepMind_ProyectoFinal_WebApp.zip"
