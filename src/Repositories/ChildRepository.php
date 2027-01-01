<?php
declare(strict_types=1);

namespace StepMind\Repositories;

use PDO;
use StepMind\Models\ChildProfile;

/**
 * Repository for child player profiles.
 */
final class ChildRepository extends BaseRepository
{
    /**
     * @return ChildProfile[]
     */
    public function findByParentId(int $parentUserId): array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM children WHERE parent_user_id = :pid ORDER BY id ASC');
        $stmt->execute([':pid' => $parentUserId]);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        return array_map(static fn (array $r): ChildProfile => ChildProfile::fromRow($r), $rows);
    }

    /**
     * @return ChildProfile[]
     */
    public function findAll(): array
    {
        $rows = $this->pdo->query('SELECT * FROM children ORDER BY id ASC')->fetchAll(PDO::FETCH_ASSOC);
        return array_map(static fn (array $r): ChildProfile => ChildProfile::fromRow($r), $rows);
    }

    public function findById(int $childId): ?ChildProfile
    {
        $stmt = $this->pdo->prepare('SELECT * FROM children WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $childId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row !== false ? ChildProfile::fromRow($row) : null;
    }

    public function countByParentId(int $parentUserId): int
    {
        $stmt = $this->pdo->prepare('SELECT COUNT(*) FROM children WHERE parent_user_id = :pid');
        $stmt->execute([':pid' => $parentUserId]);
        return (int) ($stmt->fetchColumn() ?: 0);
    }

    public function create(
        int $parentUserId,
        string $name,
        int $age,
        string $avatarEmoji = '🦊',
        int $dailyLimitMin = 30,
        int $difficultyLevel = 2,
        bool $dyslexiaSupport = false
    ): ChildProfile {
        $stmt = $this->pdo->prepare(
            'INSERT INTO children (parent_user_id, name, age, avatar_emoji, daily_limit_min, difficulty_level, dyslexia_support)
             VALUES (:pid, :name, :age, :emoji, :limit_min, :diff, :dyslexia)'
        );
        $stmt->execute([
            ':pid' => $parentUserId,
            ':name' => $name,
            ':age' => max(4, min(12, $age)),
            ':emoji' => $avatarEmoji,
            ':limit_min' => max(10, min(120, $dailyLimitMin)),
            ':diff' => max(1, min(5, $difficultyLevel)),
            ':dyslexia' => $dyslexiaSupport ? 1 : 0,
        ]);

        $id = (int) $this->pdo->lastInsertId();
        $child = $this->findById($id);
        if ($child === null) {
            throw new \RuntimeException('No se pudo cargar el perfil infantil recién creado.');
        }
        return $child;
    }

    public function updateSettings(
        int $childId,
        int $dailyLimitMin,
        int $difficultyLevel,
        bool $dyslexiaSupport
    ): bool {
        $stmt = $this->pdo->prepare(
            'UPDATE children
             SET daily_limit_min = :limit_min,
                 difficulty_level = :diff,
                 dyslexia_support = :dyslexia
             WHERE id = :id'
        );
        return $stmt->execute([
            ':limit_min' => max(10, min(120, $dailyLimitMin)),
            ':diff' => max(1, min(5, $difficultyLevel)),
            ':dyslexia' => $dyslexiaSupport ? 1 : 0,
            ':id' => $childId,
        ]);
    }
}
