<?php
declare(strict_types=1);

namespace StepMind\Core;

/**
 * Server-side input validation (never trust client-side JS alone).
 */
final class Validator
{
    public static function cleanString(mixed $value, int $maxLength = 255): string
    {
        if (!is_string($value)) {
            return '';
        }
        $trimmed = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '');
        if (mb_strlen($trimmed, 'UTF-8') > $maxLength) {
            return mb_substr($trimmed, 0, $maxLength, 'UTF-8');
        }
        return $trimmed;
    }

    public static function isValidEmail(string $email): bool
    {
        return $email !== '' && mb_strlen($email, 'UTF-8') <= 190 && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
    }

    public static function isStrongPassword(string $password): bool
    {
        if (strlen($password) < 8 || strlen($password) > 128) {
            return false;
        }
        $hasLower = preg_match('/[a-z]/', $password) === 1;
        $hasUpper = preg_match('/[A-Z]/', $password) === 1;
        $hasDigit = preg_match('/\d/', $password) === 1;
        $hasSymbol = preg_match('/[^A-Za-z0-9]/', $password) === 1;

        return $hasLower && $hasUpper && $hasDigit && $hasSymbol;
    }

    public static function isValidPin(string $pin): bool
    {
        return preg_match('/^\d{4}$/', $pin) === 1;
    }
}
