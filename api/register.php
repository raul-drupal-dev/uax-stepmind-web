<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\RateLimiter;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Repositories\ChildRepository;
use StepMind\Repositories\TelemetryRepository;
use StepMind\Repositories\UserRepository;

Response::requireMethod('POST');
Security::requireCsrf();

$pdo = Database::getConnection();
$limiter = new RateLimiter($pdo);
$limiter->checkOrFail('register', 6, 15);

$body = Response::readJsonBody();
$name = Validator::cleanString($body['name'] ?? '', 120);
$email = mb_strtolower(Validator::cleanString($body['email'] ?? '', 190), 'UTF-8');
$password = is_string($body['password'] ?? null) ? $body['password'] : '';
$roleInput = Validator::cleanString($body['role'] ?? 'padre', 20);
$role = $roleInput === 'docente' ? 'docente' : 'padre';

$errors = [];
if (mb_strlen($name, 'UTF-8') < 2) {
    $errors['name'] = 'Introduce tu nombre y apellidos (mínimo 2 caracteres).';
}
if (!Validator::isValidEmail($email)) {
    $errors['email'] = 'Introduce un correo electrónico válido.';
}
if (!Validator::isStrongPassword($password)) {
    $errors['password'] = 'La contraseña debe tener al menos 8 caracteres, mayúscula, minúscula, número y símbolo.';
}

if ($errors !== []) {
    Response::error('Revisa los campos del formulario.', 422, $errors);
}

$users = new UserRepository($pdo);
if ($users->findRawByEmail($email) !== null) {
    $limiter->recordAttempt('register');
    Response::error('Ya existe una cuenta registrada con ese correo electrónico.', 409, [
        'email' => 'Este correo ya está registrado.',
    ]);
}

$hash = Security::hashPassword($password);
$user = $users->create($name, $email, $hash, $role);

// Seed a starter child profile + telemetry so the dashboard is immediately demonstrable
$children = new ChildRepository($pdo);
$starterChild = $children->create($user->id, 'Sofía', 7, '🦊', 30, 2, false);
$telemetry = new TelemetryRepository($pdo);
$telemetry->seedStarterSessions($starterChild->id);

Security::regenerateSession();
$_SESSION['user_id'] = $user->id;
$_SESSION['user_role'] = $user->role;

Response::json([
    'ok' => true,
    'message' => 'Cuenta creada correctamente.',
    'user' => $user->toPublicArray(),
    'csrfToken' => Security::getCsrfToken(),
], 201);
