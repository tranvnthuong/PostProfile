<?php

namespace App\Http\Resources;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostSummaryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'thumbnail_url' => MediaUrl::make($this->thumbnail_img),
            'excerpt' => str(strip_tags($this->content))->limit(160)->toString(),
            'views' => $this->views,
            'likes' => $this->likes,
            'is_pinned' => $this->is_pinned,
            'pin_location' => $this->pin_location,
            'created_at' => $this->created_at?->toIso8601String(),
            'category' => $this->whenLoaded('category', fn () => [
                'id' => $this->category->id,
                'name' => $this->category->name,
            ]),
            'tags' => $this->whenLoaded('tags', fn () => $this->tags->map(fn ($tag) => [
                'id' => $tag->id,
                'name' => $tag->name,
            ])),
            'user_liked' => $this->when(
                isset($this->user_liked),
                (bool) $this->user_liked
            ),
        ];
    }
}
