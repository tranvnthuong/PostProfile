<?php

namespace App\Http\Controllers;

use App\Http\Resources\PostSummaryResource;
use App\Models\Post;
use App\Services\SettingService;
use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(Request $request, SettingService $settings): Response
    {
        $siteSettings = $settings->all();

        $pinnedPosts = Post::query()
            ->with(['category', 'tags'])
            ->where('visibility', 'public')
            ->where('is_pinned', true)
            ->where('pin_location', 'home')
            ->orderByDesc('created_at')
            ->limit(6)
            ->get();

        if ($request->user()) {
            $likedIds = $request->user()->post_likes()->pluck('post_id');
            $pinnedPosts->each(fn ($post) => $post->setAttribute('user_liked', $likedIds->contains($post->id)));
        }

        return Inertia::render('home', [
            'settings' => $this->formatSettings($siteSettings),
            'pinnedPosts' => $pinnedPosts->map(fn ($post) => (new PostSummaryResource($post))->resolve())->values(),
        ]);
    }

    private function formatSettings(array $settings): array
    {
        return [
            'site_name' => $settings['site_name'] ?? config('app.name'),
            'logo_text' => $settings['logo_text'] ?? 'PostProfile',
            'profile_name' => $settings['profile_name'] ?? '',
            'profile_title' => $settings['profile_title'] ?? '',
            'profile_bio' => $settings['profile_bio'] ?? '',
            'profile_avatar_url' => MediaUrl::make($settings['profile_avatar'] ?? null),
            'cover_image_url' => MediaUrl::make($settings['cover_image'] ?? null),
            'profile_skills' => $settings['profile_skills'] ?? [],
            'show_skill_mode' => $settings['show_skill_mode'] ?? 'progress',
            'show_skill_percent' => (bool) ($settings['show_skill_percent'] ?? true),
            'skills_section_text' => $settings['skills_section_text'] ?? 'Kỹ năng',
            'posts_section_text' => $settings['posts_section_text'] ?? 'Bài viết',
            'contact_section_text' => $settings['contact_section_text'] ?? 'Liên hệ',
            'contact_email' => $settings['contact_email'] ?? null,
            'contact_facebook' => $settings['contact_facebook'] ?? null,
            'contact_messenger' => $settings['contact_messenger'] ?? null,
            'contact_zalo' => $settings['contact_zalo'] ?? null,
            'unique_visitors' => (int) ($settings['unique_visitors'] ?? 0),
        ];
    }
}
