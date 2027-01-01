<?php
declare(strict_types=1);

namespace StepMind\Repositories;

use PDO;

/**
 * Repository for contact and institutional demo requests.
 */
final class ContactRepository extends BaseRepository
{
    public function create(
        string $name,
        string $email,
        string $subject,
        string $message,
        string $roleType = 'familia',
        string $sourcePage = 'contacto'
    ): int {
        $stmt = $this->pdo->prepare(
            'INSERT INTO contacts (name, email, subject, role_type, message, source_page, status)
             VALUES (:name, :email, :subject, :role_type, :message, :source_page, :status)'
        );
        $stmt->execute([
            ':name' => $name,
            ':email' => mb_strtolower($email, 'UTF-8'),
            ':subject' => $subject,
            ':role_type' => $roleType,
            ':message' => $message,
            ':source_page' => $sourcePage,
            ':status' => 'nuevo',
        ]);

        return (int) $this->pdo->lastInsertId();
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public function listAll(int $limit = 50): array
    {
        $stmt = $this->pdo->prepare(
            'SELECT id, name, email, subject, role_type, message, source_page, status, created_at
             FROM contacts
             ORDER BY created_at DESC
             LIMIT :lim'
        );
        $stmt->bindValue(':lim', max(1, min(100, $limit)), PDO::PARAM_INT);
        $stmt->execute();

        return array_map(static fn (array $r): array => [
            'id' => (int) $r['id'],
            'name' => (string) $r['name'],
            'email' => (string) $r['email'],
            'subject' => (string) $r['subject'],
            'roleType' => (string) $r['role_type'],
            'message' => (string) $r['message'],
            'sourcePage' => (string) $r['source_page'],
            'status' => (string) $r['status'],
            'createdAt' => (string) $r['created_at'],
        ], $stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    public function updateStatus(int $contactId, string $status): bool
    {
        if (!in_array($status, ['nuevo', 'revisado', 'respondido'], true)) {
            return false;
        }
        $stmt = $this->pdo->prepare('UPDATE contacts SET status = :status WHERE id = :id');
        return $stmt->execute([
            ':status' => $status,
            ':id' => $contactId,
        ]);
    }
}
