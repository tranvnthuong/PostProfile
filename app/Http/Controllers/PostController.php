<?php

namespace App\Http\Controllers;

use App\Http\Resources\CommentResource;
use App\Http\Resources\PostSummaryResource;
use App\Models\Category;
use App\Models\Post;
use App\Models\Tag;
use App\Services\SettingService;
use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(Request $request, SettingService $settings): Response
    {
        $query = Post::query()
            ->with(['category', 'tags'])
            ->where('visibility', 'public');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            });
        }

        if ($categoryId = $request->integer('category')) {
            $query->where('category_id', $categoryId);
        }

        if ($tagId = $request->integer('tag')) {
            $query->whereHas('tags', fn ($q) => $q->where('tags.id', $tagId));
        }

        $posts = $query->orderByDesc('is_pinned')
            ->orderByDesc('created_at')
            ->paginate(9)
            ->withQueryString();

        if ($request->user()) {
            $likedIds = $request->user()->post_likes()->pluck('post_id');
            $posts->getCollection()->each(
                fn ($post) => $post->setAttribute('user_liked', $likedIds->contains($post->id))
            );
        }

        $siteSettings = $settings->all();

        return Inertia::render('posts/index', [
            'settings' => [
                'site_name' => $siteSettings['site_name'] ?? config('app.name'),
                'logo_text' => $siteSettings['logo_text'] ?? 'PostProfile',
            ],
            'posts' => $posts->through(fn ($post) => (new PostSummaryResource($post))->resolve()),
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->integer('category') ?: null,
                'tag' => $request->integer('tag') ?: null,
            ],
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'tags' => Tag::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function show(Request $request, string $slug, SettingService $settings): Response
    {
        $post = Post::query()
            ->with(['category', 'tags', 'post_images'])
            ->where('slug', $slug)
            ->where('visibility', 'public')
            ->firstOrFail();

        $post->increment('views');

        $comments = $post->comments()
            ->with([
                'user',
                'comment_votes',
                'replies' => fn ($q) => $q->where('is_hidden', false)
                    ->with(['user', 'comment_votes'])
                    ->orderByDesc('is_pinned')
                    ->orderBy('created_at'),
            ])
            ->whereNull('parent_comment_id')
            ->where('is_hidden', false)
            ->orderByDesc('is_global_pinned')
            ->orderByDesc('is_pinned')
            ->orderBy('created_at')
            ->get();

        $userId = $request->user()?->id;
        $comments->each(function ($comment) use ($userId) {
            $comment->setAttribute('votes_up_count', $comment->comment_votes->where('type', 'vote_up')->count());
            $comment->setAttribute('votes_down_count', $comment->comment_votes->where('type', 'vote_down')->count());
            $comment->setAttribute('user_vote', $comment->userVote($userId));

            $comment->replies->each(function ($reply) use ($userId) {
                $reply->setAttribute('votes_up_count', $reply->comment_votes->where('type', 'vote_up')->count());
                $reply->setAttribute('votes_down_count', $reply->comment_votes->where('type', 'vote_down')->count());
                $reply->setAttribute('user_vote', $reply->userVote($userId));
            });
        });

        $userLiked = false;
        if ($request->user()) {
            $userLiked = $request->user()->post_likes()->where('post_id', $post->id)->exists();
        }

        return Inertia::render('posts/show', [
            'settings' => [
                'site_name' => $settings->get('site_name', config('app.name')),
                'logo_text' => $settings->get('logo_text', 'PostProfile'),
            ],
            'post' => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'content' => $post->content,
                'thumbnail_url' => MediaUrl::make($post->thumbnail_img),
                'views' => $post->views,
                'likes' => $post->likes,
                'user_liked' => $userLiked,
                'created_at' => $post->created_at?->toIso8601String(),
                'category' => $post->category ? [
                    'id' => $post->category->id,
                    'name' => $post->category->name,
                ] : null,
                'tags' => $post->tags->map(fn ($tag) => [
                    'id' => $tag->id,
                    'name' => $tag->name,
                ]),
                'images' => $post->post_images->sortBy('image_order')->values()->map(fn ($img) => [
                    'id' => $img->id,
                    'url' => MediaUrl::make($img->image),
                    'caption' => $img->caption,
                    'type' => $img->type,
                ]),
            ],
            'comments' => $comments->map(fn ($c) => (new CommentResource($c))->resolve())->values(),
        ]);
    }
}
