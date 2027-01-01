<?php
declare(strict_types=1);

namespace StepMind\Core;

/**
 * Standard JSON response helper with proper HTTP status codes and no-cache headers.
 */
final class Response
{
    /**
     * @param array<string, mixed> $payload
     */
    public static function json(array $payload, int $status = 200): never
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        header('X-Content-Type-Options: nosniff');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    /**
     * @param array<string, string> $fieldErrors
     */
    public static function error(string $message, int $status = 400, array $fieldErrors = []): never
    {
        $body = [
            'ok' => false,
            'error' => $message,
        ];
        if ($fieldErrors !== []) {
            $body['errors'] = $fieldErrors;
        }
        self::json($body, $status);
    }

    /**
     * @return array<string, mixed>
     */
    public static function readJsonBody(): array
    {
        $raw = file_get_contents('php://input');
        if ($raw === false || trim($raw) === '') {
            return [];
        }
        $decoded = json_decode($raw, true);
        if (!is_array($decoded)) {
            self::error('Cuerpo JSON inválido.', 400);
        }
        return $decoded;
    }

    public static function requireMethod(string $method): void
    {
        $current = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
        if ($current !== strtoupper($method)) {
            self::error('Método HTTP no permitido.', 405);
        }
    }
}
