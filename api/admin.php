<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Repositories\ChildRepository;
use StepMind\Repositories\ContactRepository;
use StepMind\Repositories\ReviewRepository;
use StepMind\Repositories\TelemetryRepository;
use StepMind\Repositories\UserRepository;

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
Security::requireRole(['admin']);

$pdo = Database::getConnection();
$usersRepo = new UserRepository($pdo);
$childRepo = new ChildRepository($pdo);
$telemetryRepo = new TelemetryRepository($pdo);
$contactRepo = new ContactRepository($pdo);
$reviewRepo = new ReviewRepository($pdo);

if ($method === 'GET') {
    $allUsers = $usersRepo->listAllForAdmin();
    $allChildren = $childRepo->findAll();
    $allContacts = $contactRepo->listAll(50);
    $allReviews = $reviewRepo->listPublished(50);

    $proUsers = count(array_filter($allUsers, static fn (array $u): bool => $u['plan'] === 'pro'));
    $pendingContacts = count(array_filter($allContacts, static fn (array $c): bool => $c['status'] === 'nuevo'));

    Response::json([
        'ok' => true,
        'stats' => [
            'totalUsers' => count($allUsers),
            'proUsers' => $proUsers,
            'totalChildren' => count($allChildren),
            'totalSessions' => $telemetryRepo->countTotalSessions(),
            'pendingContacts' => $pendingContacts,
            'totalReviews' => count($allReviews),
        ],
        'users' => $allUsers,
        'contacts' => $allContacts,
        'reviews' => $allReviews,
    ]);
}

if ($method === 'POST') {
    Security::requireCsrf();
    $body = Response::readJsonBody();
    $action = Validator::cleanString($body['action'] ?? '', 40);

    if ($action === 'toggle_plan') {
        $targetUserId = (int) ($body['userId'] ?? 0);
        $plan = Validator::cleanString($body['plan'] ?? 'pro', 16);
        $usersRepo->updatePlan($targetUserId, $plan, $plan === 'pro' ? 'monthly' : null);
        Response::json(['ok' => true, 'message' => 'Plan actualizado en MySQL.']);
    }

    if ($action === 'update_role') {
        $targetUserId = (int) ($body['userId'] ?? 0);
        $currentAdminId = Security::getCurrentUserId();
        if ($targetUserId === $currentAdminId) {
            Response::error('No puedes cambiar tu propio rol de administrador.', 400);
        }
        $role = Validator::cleanString($body['role'] ?? 'padre', 20);
        if (!$usersRepo->updateRole($targetUserId, $role)) {
            Response::error('Rol no válido.', 422);
        }
        Response::json(['ok' => true, 'message' => 'Rol actualizado correctamente.']);
    }

    if ($action === 'contact_status') {
        $contactId = (int) ($body['contactId'] ?? 0);
        $status = Validator::cleanString($body['status'] ?? 'revisado', 20);
        if (!$contactRepo->updateStatus($contactId, $status)) {
            Response::error('Estado de contacto no válido.', 422);
        }
        Response::json(['ok' => true, 'message' => 'Estado de consulta actualizado.']);
    }

    if ($action === 'delete_review') {
        $reviewId = (int) ($body['reviewId'] ?? 0);
        $reviewRepo->deleteById($reviewId);
        Response::json(['ok' => true, 'message' => 'Reseña eliminada.']);
    }

    Response::error('Acción de administración no reconocida.', 400);
}

Response::error('Método HTTP no permitido.', 405);
