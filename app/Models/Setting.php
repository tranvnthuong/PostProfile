<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Class Setting
 * 
 * @property string $key
 * @property string $value
 *
 * @package App\Models
 */
class Setting extends Model
{
	protected $table = 'settings';
	protected $primaryKey = 'key';
	public $incrementing = false;
	public $timestamps = false;

	protected $fillable = [
		'value'
	];
}
