-- ============================================================================
-- StepMind Web — Esquema MySQL 8.0 + Datos de Demostración (Telemetría Real)
-- Proyecto Full Stack — Ingeniería Web 1 (UAX)
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+01:00';

CREATE DATABASE IF NOT EXISTS `stepmind_web`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `stepmind_web`;

-- ----------------------------------------------------------------------------
-- 1. Tabla de usuarios (Roles: admin, padre, docente · Plan: free, pro)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'padre', 'docente') NOT NULL DEFAULT 'padre',
  `plan` ENUM('free', 'pro') NOT NULL DEFAULT 'free',
  `plan_billing` ENUM('monthly', 'annual') DEFAULT NULL,
  `parent_pin` CHAR(4) NOT NULL DEFAULT '1234',
  `dyslexia_mode` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. Tabla de perfiles infantiles vinculados a un padre/docente
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `children` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `parent_user_id` INT UNSIGNED NOT NULL,
  `name` VARCHAR(80) NOT NULL,
  `age` TINYINT UNSIGNED NOT NULL DEFAULT 7,
  `avatar_emoji` VARCHAR(16) NOT NULL DEFAULT '🦊',
  `daily_limit_min` SMALLINT UNSIGNED NOT NULL DEFAULT 30,
  `difficulty_level` TINYINT UNSIGNED NOT NULL DEFAULT 2,
  `dyslexia_support` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_children_parent` (`parent_user_id`),
  CONSTRAINT `fk_children_parent` FOREIGN KEY (`parent_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. Tabla de sesiones de telemetría (fiel a StepMind/src/lib/telemetryTypes.ts)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `telemetry_sessions` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `child_id` INT UNSIGNED NOT NULL,
  `world_id` VARCHAR(32) NOT NULL,
  `sub_game_id` VARCHAR(48) NOT NULL,
  `game_title` VARCHAR(100) NOT NULL,
  `status` ENUM('active', 'completed', 'abandoned') NOT NULL DEFAULT 'completed',
  `duration_ms` INT UNSIGNED NOT NULL DEFAULT 0,
  `accuracy_pct` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `avg_response_sec` DECIMAL(6,2) DEFAULT NULL,
  `expert_benchmark_pct` TINYINT UNSIGNED NOT NULL DEFAULT 78,
  `peers_avg_pct` TINYINT UNSIGNED NOT NULL DEFAULT 72,
  `signal_flag` VARCHAR(140) DEFAULT NULL,
  `summary_json` JSON NOT NULL,
  `played_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_telemetry_child_date` (`child_id`, `played_at`),
  KEY `idx_telemetry_subgame` (`sub_game_id`),
  CONSTRAINT `fk_telemetry_child` FOREIGN KEY (`child_id`) REFERENCES `children` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. Tabla de contactos y solicitudes de demo (index, contacto, profesionales)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `contacts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `subject` VARCHAR(160) NOT NULL,
  `role_type` VARCHAR(60) NOT NULL DEFAULT 'familia',
  `message` TEXT NOT NULL,
  `source_page` VARCHAR(40) NOT NULL DEFAULT 'contacto',
  `status` ENUM('nuevo', 'revisado', 'respondido') NOT NULL DEFAULT 'nuevo',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contacts_status` (`status`),
  KEY `idx_contacts_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. Tabla de reseñas de familias y docentes
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `reviews` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `author_name` VARCHAR(100) NOT NULL,
  `author_role` VARCHAR(60) NOT NULL DEFAULT 'Familia',
  `rating` TINYINT UNSIGNED NOT NULL DEFAULT 5,
  `comment` TEXT NOT NULL,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_reviews_published` (`is_published`, `created_at`),
  CONSTRAINT `fk_reviews_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. Tabla de control de intentos (Rate Limiting contra fuerza bruta / spam)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `login_attempts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ip_address` VARCHAR(45) NOT NULL,
  `action_key` VARCHAR(64) NOT NULL,
  `attempted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rate_lookup` (`ip_address`, `action_key`, `attempted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- DATOS DE DEMOSTRACIÓN (Contraseñas cifradas con Argon2id)
--   Admin:   admin@stepmind.app  / Admin1234!
--   Padre:   laura@stepmind.app  / Padre1234!
--   Docente: elena@colegio.es    / Docente1234!
-- ============================================================================

INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `role`, `plan`, `plan_billing`, `parent_pin`, `dyslexia_mode`) VALUES
(1, 'Raúl Admin (StepMind)', 'admin@stepmind.app', '$argon2id$v=19$m=65536,t=4,p=1$eGdZZVBMQnlvTDJCbWdkVQ$W/dlPyWvoKXJ6YkFTh3y+Dnupx79r625AgKhEvaSJlk', 'admin', 'pro', 'annual', '0000', 0),
(2, 'Laura Martín', 'laura@stepmind.app', '$argon2id$v=19$m=65536,t=4,p=1$eXUyTWtwNTBvakc4RkN4aA$tOragyPbKg0xneM+lTxSzBSQLsr95lJrEElCHXHy42c', 'padre', 'free', NULL, '1234', 0),
(3, 'Elena Morales (PT/AL)', 'elena@colegio.es', '$argon2id$v=19$m=65536,t=4,p=1$WUc3dzdueWlRUUtVcW8yNQ$BNx2Fphlkn6/B99EaMNYgIeqq+LRTjq6dFgtrF54j28', 'docente', 'pro', 'annual', '2580', 1);

INSERT INTO `children` (`id`, `parent_user_id`, `name`, `age`, `avatar_emoji`, `daily_limit_min`, `difficulty_level`, `dyslexia_support`) VALUES
(1, 2, 'Lucía', 7, '🦊', 30, 2, 0),
(2, 3, 'Mateo', 9, '🚀', 40, 3, 1);

-- ----------------------------------------------------------------------------
-- Sesiones de telemetría realistas para Lucía (7 años, hija de Laura)
-- Fieles a StepMind/src/lib/telemetryTypes.ts
-- ----------------------------------------------------------------------------
INSERT INTO `telemetry_sessions`
  (`child_id`, `world_id`, `sub_game_id`, `game_title`, `status`, `duration_ms`, `accuracy_pct`, `avg_response_sec`, `expert_benchmark_pct`, `peers_avg_pct`, `signal_flag`, `summary_json`, `played_at`)
VALUES
-- 1. Cuentos Interactivos (reading_stories — StoryTelemetrySummary)
(1, 'reading', 'reading_stories', 'Cuentos: El bosque de las luciérnagas', 'completed', 492000, 86.00, 48.20, 80, 74, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'reading_stories',
   'storyId', 'story_firefly_forest',
   'storyTitle', 'El bosque de las luciérnagas',
   'totalPages', 6,
   'pagesCompleted', 6,
   'totalReadingMs', 318000,
   'totalRereadMs', 42000,
   'totalQuizMs', 132000,
   'avgPageSeconds', 53.0,
   'autonomousPagesCount', 5,
   'autonomousWordsCount', 248,
   'estimatedWpm', 68,
   'hintOpenedCount', 1,
   'wordHelpTotalCount', 4,
   'slowWordHelpCount', 2,
   'rereadCount', 2,
   'fastSkipPages', JSON_ARRAY(),
   'accuracyPct', 86,
   'helpedWordsDetail', JSON_ARRAY(
     JSON_OBJECT('word', 'luciérnaga', 'count', 2, 'slowCount', 1, 'pages', JSON_ARRAY(2, 4)),
     JSON_OBJECT('word', 'brújula', 'count', 1, 'slowCount', 1, 'pages', JSON_ARRAY(3)),
     JSON_OBJECT('word', 'sendero', 'count', 1, 'slowCount', 0, 'pages', JSON_ARRAY(5))
   )
 ),
 NOW() - INTERVAL 6 DAY + INTERVAL 17 HOUR),

-- 2. Cazadores de Palabras (literacy_words — WordsTelemetrySummary con señal preventiva b/d)
(1, 'literacy', 'literacy_words', 'Cazadores de Palabras', 'completed', 348000, 75.00, 6.40, 78, 72,
 'Señal orientativa: 3 confusiones en letras espejo (b/d, p/q). No constituye diagnóstico.',
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'literacy_words',
   'abandoned', FALSE,
   'totalRounds', 8,
   'completedRounds', 8,
   'totalDurationMs', 348000,
   'avgResponseSeconds', 6.4,
   'accuracyPct', 75,
   'slowResponseCount', 2,
   'discriminationErrors', 1,
   'mirrorErrors', 3,
   'phoneticErrors', 1,
   'sequenceErrors', 0,
   'impulsiveCount', 1,
   'resetCount', 2,
   'recoveredAfterResetCount', 2,
   'avgFirstTapMs', 1940,
   'avgInterLetterMs', 810,
   'confusions', JSON_ARRAY(
     JSON_OBJECT('expected', 'b', 'chosen', 'd', 'count', 2),
     JSON_OBJECT('expected', 'p', 'chosen', 'q', 'count', 1)
   )
 ),
 NOW() - INTERVAL 5 DAY + INTERVAL 18 HOUR),

