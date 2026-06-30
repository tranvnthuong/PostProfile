<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

/**
 * Class User
 * 
 * @property int $id
 * @property string $username
 * @property string|null $email
 * @property string $password
 * @property string $role
 * @property string|null $full_name
 * @property string|null $avatar
 * @property int $point
 * @property Carbon|null $last_time_update_name
 * @property bool $email_verified
 * @property int $wrong_pw_count
 * @property bool $is_ban
 * @property string|null $ban_reason
 * @property string|null $remember_token
 * @property Carbon $created_at
 * 
 * @property Collection|CommentVote[] $comment_votes
 * @property Collection|Comment[] $comments
 * @property PostLike|null $post_like
 * @property Profile|null $profile
 *
 * @package App\Models
 */
class User extends Authenticatable
{
	use Notifiable;
	protected $table = 'users';
	public $timestamps = false;

	protected $casts = [
		'point' => 'int',
		'last_time_update_name' => 'datetime',
		'email_verified' => 'bool',
		'wrong_pw_count' => 'int',
		'is_ban' => 'bool',
		'created_at' => 'datetime'
	];

	protected $hidden = [
		'password',
		'remember_token',
		'wrong_pw_count',
	];

	protected $appends = [
		'display_name',
	];

	protected $fillable = [
		'username',
		'email',
		'password',
		'role',
		'full_name',
		'avatar',
		'point',
		'last_time_update_name',
		'email_verified',
		'wrong_pw_count',
		'is_ban',
		'ban_reason',
		'remember_token'
	];

	public function comment_votes()
	{
		return $this->hasMany(CommentVote::class);
	}

	public function comments()
	{
		return $this->hasMany(Comment::class);
	}

	public function post_likes()
	{
		return $this->hasMany(PostLike::class);
	}

	public function profile()
	{
		return $this->hasOne(Profile::class);
	}

	// ────────────────────────────────────────────────────────────
	// Custom Methods
	// ────────────────────────────────────────────────────────────
	public function getDisplayNameAttribute(): string
	{
		return $this->full_name ?: $this->username;
	}
	
	public function getUnreadNotificationsCountAttribute(): int
	{
		return $this->unreadNotifications()->count();
	}
}
