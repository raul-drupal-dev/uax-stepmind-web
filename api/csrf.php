<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Response;
use StepMind\Core\Security;

Response::requireMethod('GET');

Response::json([
    'ok' => true,
    'csrfToken' => Security::getCsrfToken(),
]);
