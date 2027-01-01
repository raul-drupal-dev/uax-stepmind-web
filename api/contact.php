<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\RateLimiter;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Core\Validator;
use StepMind\Repositories\ContactRepository;

Response::requireMethod('POST');
Security::requireCsrf();

$pdo = Database::getConnection();
$limiter = new RateLimiter($pdo);
$limiter->checkOrFail('contact', 6, 15);

$body = Response::readJsonBody();
$name = Validator::cleanString($body['name'] ?? '', 120);
$email = mb_strtolower(Validator::cleanString($body['email'] ?? '', 190), 'UTF-8');
$subject = Validator::cleanString($body['subject'] ?? 'Consulta desde la web', 160);
$roleType = Validator::cleanString($body['roleType'] ?? ($body['role'] ?? 'familia'), 60);
$message = Validator::cleanString($body['message'] ?? '', 2000);
$sourcePage = Validator::cleanString($body['sourcePage'] ?? 'contacto', 40);

if ($subject === '') {
    $subject = 'Consulta desde StepMind Web';
}

$errors = [];
if (mb_strlen($name, 'UTF-8') < 2) {
    $errors['name'] = 'Indica tu nombre o el nombre del centro.';
}
if (!Validator::isValidEmail($email)) {
    $errors['email'] = 'Introduce un correo electrónico válido.';
}
if (mb_strlen($subject, 'UTF-8') < 3) {
    $errors['subject'] = 'Indica un asunto breve.';
}
if (mb_strlen($message, 'UTF-8') < 10) {
    $errors['message'] = 'Cuéntanos un poco más (mínimo 10 caracteres).';
}

if ($errors !== []) {
    Response::error('Revisa los campos del formulario.', 422, $errors);
}

$limiter->recordAttempt('contact');

$contacts = new ContactRepository($pdo);
$contactId = $contacts->create($name, $email, $subject, $message, $roleType, $sourcePage);

Response::json([
    'ok' => true,
    'id' => $contactId,
    'message' => '¡Gracias, ' . $name . '! Tu mensaje se ha guardado en el servidor y te responderemos en menos de 24 horas.',
], 201);
