<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Comment
 * 
 * @property int $id
 * @property int $post_id
 * @property int $user_id
 * @property int|null $parent_comment_id
 * @property bool $is_global_pinned
 * @property bool $is_pinned
 * @property string $content
 * @property bool $is_edited
 * @property bool $is_reported
 * @property bool $is_hidden
 * @property string|null $hide_reason
 * @property Carbon|null $created_at
 * 
 * @property Post $post
 * @property User $user
 * @property Collection|CommentVote[] $comment_votes
 *
 * @package App\Models
 */
class Comment extends Model
{
	protected $table = 'comments';
	public $timestamps = false;

	protected $casts = [
		'post_id' => 'int',
		'user_id' => 'int',
		'parent_comment_id' => 'int',
		'is_global_pinned' => 'bool',
		'is_pinned' => 'bool',
		'is_edited' => 'bool',
		'is_reported' => 'bool',
		'is_hidden' => 'bool'
	];

	protected $fillable = [
		'post_id',
		'user_id',
		'parent_comment_id',
		'is_global_pinned',
		'is_pinned',
		'content',
		'is_edited',
		'is_reported',
		'is_hidden',
		'hide_reason'
	];

	public function post()
	{
		return $this->belongsTo(Post::class);
	}

	public function user()
	{
		return $this->belongsTo(User::class);
	}

	public function comment_votes()
	{
		return $this->hasMany(CommentVote::class);
	}

	// --- custom relationships ---
	public function parent()
	{
		return $this->belongsTo(Comment::class, 'parent_comment_id');
	}

	public function replies()
	{
		return $this->hasMany(Comment::class, 'parent_comment_id');
	}

	// Đếm like/dislike nhanh
	public function getVotesUpCountAttribute(): int
	{
		return $this->comment_votes->where('type', 'vote_up')->count();
	}

	public function getVotesDownCountAttribute(): int
	{
		return $this->comment_votes->where('type', 'vote_down')->count();
	}

	public function userVote(?int $userId): ?string
	{
		if (!$userId) return null;
		return $this->comment_votes->where('user_id', $userId)->first()?->type;
	}
}
