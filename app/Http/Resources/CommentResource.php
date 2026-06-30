<?php

namespace App\Http\Resources;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CommentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'content' => $this->content,
            'is_edited' => $this->is_edited,
            'is_pinned' => $this->is_pinned,
            'created_at' => $this->created_at?->toIso8601String(),
            'votes_up' => $this->votes_up_count ?? 0,
            'votes_down' => $this->votes_down_count ?? 0,
            'user_vote' => $this->user_vote ?? null,
            'user' => $this->whenLoaded('user', fn () => [
                'id' => $this->user->id,
                'username' => $this->user->username,
                'display_name' => $this->user->display_name,
                'avatar_url' => MediaUrl::make($this->user->avatar),
            ]),
            'replies' => CommentResource::collection($this->whenLoaded('replies')),
        ];
    }
}
