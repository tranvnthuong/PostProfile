<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Post;
use App\Services\SettingService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request, SettingService $settings): Response
    {
        $user = $request->user();
        $siteSettings = $settings->all();

        $stats = [
            'points' => $user->point,
            'comments_count' => $user->comments()->count(),
            'likes_given' => $user->post_likes()->count(),
            'total_posts' => Post::where('visibility', 'public')->count(),
            'total_comments' => Comment::where('is_hidden', false)->count(),
        ];

        $recentComments = $user->comments()
            ->with('post:id,title,slug')
            ->orderByDesc('created_at')
            ->limit(5)
            ->get()
            ->map(fn ($comment) => [
                'id' => $comment->id,
                'content' => str($comment->content)->limit(80)->toString(),
                'created_at' => $comment->created_at?->toIso8601String(),
                'post' => $comment->post ? [
                    'title' => $comment->post->title,
                    'slug' => $comment->post->slug,
                ] : null,
            ]);

        return Inertia::render('dashboard', [
            'siteName' => $siteSettings['site_name'] ?? config('app.name'),
            'stats' => $stats,
            'recentComments' => $recentComments,
        ]);
    }
}
