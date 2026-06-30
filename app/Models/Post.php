<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Post
 * 
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string|null $seo_title
 * @property string|null $seo_description
 * @property string|null $seo_keywords
 * @property string $content
 * @property int|null $category_id
 * @property string $thumbnail_img
 * @property int $views
 * @property int $likes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property string $visibility
 * @property bool $is_pinned
 * @property string|null $pin_location
 * @property bool $is_affiliate
 * 
 * @property Category|null $category
 * @property Collection|Comment[] $comments
 * @property Collection|PostImage[] $post_images
 * @property PostLike|null $post_like
 * @property Collection|Tag[] $tags
 *
 * @package App\Models
 */
class Post extends Model
{
	const UPDATED_AT = null;
	protected $table = 'posts';

	protected $casts = [
		'category_id' => 'int',
		'views' => 'int',
		'likes' => 'int',
		'is_pinned' => 'bool',
		'is_affiliate' => 'bool',
		'created_at' => 'datetime',
		'updated_at' => 'datetime'
	];

	protected $fillable = [
		'title',
		'slug',
		'seo_title',
		'seo_description',
		'seo_keywords',
		'content',
		'category_id',
		'thumbnail_img',
		'views',
		'likes',
		'visibility',
		'is_pinned',
		'pin_location',
		'is_affiliate'
	];

	public function category()
	{
		return $this->belongsTo(Category::class);
	}

	public function comments()
	{
		return $this->hasMany(Comment::class);
	}

	public function post_images()
	{
		return $this->hasMany(PostImage::class);
	}

	public function post_likes()
	{
		return $this->hasMany(PostLike::class);
	}

	public function scopePublic($query)
	{
		return $query->where('visibility', 'public');
	}

	public function tags()
	{
		return $this->belongsToMany(Tag::class, 'post_tags');
	}
}
