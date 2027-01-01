<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\RateLimiter;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Repositories\ReviewRepository;
use StepMind\Repositories\UserRepository;

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$pdo = Database::getConnection();
$reviewsRepo = new ReviewRepository($pdo);

if ($method === 'GET') {
    $reviews = $reviewsRepo->listPublished(30);
    Response::json([
        'ok' => true,
        'reviews' => $reviews,
    ]);
}

if ($method === 'POST') {
    Security::requireCsrf();
    $userId = Security::requireAuth();

    $limiter = new RateLimiter($pdo);
    $limiter->checkOrFail('review:' . $userId, 5, 15);

    $body = Response::readJsonBody();
    $rating = (int) ($body['rating'] ?? 5);
    $comment = Validator::cleanString($body['comment'] ?? '', 1000);

    $errors = [];
    if ($rating < 1 || $rating > 5) {
        $errors['rating'] = 'La valoración debe estar entre 1 y 5 estrellas.';
    }
    if (mb_strlen($comment, 'UTF-8') < 10) {
        $errors['comment'] = 'Escribe al menos 10 caracteres en tu reseña.';
    }
    if ($errors !== []) {
        Response::error('Revisa los campos de tu reseña.', 422, $errors);
    }

    $usersRepo = new UserRepository($pdo);
    $user = $usersRepo->findById($userId);
    if ($user === null) {
        Response::error('Usuario no encontrado.', 401);
    }

    $limiter->recordAttempt('review:' . $userId);
    $created = $reviewsRepo->create($user->id, $user->name, $user->getRoleLabel(), $rating, $comment);

    Response::json([
        'ok' => true,
        'message' => 'Reseña publicada y guardada en MySQL.',
        'review' => $created,
    ], 201);
}

Response::error('Método HTTP no permitido.', 405);
