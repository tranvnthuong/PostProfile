<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request, Post $post): RedirectResponse
    {
        $validated = $request->validate([
            'content' => ['required', 'string', 'max:2000'],
            'parent_comment_id' => ['nullable', 'integer', 'exists:comments,id'],
        ]);

        if (! empty($validated['parent_comment_id'])) {
            $parent = Comment::findOrFail($validated['parent_comment_id']);
            if ($parent->post_id !== $post->id) {
                abort(422, 'Invalid parent comment.');
            }
        }

        Comment::create([
            'post_id' => $post->id,
            'user_id' => $request->user()->id,
            'parent_comment_id' => $validated['parent_comment_id'] ?? null,
            'content' => $validated['content'],
        ]);

        return back();
    }
}
