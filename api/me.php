<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Repositories\ChildRepository;
use StepMind\Repositories\UserRepository;

Response::requireMethod('GET');

$userId = Security::getCurrentUserId();
if ($userId === null) {
    Response::json([
        'ok' => true,
        'authenticated' => false,
        'user' => null,
        'children' => [],
        'csrfToken' => Security::getCsrfToken(),
    ]);
}

$pdo = Database::getConnection();
$users = new UserRepository($pdo);
$user = $users->findById($userId);

if ($user === null) {
    Security::destroySession();
    Response::json([
        'ok' => true,
        'authenticated' => false,
        'user' => null,
        'children' => [],
    ]);
}

// Keep session role synced with DB
$_SESSION['user_role'] = $user->role;

$childRepo = new ChildRepository($pdo);
$children = $user->role === 'admin'
    ? $childRepo->findAll()
    : $childRepo->findByParentId($user->id);

Response::json([
    'ok' => true,
    'authenticated' => true,
    'user' => $user->toPublicArray(),
    'children' => array_map(static fn ($c): array => $c->toArray(), $children),
    'csrfToken' => Security::getCsrfToken(),
]);
