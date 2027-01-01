<?php
declare(strict_types=1);

namespace StepMind\Repositories;

use PDO;

/**
 * Repository for verified community reviews.
 */
final class ReviewRepository extends BaseRepository
{
    /**
     * @return array<int, array<string, mixed>>
     */
    public function listPublished(int $limit = 30): array
    {
        $stmt = $this->pdo->prepare(
            'SELECT id, user_id, author_name, author_role, rating, comment, created_at
             FROM reviews
             WHERE is_published = 1
             ORDER BY created_at DESC
             LIMIT :lim'
        );
        $stmt->bindValue(':lim', max(1, min(100, $limit)), PDO::PARAM_INT);
        $stmt->execute();

        return array_map(static fn (array $r): array => [
            'id' => (int) $r['id'],
            'userId' => $r['user_id'] !== null ? (int) $r['user_id'] : null,
            'authorName' => (string) $r['author_name'],
            'authorRole' => (string) $r['author_role'],
            'rating' => (int) $r['rating'],
            'comment' => (string) $r['comment'],
            'createdAt' => (string) $r['created_at'],
        ], $stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    /**
     * @return array<string, mixed>
     */
    public function create(int $userId, string $authorName, string $authorRole, int $rating, string $comment): array
    {
        $safeRating = max(1, min(5, $rating));
        $stmt = $this->pdo->prepare(
            'INSERT INTO reviews (user_id, author_name, author_role, rating, comment, is_published)
             VALUES (:uid, :name, :role, :rating, :comment, 1)'
        );
        $stmt->execute([
            ':uid' => $userId,
            ':name' => $authorName,
            ':role' => $authorRole,
            ':rating' => $safeRating,
            ':comment' => $comment,
        ]);

        return [
            'id' => (int) $this->pdo->lastInsertId(),
            'userId' => $userId,
            'authorName' => $authorName,
            'authorRole' => $authorRole,
            'rating' => $safeRating,
            'comment' => $comment,
            'createdAt' => date('Y-m-d H:i:s'),
        ];
    }

    public function deleteById(int $reviewId): bool
    {
        $stmt = $this->pdo->prepare('DELETE FROM reviews WHERE id = :id');
        return $stmt->execute([':id' => $reviewId]);
    }
}
