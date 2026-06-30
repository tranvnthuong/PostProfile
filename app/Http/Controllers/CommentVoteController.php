<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\CommentVote;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CommentVoteController extends Controller
{
    public function toggle(Request $request, Comment $comment): RedirectResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'in:vote_up,vote_down'],
        ]);

        $userId = $request->user()->id;
        $type = $validated['type'];

        $existing = CommentVote::query()
            ->where('comment_id', $comment->id)
            ->where('user_id', $userId)
            ->first();

        if ($existing) {
            if ($existing->type === $type) {
                $existing->delete();
            } else {
                $existing->update(['type' => $type]);
            }
        } else {
            CommentVote::create([
                'comment_id' => $comment->id,
                'user_id' => $userId,
                'type' => $type,
            ]);
        }

        return back();
    }
}
