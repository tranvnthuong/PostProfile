import { type BreadcrumbItem, type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import DeleteUser from '@/components/delete-user';
import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Quản lý tài khoản',
        href: '/settings/profile',
    },
];

interface ProfileData {
    bio: string | null;
    gender: string | null;
    dob: string | null;
    facebook_link: string | null;
    messenger_username: string | null;
    instagram_username: string | null;
    tiktok_username: string | null;
    youtube_link: string | null;
    x_username: string | null;
    reddit_username: string | null;
    github_username: string | null;
}

export default function Profile({ status, profile }: { status?: string; profile: ProfileData }) {
    const { auth } = usePage<SharedData>().props;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        full_name: auth.user?.full_name ?? '',
        email: auth.user?.email ?? '',
        bio: profile.bio ?? '',
        gender: profile.gender ?? '',
        dob: profile.dob ?? '',
        facebook_link: profile.facebook_link ?? '',
        messenger_username: profile.messenger_username ?? '',
        instagram_username: profile.instagram_username ?? '',
        tiktok_username: profile.tiktok_username ?? '',
        youtube_link: profile.youtube_link ?? '',
        x_username: profile.x_username ?? '',
        reddit_username: profile.reddit_username ?? '',
        github_username: profile.github_username ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Quản lý tài khoản" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall title="Thông tin tài khoản" description="Cập nhật thông tin cá nhân và mạng xã hội" />

                    {status === 'profile-updated' && (
                        <p className="text-sm font-medium text-green-600">Đã lưu thay đổi thành công.</p>
                    )}

                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="full_name">Họ và tên</Label>
                                <Input
                                    id="full_name"
                                    value={data.full_name}
                                    onChange={(e) => setData('full_name', e.target.value)}
                                    placeholder="Họ và tên"
                                />
                                <InputError message={errors.full_name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="email@example.com"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="gender">Giới tính</Label>
                                <Input
                                    id="gender"
                                    value={data.gender}
                                    onChange={(e) => setData('gender', e.target.value)}
                                    placeholder="male / female"
                                />
                                <InputError message={errors.gender} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="dob">Ngày sinh</Label>
                                <Input id="dob" type="date" value={data.dob} onChange={(e) => setData('dob', e.target.value)} />
                                <InputError message={errors.dob} />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="bio">Giới thiệu</Label>
                            <Textarea
                                id="bio"
                                value={data.bio}
                                onChange={(e) => setData('bio', e.target.value)}
                                placeholder="Viết vài dòng về bạn..."
                                rows={3}
                            />
                            <InputError message={errors.bio} />
                        </div>

                        <HeadingSmall title="Mạng xã hội" description="Liên kết các tài khoản mạng xã hội" />

                        <div className="grid gap-4 sm:grid-cols-2">
                            {(
                                [
                                    ['facebook_link', 'Facebook'],
                                    ['messenger_username', 'Messenger'],
                                    ['instagram_username', 'Instagram'],
                                    ['tiktok_username', 'TikTok'],
                                    ['youtube_link', 'YouTube'],
                                    ['x_username', 'X (Twitter)'],
                                    ['reddit_username', 'Reddit'],
                                    ['github_username', 'GitHub'],
                                ] as const
                            ).map(([field, label]) => (
                                <div key={field} className="grid gap-2">
                                    <Label htmlFor={field}>{label}</Label>
                                    <Input
                                        id={field}
                                        value={data[field]}
                                        onChange={(e) => setData(field, e.target.value)}
                                    />
                                    <InputError message={errors[field]} />
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            <Button disabled={processing}>Lưu thay đổi</Button>
                            <Transition
                                show={recentlySuccessful}
                                enter="transition ease-in-out"
                                enterFrom="opacity-0"
                                leave="transition ease-in-out"
                                leaveTo="opacity-0"
                            >
                                <p className="text-sm text-neutral-600">Đã lưu</p>
                            </Transition>
                        </div>
                    </form>
                </div>

                <DeleteUser />
            </SettingsLayout>
        </AppLayout>
    );
}
