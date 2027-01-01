<?php
declare(strict_types=1);

namespace StepMind\Config;

/**
 * Centralized environment configuration reader.
 */
final class Env
{
    public static function get(string $key, string $default = ''): string
    {
        $val = getenv($key);
        if ($val === false || $val === '') {
            return $default;
        }
        return (string) $val;
    }

    public static function isHttps(): bool
    {
        if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
            return true;
        }
        if (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') {
            return true;
        }
        return false;
    }
}
