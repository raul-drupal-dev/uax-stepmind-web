<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Response;
use StepMind\Core\Security;

Response::requireMethod('POST');
Security::requireCsrf();

Security::destroySession();
Security::startSecureSession();
Security::regenerateSession();

Response::json([
    'ok' => true,
    'message' => 'Sesión cerrada de forma segura.',
    'csrfToken' => Security::getCsrfToken(),
]);
