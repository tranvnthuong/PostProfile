<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        $user = $request->user();
        $profile = $user->profile;

        return Inertia::render('settings/profile', [
            'status' => $request->session()->get('status'),
            'profile' => [
                'bio' => $profile?->bio,
                'gender' => $profile?->gender,
                'dob' => $profile?->dob?->format('Y-m-d'),
                'facebook_link' => $profile?->facebook_link,
                'messenger_username' => $profile?->messenger_username,
                'instagram_username' => $profile?->instagram_username,
                'tiktok_username' => $profile?->tiktok_username,
                'youtube_link' => $profile?->youtube_link,
                'x_username' => $profile?->x_username,
                'reddit_username' => $profile?->reddit_username,
                'github_username' => $profile?->github_username,
            ],
        ]);
    }

    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validated();

        $user->fill([
            'full_name' => $validated['full_name'] ?? $user->full_name,
            'email' => $validated['email'] ?? $user->email,
        ]);
        $user->save();

        $profileData = collect($validated)->except(['full_name', 'email'])->filter()->all();

        $user->profile()->updateOrCreate(
            ['user_id' => $user->id],
            $profileData
        );

        return to_route('profile.edit')->with('status', 'profile-updated');
    }

    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
