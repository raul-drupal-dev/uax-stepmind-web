<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Repositories\UserRepository;

Response::requireMethod('POST');
Security::requireCsrf();
$userId = Security::requireAuth();

$body = Response::readJsonBody();
$plan = Validator::cleanString($body['plan'] ?? 'pro', 16);
$billing = Validator::cleanString($body['billing'] ?? 'monthly', 16);

$targetPlan = $plan === 'free' ? 'free' : 'pro';
$targetBilling = $targetPlan === 'pro'
    ? ($billing === 'annual' ? 'annual' : 'monthly')
    : null;

$pdo = Database::getConnection();
$usersRepo = new UserRepository($pdo);
$usersRepo->updatePlan($userId, $targetPlan, $targetBilling);
$updated = $usersRepo->findById($userId);

if ($updated === null) {
    Response::error('Usuario no encontrado.', 404);
}

$msg = $targetPlan === 'pro'
    ? '¡Enhorabuena! Tu cuenta ahora es StepMind Familia Pro (' . ($targetBilling === 'annual' ? '59 €/año' : '6,90 €/mes') . ', modo demostración).'
    : 'Plan cambiado a Familia Gratis.';

Response::json([
    'ok' => true,
    'message' => $msg,
    'user' => $updated->toPublicArray(),
]);
