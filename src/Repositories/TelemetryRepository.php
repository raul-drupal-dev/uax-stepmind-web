<?php
declare(strict_types=1);

namespace StepMind\Repositories;

use PDO;

/**
 * Repository for StepMind telemetry sessions, 3-layer aggregates and daily activity.
 */
final class TelemetryRepository extends BaseRepository
{
    /**
     * @return array<int, array<string, mixed>>
     */
    public function findSessionsByChild(int $childId, int $limit = 20): array
    {
        $stmt = $this->pdo->prepare(
            'SELECT id, child_id, world_id, sub_game_id, game_title, status,
                    duration_ms, accuracy_pct, avg_response_sec,
                    expert_benchmark_pct, peers_avg_pct, signal_flag,
                    summary_json, played_at
             FROM telemetry_sessions
             WHERE child_id = :cid
             ORDER BY played_at DESC
             LIMIT :lim'
        );
        $stmt->bindValue(':cid', $childId, PDO::PARAM_INT);
        $stmt->bindValue(':lim', max(1, min(50, $limit)), PDO::PARAM_INT);
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        return array_map(static function (array $r): array {
            $decoded = json_decode((string) $r['summary_json'], true);
            return [
                'id' => (int) $r['id'],
                'childId' => (int) $r['child_id'],
                'worldId' => (string) $r['world_id'],
                'subGameId' => (string) $r['sub_game_id'],
                'gameTitle' => (string) $r['game_title'],
                'status' => (string) $r['status'],
                'durationMs' => (int) $r['duration_ms'],
                'durationMin' => round(((int) $r['duration_ms']) / 60000, 1),
                'accuracyPct' => round((float) $r['accuracy_pct'], 1),
                'avgResponseSec' => $r['avg_response_sec'] !== null ? round((float) $r['avg_response_sec'], 2) : null,
                'expertBenchmarkPct' => (int) $r['expert_benchmark_pct'],
                'peersAvgPct' => (int) $r['peers_avg_pct'],
                'signalFlag' => $r['signal_flag'] !== null ? (string) $r['signal_flag'] : null,
                'summary' => is_array($decoded) ? $decoded : [],
                'playedAt' => (string) $r['played_at'],
            ];
        }, $rows);
    }

    /**
     * Builds 3-layer comparison averages grouped by world_id.
     *
     * @param array<int, array<string, mixed>> $sessions
     * @return array<int, array<string, mixed>>
     */
    public function buildThreeLayerByWorld(array $sessions): array
    {
        $worldNames = [
            'reading' => 'Comprensión Lectora',
            'literacy' => 'Lectoescritura',
            'math' => 'Matemáticas',
            'focus' => 'Atención y Memoria',
            'logic' => 'Lógica Espacial',
            'music' => 'Música',
            'languages' => 'Idiomas',
            'blocks' => 'Bloques 3D',
            'boardgames' => 'Juegos de Mesa',
        ];

        $buckets = [];
        foreach ($sessions as $s) {
            $w = (string) $s['worldId'];
            if (!isset($buckets[$w])) {
                $buckets[$w] = [
                    'worldId' => $w,
                    'worldName' => $worldNames[$w] ?? ucfirst($w),
                    'count' => 0,
                    'sumExpert' => 0.0,
                    'sumPeers' => 0.0,
                    'sumChild' => 0.0,
                    'sumMin' => 0.0,
                ];
            }
            $buckets[$w]['count']++;
            $buckets[$w]['sumExpert'] += (float) $s['expertBenchmarkPct'];
            $buckets[$w]['sumPeers'] += (float) $s['peersAvgPct'];
            $buckets[$w]['sumChild'] += (float) $s['accuracyPct'];
            $buckets[$w]['sumMin'] += (float) $s['durationMin'];
        }

        $result = [];
        foreach ($buckets as $b) {
            $c = max(1, (int) $b['count']);
            $result[] = [
                'worldId' => $b['worldId'],
                'worldName' => $b['worldName'],
                'sessionsCount' => $c,
                'totalMinutes' => round($b['sumMin'], 1),
                'expertPct' => (int) round($b['sumExpert'] / $c),
                'peersPct' => (int) round($b['sumPeers'] / $c),
                'childPct' => (int) round($b['sumChild'] / $c),
            ];
        }
        return $result;
    }

