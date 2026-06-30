<?php

namespace App\Support;

class MediaUrl
{
    public static function make(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        return '/uploads/'.ltrim($path, '/');
    }
}
