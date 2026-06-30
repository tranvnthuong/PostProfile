<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Class CommentVote
 * 
 * @property int $id
 * @property int $user_id
 * @property int $comment_id
 * @property string $type
 * 
 * @property User $user
 * @property Comment $comment
 *
 * @package App\Models
 */
class CommentVote extends Model
{
	protected $table = 'comment_votes';
	public $timestamps = false;

	protected $casts = [
		'user_id' => 'int',
		'comment_id' => 'int'
	];

	protected $fillable = [
		'user_id',
		'comment_id',
		'type'
	];

	public function user()
	{
		return $this->belongsTo(User::class);
	}

	public function comment()
	{
		return $this->belongsTo(Comment::class);
	}
}
