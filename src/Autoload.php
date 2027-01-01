<?php
declare(strict_types=1);

namespace StepMind;

/**
 * Simple PSR-4 style autoloader for the StepMind\ namespace.
 */
spl_autoload_register(static function (string $class): void {
    $prefix = 'StepMind\\';
    if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
        return;
    }

    $relative = substr($class, strlen($prefix));
    $file = __DIR__ . '/' . str_replace('\\', '/', $relative) . '.php';
    if (is_file($file)) {
        require_once $file;
    }
});
