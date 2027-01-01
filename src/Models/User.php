<?php
declare(strict_types=1);

namespace StepMind\Models;

/**
 * Domain model representing a StepMind Web user (admin, padre, docente).
 */
final class User
{
    public function __construct(
        public readonly int $id,
        public readonly string $name,
        public readonly string $email,
        public readonly string $role,
        public readonly string $plan,
        public readonly ?string $planBilling,
        public readonly string $parentPin,
        public readonly bool $dyslexiaMode,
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
            (string) $row['name'],
            (string) $row['email'],
            (string) $row['role'],
            (string) ($row['plan'] ?? 'free'),
            isset($row['plan_billing']) ? (string) $row['plan_billing'] : null,
            (string) ($row['parent_pin'] ?? '1234'),
            (bool) ($row['dyslexia_mode'] ?? false),
            (string) ($row['created_at'] ?? '')
        );
    }

    public function getRoleLabel(): string
    {
        return match ($this->role) {
            'admin' => 'Administrador',
            'docente' => 'Docente / Profesional',
            default => 'Familia (Padre/Madre)',
        };
    }

    public function getMaxChildrenAllowed(): int
    {
        if ($this->role === 'admin') {
            return 50;
        }
        if ($this->role === 'docente') {
            return 30;
        }
        return $this->plan === 'pro' ? 5 : 2;
    }

    /**
     * Safe public serialization (never exposes password_hash).
     *
     * @return array<string, mixed>
     */
    public function toPublicArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'role' => $this->role,
            'roleLabel' => $this->getRoleLabel(),
            'plan' => $this->plan,
            'planBilling' => $this->planBilling,
            'maxChildren' => $this->getMaxChildrenAllowed(),
            'parentPin' => $this->parentPin,
            'dyslexiaMode' => $this->dyslexiaMode,
            'createdAt' => $this->createdAt,
        ];
    }
}
