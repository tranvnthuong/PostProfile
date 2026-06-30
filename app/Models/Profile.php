<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Profile
 * 
 * @property int $user_id
 * @property string|null $gender
 * @property Carbon|null $dob
 * @property string|null $bio
 * @property string|null $facebook_link
 * @property string|null $messenger_username
 * @property string|null $instagram_username
 * @property string|null $tiktok_username
 * @property string|null $youtube_link
 * @property string|null $x_username
 * @property string|null $reddit_username
 * @property string|null $github_username
 * @property string $hidden_fields
 * 
 * @property User $user
 *
 * @package App\Models
 */
class Profile extends Model
{
	protected $table = 'profiles';
	protected $primaryKey = 'user_id';
	public $incrementing = false;
	public $timestamps = false;

	protected $casts = [
		'user_id' => 'int',
		'dob' => 'datetime',
		'hidden_fields' => 'array'
	];

	protected $fillable = [
		'gender',
		'dob',
		'bio',
		'facebook_link',
		'messenger_username',
		'instagram_username',
		'tiktok_username',
		'youtube_link',
		'x_username',
		'reddit_username',
		'github_username',
		'hidden_fields'
	];

	public function user()
	{
		return $this->belongsTo(User::class);
	}
}
