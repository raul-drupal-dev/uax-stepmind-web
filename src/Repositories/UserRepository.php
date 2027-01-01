<?php
declare(strict_types=1);

namespace StepMind\Repositories;

use PDO;
use StepMind\Models\User;

/**
 * Repository for user authentication, profile updates, plans and admin user management.
 */
final class UserRepository extends BaseRepository
{
    /**
     * @return array<string, mixed>|null
     */
    public function findRawByEmail(string $email): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM users WHERE email = :email LIMIT 1');
        $stmt->execute([':email' => mb_strtolower($email, 'UTF-8')]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row !== false ? $row : null;
    }

    public function findById(int $id): ?User
    {
        $stmt = $this->pdo->prepare('SELECT * FROM users WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row !== false ? User::fromRow($row) : null;
    }

    public function create(string $name, string $email, string $passwordHash, string $role = 'padre'): User
    {
        $normalizedRole = in_array($role, ['padre', 'docente'], true) ? $role : 'padre';
        $stmt = $this->pdo->prepare(
            'INSERT INTO users (name, email, password_hash, role, plan, parent_pin)
             VALUES (:name, :email, :password_hash, :role, :plan, :pin)'
        );
        $stmt->execute([
            ':name' => $name,
            ':email' => mb_strtolower($email, 'UTF-8'),
            ':password_hash' => $passwordHash,
            ':role' => $normalizedRole,
            ':plan' => 'free',
            ':pin' => '1234',
        ]);

        $id = (int) $this->pdo->lastInsertId();
        $user = $this->findById($id);
        if ($user === null) {
            throw new \RuntimeException('Error recuperando el usuario recién creado.');
        }
        return $user;
    }

    public function updatePlan(int $userId, string $plan, ?string $billing = null): bool
    {
        $safePlan = $plan === 'pro' ? 'pro' : 'free';
        $safeBilling = $safePlan === 'pro'
            ? ($billing === 'annual' ? 'annual' : 'monthly')
            : null;

        $stmt = $this->pdo->prepare(
            'UPDATE users SET plan = :plan, plan_billing = :billing WHERE id = :id'
        );
        return $stmt->execute([
            ':plan' => $safePlan,
            ':billing' => $safeBilling,
            ':id' => $userId,
        ]);
    }

    public function updateRole(int $userId, string $role): bool
    {
        if (!in_array($role, ['admin', 'padre', 'docente'], true)) {
            return false;
        }
        $stmt = $this->pdo->prepare('UPDATE users SET role = :role WHERE id = :id');
        return $stmt->execute([
            ':role' => $role,
            ':id' => $userId,
        ]);
    }

    public function updateParentPin(int $userId, string $pin): bool
    {
        $stmt = $this->pdo->prepare('UPDATE users SET parent_pin = :pin WHERE id = :id');
        return $stmt->execute([
            ':pin' => $pin,
            ':id' => $userId,
        ]);
    }

    /**
     * Admin list of all users with child counts.
     *
     * @return array<int, array<string, mixed>>
     */
    public function listAllForAdmin(): array
    {
        $sql = 'SELECT u.id, u.name, u.email, u.role, u.plan, u.plan_billing, u.created_at,
                       COUNT(c.id) AS children_count
                FROM users u
                LEFT JOIN children c ON c.parent_user_id = u.id
                GROUP BY u.id
                ORDER BY u.id ASC';
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        return array_map(static fn (array $r): array => [
            'id' => (int) $r['id'],
            'name' => (string) $r['name'],
            'email' => (string) $r['email'],
            'role' => (string) $r['role'],
            'plan' => (string) $r['plan'],
            'planBilling' => $r['plan_billing'] !== null ? (string) $r['plan_billing'] : null,
            'childrenCount' => (int) $r['children_count'],
            'createdAt' => (string) $r['created_at'],
        ], $rows);
    }
}
