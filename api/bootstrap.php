<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/src/Autoload.php';

use StepMind\Core\Response;
use StepMind\Core\Security;

set_exception_handler(static function (Throwable $e): void {
    error_log('[StepMind API Exception] ' . $e->getMessage());
    Response::error('Ha ocurrido un error interno en el servidor.', 500);
});

Security::startSecureSession();
