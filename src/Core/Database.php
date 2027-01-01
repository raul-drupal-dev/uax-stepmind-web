<?php
declare(strict_types=1);

namespace StepMind\Core;

use PDO;
use PDOException;
use RuntimeException;
use StepMind\Config\Env;

/**
 * Singleton PDO wrapper with strict SQLi protection (native prepared statements).
 */
final class Database
{
    private static ?PDO $connection = null;

    private function __construct()
    {
    }

    public static function getConnection(): PDO
    {
        if (self::$connection instanceof PDO) {
            return self::$connection;
        }

        $host = Env::get('DB_HOST', 'db');
        $port = Env::get('DB_PORT', '3306');
        $name = Env::get('DB_NAME', 'stepmind_web');
        $user = Env::get('DB_USER', 'stepmind_app');
        $pass = Env::get('DB_PASS', '');

        $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $host, $port, $name);

        try {
            self::$connection = new PDO($dsn, $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci",
            ]);
        } catch (PDOException $e) {
            error_log('[StepMind DB Error] ' . $e->getMessage());
            throw new RuntimeException('No se pudo conectar con la base de datos.');
        }

        return self::$connection;
    }
}
