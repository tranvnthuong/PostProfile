<?php

/**
 * Created by Reliese Model.
 */

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;

/**
 * Class ContactMessage
 * 
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string|null $subject
 * @property string $message
 * @property Carbon|null $created_at
 * @property string|null $ip_address
 *
 * @package App\Models
 */
class ContactMessage extends Model
{
	protected $table = 'contact_messages';
	public $timestamps = false;

	protected $fillable = [
		'name',
		'email',
		'subject',
		'message',
		'ip_address'
	];
}
