<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Repositories\ChildRepository;
use StepMind\Repositories\TelemetryRepository;
use StepMind\Repositories\UserRepository;

Response::requireMethod('POST');
Security::requireCsrf();
$userId = Security::requireAuth();

$pdo = Database::getConnection();
$usersRepo = new UserRepository($pdo);
$childRepo = new ChildRepository($pdo);
$user = $usersRepo->findById($userId);

if ($user === null) {
    Response::error('Usuario no encontrado.', 401);
}

$body = Response::readJsonBody();
$action = Validator::cleanString($body['action'] ?? 'update', 30);

if ($action === 'update_pin') {
    $pin = Validator::cleanString($body['pin'] ?? '', 4);
    if (!Validator::isValidPin($pin)) {
        Response::error('El PIN parental debe tener exactamente 4 dígitos numéricos.', 422, [
            'pin' => 'Introduce 4 dígitos.',
        ]);
    }
    $usersRepo->updateParentPin($user->id, $pin);
    Response::json([
        'ok' => true,
        'message' => 'PIN parental actualizado correctamente.',
        'parentPin' => $pin,
    ]);
}

if ($action === 'create') {
    $name = Validator::cleanString($body['name'] ?? '', 80);
    $age = (int) ($body['age'] ?? 7);
    $emoji = Validator::cleanString($body['avatarEmoji'] ?? '🦊', 16);
    $limitMin = (int) ($body['dailyLimitMin'] ?? 30);
    $difficulty = (int) ($body['difficultyLevel'] ?? 2);
    $dyslexia = (bool) ($body['dyslexiaSupport'] ?? false);

    if (mb_strlen($name, 'UTF-8') < 2) {
        Response::error('El nombre del perfil infantil debe tener al menos 2 caracteres.', 422);
    }

    $currentCount = $childRepo->countByParentId($user->id);
    if ($currentCount >= $user->getMaxChildrenAllowed()) {
        Response::error(
            'Has alcanzado el límite de ' . $user->getMaxChildrenAllowed() . ' perfiles en tu plan actual. Pásate a Familia Pro para crear hasta 5 perfiles.',
            403
        );
    }

    $allowedEmojis = ['🦊', '🚀', '🦉', '🐼', '🦁', '🐙', '🦄', '🐸'];
    if (!in_array($emoji, $allowedEmojis, true)) {
        $emoji = '🦊';
    }

    $child = $childRepo->create($user->id, $name, $age, $emoji, $limitMin, $difficulty, $dyslexia);
    $telemetry = new TelemetryRepository($pdo);
    $telemetry->seedStarterSessions($child->id);

    Response::json([
        'ok' => true,
        'message' => 'Perfil infantil de ' . $child->name . ' creado correctamente.',
        'child' => $child->toArray(),
    ], 201);
}

if ($action === 'update') {
    $childId = (int) ($body['childId'] ?? 0);
    $child = $childRepo->findById($childId);
    if ($child === null) {
        Response::error('Perfil infantil no encontrado.', 404);
    }
    if ($user->role !== 'admin' && $child->parentUserId !== $user->id) {
        Response::error('No puedes modificar un perfil que no pertenece a tu cuenta.', 403);
    }

    $limitMin = (int) ($body['dailyLimitMin'] ?? $child->dailyLimitMin);
    $difficulty = (int) ($body['difficultyLevel'] ?? $child->difficultyLevel);
    $dyslexia = isset($body['dyslexiaSupport']) ? (bool) $body['dyslexiaSupport'] : $child->dyslexiaSupport;

    $childRepo->updateSettings($child->id, $limitMin, $difficulty, $dyslexia);
    $updated = $childRepo->findById($child->id);

    Response::json([
        'ok' => true,
        'message' => 'Ajustes de ' . $child->name . ' guardados en MySQL.',
        'child' => $updated?->toArray(),
    ]);
}

Response::error('Acción no soportada.', 400);
