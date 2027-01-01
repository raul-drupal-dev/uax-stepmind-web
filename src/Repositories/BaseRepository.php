<?php
declare(strict_types=1);

namespace StepMind\Repositories;

use PDO;

/**
 * Abstract base repository providing shared PDO access (OOP inheritance — UD 5).
 */
abstract class BaseRepository
{
    protected PDO $pdo;

    public function __construct(PDO $pdo)
    {
        $this->pdo = $pdo;
    }
}
