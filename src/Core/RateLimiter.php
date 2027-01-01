<?php
declare(strict_types=1);

namespace StepMind\Core;

use PDO;

/**
 * MySQL-backed brute-force & spam rate limiter per IP + action key.
 */
final class RateLimiter
{
    private PDO $pdo;

    public function __construct(PDO $pdo)
    {
        $this->pdo = $pdo;
    }

    public function checkOrFail(string $actionKey, int $maxAttempts = 8, int $windowMinutes = 15): void
    {
        $ip = Security::getClientIp();
        $stmt = $this->pdo->prepare(
            'SELECT COUNT(*) AS cnt FROM login_attempts
             WHERE ip_address = :ip AND action_key = :action_key
               AND attempted_at >= (NOW() - INTERVAL :win MINUTE)'
        );
        $stmt->bindValue(':ip', $ip, PDO::PARAM_STR);
        $stmt->bindValue(':action_key', $actionKey, PDO::PARAM_STR);
        $stmt->bindValue(':win', $windowMinutes, PDO::PARAM_INT);
        $stmt->execute();

        $count = (int) ($stmt->fetchColumn() ?: 0);
        if ($count >= $maxAttempts) {
            Response::error(
                'Demasiados intentos en poco tiempo. Espera unos minutos antes de volver a intentarlo.',
                429
            );
        }
    }

    public function recordAttempt(string $actionKey): void
    {
        $ip = Security::getClientIp();
        $stmt = $this->pdo->prepare(
            'INSERT INTO login_attempts (ip_address, action_key, attempted_at) VALUES (:ip, :action_key, NOW())'
        );
        $stmt->execute([
            ':ip' => $ip,
            ':action_key' => $actionKey,
        ]);
    }

    public function clearAttempts(string $actionKey): void
    {
        $ip = Security::getClientIp();
        $stmt = $this->pdo->prepare(
            'DELETE FROM login_attempts WHERE ip_address = :ip AND action_key = :action_key'
        );
        $stmt->execute([
            ':ip' => $ip,
            ':action_key' => $actionKey,
        ]);
    }
}
