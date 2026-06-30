<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;

/**
 * Class UserProfile
 * 
 * @property int $user_id
 * @property string $full_name
 * @property string|null $gender
 * @property Carbon|null $dob
 * @property string|null $avatar
 * @property int $point
 * @property string|null $bio
 * @property string|null $facebook_link
 * @property string|null $messenger_username
 * @property string|null $instagram_username
 * @property string|null $tiktok_username
 * @property string|null $youtube_link
 * @property string|null $x_username
 * @property string|null $reddit_username
 * @property string|null $github_username
 * 
 * @property User $user
 *
 * @package App\Models
 */
class UserProfile extends Model
{
	protected $table = 'user_profile';
	protected $primaryKey = 'user_id';
	public $incrementing = false;
	public $timestamps = false;

	protected $casts = [
		'user_id' => 'int',
		'dob' => 'datetime',
		'point' => 'int'
	];

	protected $fillable = [
		'full_name',
		'gender',
		'dob',
		'avatar',
		'point',
		'bio',
		'facebook_link',
		'messenger_username',
		'instagram_username',
		'tiktok_username',
		'youtube_link',
		'x_username',
		'reddit_username',
		'github_username'
	];

	public function user()
	{
		return $this->belongsTo(User::class);
	}
}