    /**
     * Seeds starter telemetry for a newly created child profile so charts are immediately populated.
     */
    public function seedStarterSessions(int $childId): void
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO telemetry_sessions
              (child_id, world_id, sub_game_id, game_title, status, duration_ms, accuracy_pct,
               avg_response_sec, expert_benchmark_pct, peers_avg_pct, signal_flag, summary_json, played_at)
             VALUES
              (:cid, :world, :sub, :title, :status, :dur, :acc, :resp, :exp, :peers, :sig, :json, NOW() - INTERVAL :days DAY)'
        );

        $starters = [
            [
                'world' => 'reading',
                'sub' => 'reading_stories',
                'title' => 'Cuentos: El bosque de las luciérnagas',
                'dur' => 420000,
                'acc' => 84.0,
                'resp' => 46.5,
                'exp' => 80,
                'peers' => 74,
                'sig' => null,
                'days' => 2,
                'json' => json_encode([
                    'version' => 1,
                    'subGameId' => 'reading_stories',
                    'storyTitle' => 'El bosque de las luciérnagas',
                    'totalPages' => 6,
                    'pagesCompleted' => 6,
                    'estimatedWpm' => 65,
                    'wordHelpTotalCount' => 3,
                    'rereadCount' => 1,
                    'accuracyPct' => 84,
                ], JSON_UNESCAPED_UNICODE),
            ],
            [
                'world' => 'math',
                'sub' => 'math_arithmetic',
                'title' => 'Sumas y Restas (Nivel 2)',
                'dur' => 340000,
                'acc' => 82.0,
                'resp' => 5.6,
                'exp' => 80,
                'peers' => 73,
                'sig' => null,
                'days' => 1,
                'json' => json_encode([
                    'version' => 1,
                    'subGameId' => 'math_arithmetic',
                    'totalRounds' => 10,
                    'completedRounds' => 10,
                    'avgResponseSeconds' => 5.6,
                    'carryAccuracyPct' => 75,
                    'noCarryAccuracyPct' => 88,
                    'accuracyPct' => 82,
                ], JSON_UNESCAPED_UNICODE),
            ],
            [
                'world' => 'focus',
                'sub' => 'focus_memory',
                'title' => 'Memoria Cósmica',
                'dur' => 250000,
                'acc' => 86.0,
                'resp' => 3.8,
                'exp' => 76,
                'peers' => 70,
                'sig' => null,
                'days' => 0,
                'json' => json_encode([
                    'version' => 1,
                    'subGameId' => 'focus_memory',
                    'totalPairs' => 8,
                    'pairsFoundCount' => 8,
                    'totalAttempts' => 10,
                    'mismatchCount' => 2,
                    'accuracyPct' => 86,
                ], JSON_UNESCAPED_UNICODE),
            ],
        ];

        foreach ($starters as $item) {
            $stmt->execute([
                ':cid' => $childId,
                ':world' => $item['world'],
                ':sub' => $item['sub'],
                ':title' => $item['title'],
                ':status' => 'completed',
                ':dur' => $item['dur'],
                ':acc' => $item['acc'],
                ':resp' => $item['resp'],
                ':exp' => $item['exp'],
                ':peers' => $item['peers'],
                ':sig' => $item['sig'],
                ':json' => $item['json'],
                ':days' => $item['days'],
            ]);
        }
    }

    public function countTotalSessions(): int
    {
        return (int) ($this->pdo->query('SELECT COUNT(*) FROM telemetry_sessions')->fetchColumn() ?: 0);
    }
}
