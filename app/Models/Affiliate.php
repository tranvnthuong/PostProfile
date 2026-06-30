<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Affiliate
 * 
 * @property int $id
 * @property bool $is_hidden
 * @property float $manual_weight
 * @property int $render_rate
 * @property string|null $title
 * @property string|null $image
 * @property string $link
 * @property int $redirect_rate
 * @property int $clicks
 * @property int $impressions
 * @property Carbon $created_at
 *
 * @package App\Models
 */
class Affiliate extends Model
{
	protected $table = 'affiliates';
	public $timestamps = false;

	protected $casts = [
		'is_hidden' => 'bool',
		'manual_weight' => 'float',
		'render_rate' => 'int',
		'redirect_rate' => 'int',
		'clicks' => 'int',
		'impressions' => 'int'
	];

	protected $fillable = [
		'is_hidden',
		'manual_weight',
		'render_rate',
		'title',
		'image',
		'link',
		'redirect_rate',
		'clicks',
		'impressions'
	];
}