-- 3. Sumas y Restas (math_arithmetic — ArithmeticTelemetrySummary)
(1, 'math', 'math_arithmetic', 'Sumas y Restas (Nivel 2)', 'completed', 390000, 83.30, 5.80, 80, 73, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'math_arithmetic',
   'abandoned', FALSE,
   'totalRounds', 12,
   'completedRounds', 12,
   'totalDurationMs', 390000,
   'avgResponseSeconds', 5.8,
   'accuracyPct', 83.3,
   'hintCount', 2,
   'autoVisualAidRounds', 3,
   'slowResponseCount', 1,
   'impulsiveCount', 1,
   'impulsiveWrongCount', 1,
   'offByOneErrors', 1,
   'wrongOperatorErrors', 0,
   'tenOffsetErrors', 1,
   'calculationErrors', 0,
   'carryRoundsCount', 4,
   'carryAccuracyPct', 75,
   'noCarryAccuracyPct', 88,
   'autonomousAccuracyPct', 86,
   'visualAidAccuracyPct', 80,
   'byOperator', JSON_OBJECT(
     'addition', JSON_OBJECT('total', 7, 'correct', 6, 'avgSec', 5.1),
     'subtraction', JSON_OBJECT('total', 5, 'correct', 4, 'avgSec', 6.8)
   )
 ),
 NOW() - INTERVAL 4 DAY + INTERVAL 17 HOUR),

-- 4. Memoria Cósmica (focus_memory — MemoryTelemetrySummary)
(1, 'focus', 'focus_memory', 'Memoria Cósmica', 'completed', 265000, 84.00, 3.90, 76, 70, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'focus_memory',
   'abandoned', FALSE,
   'totalPairs', 8,
   'pairsFoundCount', 8,
   'totalCards', 16,
   'wordMatchMode', FALSE,
   'totalAttempts', 11,
   'mismatchCount', 3,
   'totalDurationMs', 265000,
   'avgResponseSeconds', 3.9,
   'accuracyPct', 84,
   'slowPairCount', 1,
   'knownCardMismatchCount', 1,
   'explorationMismatchCount', 2,
   'repeatCardFlipCount', 1,
   'avgInterFlipMs', 1120
 ),
 NOW() - INTERVAL 3 DAY + INTERVAL 18 HOUR),

-- 5. La Tiendita del Bosque (math_shop — ShopTelemetrySummary)
(1, 'math', 'math_shop', 'La Tiendita del Bosque', 'completed', 415000, 88.00, 7.20, 80, 74, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'math_shop',
   'abandoned', FALSE,
   'totalRounds', 8,
   'completedRounds', 8,
   'totalDurationMs', 415000,
   'avgResponseSeconds', 7.2,
   'accuracyPct', 88,
   'hintCount', 1,
   'slowResponseCount', 1,
   'impulsiveCount', 0,
   'changeProblemsAccuracyPct', 85,
   'sumProblemsAccuracyPct', 92
 ),
 NOW() - INTERVAL 2 DAY + INTERVAL 17 HOUR),

-- 6. Laberinto del Zorro (logic_maze — MazeTelemetrySummary)
(1, 'logic', 'logic_maze', 'Laberinto del Zorro', 'completed', 310000, 91.00, 4.50, 78, 72, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'logic_maze',
   'abandoned', FALSE,
   'totalRounds', 6,
   'completedRounds', 6,
   'totalDurationMs', 310000,
   'avgResponseSeconds', 4.5,
   'accuracyPct', 91,
   'deadEndHits', 2,
   'backtrackCount', 2,
   'optimalPathRatioPct', 89
 ),
 NOW() - INTERVAL 1 DAY + INTERVAL 18 HOUR),

-- 7. Verdadero o Falso Exprés (reading_true_false — TrueFalseTelemetrySummary)
(1, 'reading', 'reading_true_false', 'Verdadero o Falso Exprés', 'completed', 298000, 87.50, 5.40, 80, 74, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'reading_true_false',
   'abandoned', FALSE,
   'totalRounds', 8,
   'completedRounds', 8,
   'totalDurationMs', 298000,
   'avgResponseSeconds', 5.4,
   'accuracyPct', 87.5,
   'slowResponseCount', 1,
   'impulsiveCount', 1,
   'impulsiveWrongCount', 0,
   'trueItemsTotal', 4,
   'trueItemsCorrect', 4,
   'falseItemsTotal', 4,
   'falseItemsCorrect', 3,
   'negationItemsTotal', 2,
   'negationItemsCorrect', 2,
   'autonomousRoundsCount', 7
 ),
 NOW() - INTERVAL 14 HOUR),

