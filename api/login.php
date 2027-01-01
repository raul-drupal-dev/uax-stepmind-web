<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\RateLimiter;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Models\User;
use StepMind\Repositories\UserRepository;

Response::requireMethod('POST');
Security::requireCsrf();

$pdo = Database::getConnection();
$limiter = new RateLimiter($pdo);

$body = Response::readJsonBody();
$email = mb_strtolower(Validator::cleanString($body['email'] ?? '', 190), 'UTF-8');
$password = is_string($body['password'] ?? null) ? $body['password'] : '';

$errors = [];
if (!Validator::isValidEmail($email)) {
    $errors['email'] = 'Introduce un correo electrónico válido.';
}
if ($password === '') {
    $errors['password'] = 'Introduce tu contraseña.';
}
if ($errors !== []) {
    Response::error('Revisa los datos introducidos.', 422, $errors);
}

$rateKey = 'login:' . substr(hash('sha256', $email), 0, 16);
$limiter->checkOrFail($rateKey, 8, 15);

$users = new UserRepository($pdo);
$rawUser = $users->findRawByEmail($email);

// Generic error message to prevent user/email enumeration (RUBRICA.md 3.2)
if ($rawUser === null || !Security::verifyPassword($password, (string) $rawUser['password_hash'])) {
    $limiter->recordAttempt($rateKey);
    Response::error('Credenciales incorrectas.', 401);
}

$limiter->clearAttempts($rateKey);
Security::regenerateSession();

$user = User::fromRow($rawUser);
$_SESSION['user_id'] = $user->id;
$_SESSION['user_role'] = $user->role;

Response::json([
    'ok' => true,
    'message' => 'Sesión iniciada correctamente.',
    'user' => $user->toPublicArray(),
    'csrfToken' => Security::getCsrfToken(),
]);
