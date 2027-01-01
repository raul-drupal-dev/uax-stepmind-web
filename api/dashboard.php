<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use StepMind\Core\Database;
use StepMind\Core\Response;
use StepMind\Core\Security;
use StepMind\Repositories\ChildRepository;
use StepMind\Repositories\TelemetryRepository;
use StepMind\Repositories\UserRepository;

Response::requireMethod('GET');
$userId = Security::requireAuth();

$pdo = Database::getConnection();
$usersRepo = new UserRepository($pdo);
$user = $usersRepo->findById($userId);

if ($user === null) {
    Security::destroySession();
    Response::error('Sesión no válida.', 401);
}

$childRepo = new ChildRepository($pdo);
$telemetryRepo = new TelemetryRepository($pdo);

$visibleChildren = $user->role === 'admin'
    ? $childRepo->findAll()
    : $childRepo->findByParentId($user->id);

$requestedChildId = isset($_GET['child_id']) ? (int) $_GET['child_id'] : 0;
$selectedChild = null;

foreach ($visibleChildren as $child) {
    if ($requestedChildId > 0 && $child->id === $requestedChildId) {
        $selectedChild = $child;
        break;
    }
}
if ($selectedChild === null && $visibleChildren !== []) {
    $selectedChild = $visibleChildren[0];
}

$sessions = [];
$threeLayers = [];
$signals = [];
$kpis = [
    'totalSessions' => 0,
    'totalMinutes' => 0.0,
    'avgAccuracyPct' => 0.0,
    'avgResponseSec' => 0.0,
    'activeDays' => 0,
];

if ($selectedChild !== null) {
    $sessions = $telemetryRepo->findSessionsByChild($selectedChild->id, 20);
    $threeLayers = $telemetryRepo->buildThreeLayerByWorld($sessions);

    $totalMin = 0.0;
    $sumAcc = 0.0;
    $sumResp = 0.0;
    $respCount = 0;
    $daysSet = [];

    foreach ($sessions as $s) {
        $totalMin += (float) $s['durationMin'];
        $sumAcc += (float) $s['accuracyPct'];
        if ($s['avgResponseSec'] !== null) {
            $sumResp += (float) $s['avgResponseSec'];
            $respCount++;
        }
        $daysSet[substr((string) $s['playedAt'], 0, 10)] = true;
        if (!empty($s['signalFlag'])) {
            $signals[] = [
                'sessionId' => $s['id'],
                'gameTitle' => $s['gameTitle'],
                'subGameId' => $s['subGameId'],
                'playedAt' => $s['playedAt'],
                'message' => $s['signalFlag'],
            ];
        }
    }

    $count = count($sessions);
    $kpis = [
        'totalSessions' => $count,
        'totalMinutes' => round($totalMin, 1),
        'avgAccuracyPct' => $count > 0 ? round($sumAcc / $count, 1) : 0.0,
        'avgResponseSec' => $respCount > 0 ? round($sumResp / $respCount, 1) : 0.0,
        'activeDays' => count($daysSet),
    ];
}

Response::json([
    'ok' => true,
    'user' => $user->toPublicArray(),
    'children' => array_map(static fn ($c): array => $c->toArray(), $visibleChildren),
    'selectedChild' => $selectedChild?->toArray(),
    'kpis' => $kpis,
    'threeLayers' => $threeLayers,
    'signals' => $signals,
    'sessions' => $sessions,
    'csrfToken' => Security::getCsrfToken(),
]);
