<?php
declare(strict_types=1);

namespace StepMind\Core;

use StepMind\Config\Env;

/**
 * Security utilities: hardened sessions, CSRF tokens, Argon2id hashing, RBAC, XSS escaping.
 */
final class Security
{
    private const SESSION_TIMEOUT_SECONDS = 1800; // 30 min inactivity expiration

    public static function startSecureSession(): void
    {
        if (session_status() === PHP_SESSION_ACTIVE) {
            return;
        }

        $isHttps = Env::isHttps();

        session_name('STEPMIND_SESSID');
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'domain' => '',
            'secure' => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);

        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        ini_set('session.cookie_httponly', '1');

        session_start();

        // Enforce inactivity timeout
        $now = time();
        if (isset($_SESSION['last_activity']) && ($now - (int) $_SESSION['last_activity']) > self::SESSION_TIMEOUT_SECONDS) {
            self::destroySession();
            session_start();
        }
        $_SESSION['last_activity'] = $now;
    }

    public static function regenerateSession(): void
    {
        if (session_status() === PHP_SESSION_ACTIVE) {
            session_regenerate_id(true);
            $_SESSION['last_activity'] = time();
        }
    }

    public static function destroySession(): void
    {
        if (session_status() !== PHP_SESSION_ACTIVE) {
            return;
        }
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params['path'],
                $params['domain'],
                (bool) $params['secure'],
                (bool) $params['httponly']
            );
        }
        session_destroy();
    }

    public static function getCsrfToken(): string
    {
        self::startSecureSession();
        if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }

    public static function verifyCsrfToken(?string $token = null): bool
    {
        self::startSecureSession();
        $sessionToken = $_SESSION['csrf_token'] ?? '';
        if (!is_string($sessionToken) || $sessionToken === '') {
            return false;
        }

        $provided = $token ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
        if (!is_string($provided) || $provided === '') {
            return false;
        }

        return hash_equals($sessionToken, $provided);
    }

    public static function requireCsrf(): void
    {
        if (!self::verifyCsrfToken()) {
            Response::error('Token CSRF inválido o caducado. Recarga la página e inténtalo de nuevo.', 403);
        }
    }

    public static function hashPassword(string $plain): string
    {
        if (defined('PASSWORD_ARGON2ID')) {
            return password_hash($plain, PASSWORD_ARGON2ID, [
                'memory_cost' => 65536,
                'time_cost' => 3,
                'threads' => 1,
            ]);
        }
        return password_hash($plain, PASSWORD_DEFAULT);
    }

    public static function verifyPassword(string $plain, string $hash): bool
    {
        return password_verify($plain, $hash);
    }

    public static function getClientIp(): string
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
        return substr((string) $ip, 0, 45);
    }

    public static function sanitizeOutput(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    public static function getCurrentUserId(): ?int
    {
        self::startSecureSession();
        $id = $_SESSION['user_id'] ?? null;
        return is_int($id) ? $id : (is_numeric($id) ? (int) $id : null);
    }

    public static function getCurrentUserRole(): ?string
    {
        self::startSecureSession();
        $role = $_SESSION['user_role'] ?? null;
        return is_string($role) ? $role : null;
    }

    public static function requireAuth(): int
    {
        $userId = self::getCurrentUserId();
        if ($userId === null) {
            Response::error('Debes iniciar sesión para acceder a este recurso.', 401);
        }
        return $userId;
    }

    /**
     * @param string[] $allowedRoles
     */
    public static function requireRole(array $allowedRoles): int
    {
        $userId = self::requireAuth();
        $role = self::getCurrentUserRole();
        if ($role === null || !in_array($role, $allowedRoles, true)) {
            Response::error('No tienes permisos suficientes para esta acción.', 403);
        }
        return $userId;
    }
}
