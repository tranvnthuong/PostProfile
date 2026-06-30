<?php

namespace App\Http\Requests\Settings;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'full_name' => ['nullable', 'string', 'max:50'],
            'email' => [
                'nullable',
                'string',
                'lowercase',
                'email',
                'max:100',
                Rule::unique(User::class)->ignore($this->user()->id),
            ],
            'bio' => ['nullable', 'string', 'max:280'],
            'gender' => ['nullable', 'in:female,male'],
            'dob' => ['nullable', 'date'],
            'facebook_link' => ['nullable', 'string', 'max:255'],
            'messenger_username' => ['nullable', 'string', 'max:255'],
            'instagram_username' => ['nullable', 'string', 'max:255'],
            'tiktok_username' => ['nullable', 'string', 'max:255'],
            'youtube_link' => ['nullable', 'string', 'max:255'],
            'x_username' => ['nullable', 'string', 'max:255'],
            'reddit_username' => ['nullable', 'string', 'max:255'],
            'github_username' => ['nullable', 'string', 'max:255'],
        ];
    }
}