-- 8. Cazadores de Sílabas (literacy_syllables — mejora progresiva hoy)
(1, 'literacy', 'literacy_syllables', 'Cazadores de Sílabas', 'completed', 325000, 85.00, 5.10, 78, 72, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'literacy_syllables',
   'abandoned', FALSE,
   'totalRounds', 10,
   'completedRounds', 10,
   'totalDurationMs', 325000,
   'avgResponseSeconds', 5.1,
   'accuracyPct', 85,
   'adjacentSwapErrors', 1,
   'initialSyllableErrors', 0,
   'resetCount', 1,
   'slowResponseCount', 1
 ),
 NOW() - INTERVAL 3 HOUR);

-- Sesiones de demostración para Mateo (9 años, alumno de Elena)
INSERT INTO `telemetry_sessions`
  (`child_id`, `world_id`, `sub_game_id`, `game_title`, `status`, `duration_ms`, `accuracy_pct`, `avg_response_sec`, `expert_benchmark_pct`, `peers_avg_pct`, `signal_flag`, `summary_json`, `played_at`)
VALUES
(2, 'math', 'math_arithmetic', 'Sumas y Restas con Llevadas (Nivel 3)', 'completed', 440000, 78.00, 6.90, 80, 75,
 'Señal orientativa: mayor tiempo en restas con llevada (8,2 s/op). Recomendado reforzar apoyo visual.',
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'math_arithmetic',
   'abandoned', FALSE,
   'totalRounds', 10,
   'completedRounds', 10,
   'totalDurationMs', 440000,
   'avgResponseSeconds', 6.9,
   'accuracyPct', 78,
   'carryRoundsCount', 6,
   'carryAccuracyPct', 67,
   'noCarryAccuracyPct', 95,
   'offByOneErrors', 2,
   'tenOffsetErrors', 0
 ),
 NOW() - INTERVAL 2 DAY),
(2, 'reading', 'reading_stories', 'Cuentos: El faro de las estrellas', 'completed', 540000, 82.00, 44.00, 80, 76, NULL,
 JSON_OBJECT(
   'version', 1,
   'subGameId', 'reading_stories',
   'storyId', 'story_star_lighthouse',
   'storyTitle', 'El faro de las estrellas',
   'totalPages', 6,
   'pagesCompleted', 6,
   'totalReadingMs', 350000,
   'totalRereadMs', 38000,
   'totalQuizMs', 152000,
   'estimatedWpm', 82,
   'wordHelpTotalCount', 3,
   'rereadCount', 1,
   'accuracyPct', 82
 ),
 NOW() - INTERVAL 1 DAY);

-- ----------------------------------------------------------------------------
-- Reseñas iniciales de la comunidad
-- ----------------------------------------------------------------------------
INSERT INTO `reviews` (`user_id`, `author_name`, `author_role`, `rating`, `comment`, `is_published`, `created_at`) VALUES
(2, 'Laura M.', 'Familia', 5, 'Mi hija de 7 años pide jugar a La Tiendita antes de cenar. Poder seguir su partida desde mi móvil con límite de tiempo me da muchísima tranquilidad.', 1, NOW() - INTERVAL 5 DAY),
(NULL, 'Carlos R.', 'Padre y orientador', 5, 'El modo dislexia y poder imprimir el informe con las 3 capas nos ayudó muchísimo para comentarlo con su tutora del colegio.', 1, NOW() - INTERVAL 3 DAY),
(3, 'Elena Morales', 'Docente PT/AL', 4, 'Lo usamos en sesiones de apoyo de lectoescritura con tablets del aula. Poder asignar solo los mundos de un objetivo concreto ahorra mucho tiempo.', 1, NOW() - INTERVAL 1 DAY);

-- ----------------------------------------------------------------------------
-- Contactos / Solicitudes de demo iniciales
-- ----------------------------------------------------------------------------
INSERT INTO `contacts` (`name`, `email`, `subject`, `role_type`, `message`, `source_page`, `status`, `created_at`) VALUES
('CEIP Parque Norte', 'orientacion@ceipparquenorte.es', 'Solicitud de demo para aula PT/AL', 'colegio', 'Nos gustaría probar StepMind en 12 tablets del aula de apoyo para 1º y 2º de Primaria.', 'profesionales', 'nuevo', NOW() - INTERVAL 2 DAY),
('Marta Gómez', 'marta.gomez@ejemplo.es', 'Consulta sobre perfiles en Familia Pro', 'familia', 'Tenemos 3 hijos de 5, 8 y 10 años. ¿Cada uno tiene su propio límite diario independiente?', 'contacto', 'revisado', NOW() - INTERVAL 1 DAY);
