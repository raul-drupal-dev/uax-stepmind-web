<?php
declare(strict_types=1);

namespace StepMind\Models;

/**
 * Domain model representing a child player profile.
 */
final class ChildProfile
{
    public function __construct(
        public readonly int $id,
        public readonly int $parentUserId,
        public readonly string $name,
        public readonly int $age,
        public readonly string $avatarEmoji,
        public readonly int $dailyLimitMin,
        public readonly int $difficultyLevel,
        public readonly bool $dyslexiaSupport,
        public readonly string $createdAt
    ) {
    }

    /**
     * @param array<string, mixed> $row
     */
    public static function fromRow(array $row): self
    {
        return new self(
            (int) $row['id'],
            (int) $row['parent_user_id'],
            (string) $row['name'],
            (int) $row['age'],
            (string) ($row['avatar_emoji'] ?? '🦊'),
            (int) ($row['daily_limit_min'] ?? 30),
            (int) ($row['difficulty_level'] ?? 2),
            (bool) ($row['dyslexia_support'] ?? false),
            (string) ($row['created_at'] ?? '')
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'parentUserId' => $this->parentUserId,
            'name' => $this->name,
            'age' => $this->age,
            'avatarEmoji' => $this->avatarEmoji,
            'dailyLimitMin' => $this->dailyLimitMin,
            'difficultyLevel' => $this->difficultyLevel,
            'dyslexiaSupport' => $this->dyslexiaSupport,
            'createdAt' => $this->createdAt,
        ];
    }
}
