<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Cache;

class SettingService
{
    public function all(): array
    {
        return Cache::remember('site_settings', 3600, function () {
            $settings = [];

            foreach (Setting::all() as $setting) {
                $settings[$setting->key] = json_decode($setting->value, true);
            }

            return $settings;
        });
    }

    public function get(string $key, mixed $default = null): mixed
    {
        return $this->all()[$key] ?? $default;
    }

    public function forget(): void
    {
        Cache::forget('site_settings');
    }
}
