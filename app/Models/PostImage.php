<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Class PostImage
 * 
 * @property int $id
 * @property int|null $post_id
 * @property string $image
 * @property string|null $caption
 * @property string $type
 * @property int $image_order
 * 
 * @property Post|null $post
 *
 * @package App\Models
 */
class PostImage extends Model
{
	protected $table = 'post_images';
	public $timestamps = false;

	protected $casts = [
		'post_id' => 'int',
		'image_order' => 'int'
	];

	protected $fillable = [
		'post_id',
		'image',
		'caption',
		'type',
		'image_order'
	];

	public function post()
	{
		return $this->belongsTo(Post::class);
	}
}
