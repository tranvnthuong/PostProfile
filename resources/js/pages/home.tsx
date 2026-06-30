import { PostCard } from '@/components/public/post-card';
import { SkillList } from '@/components/public/skill-list';
import { UserAvatar } from '@/components/public/user-avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PublicLayout from '@/layouts/public-layout';
import { type PaginatedPosts, type PostSummary, type SiteSettings } from '@/types/blog';
import { Link } from '@inertiajs/react';
import { ArrowRight, Eye, Facebook, Mail, MessageCircle, Users } from 'lucide-react';

interface HomeProps {
    settings: SiteSettings;
    pinnedPosts: PostSummary[];
}

export default function Home({ settings, pinnedPosts }: HomeProps) {
    const posts = pinnedPosts ?? [];

    return (
        <PublicLayout title="Trang chủ" settings={settings}>
            {/* Hero / Profile */}
            <section className="relative overflow-hidden">
                {settings.cover_image_url && (
                    <div className="absolute inset-0">
                        <img src={settings.cover_image_url} alt="" className="size-full object-cover opacity-20" />
                        <div className="from-background via-background/80 absolute inset-0 bg-gradient-to-b to-transparent" />
                    </div>
                )}
                <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
                    <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
                        <UserAvatar
                            name={settings.profile_name ?? 'Profile'}
                            avatarUrl={settings.profile_avatar_url}
                            className="size-28 border-4 border-white shadow-xl md:size-36"
                        />
                        <div className="flex-1">
                            <Badge variant="secondary" className="mb-3">
                                {settings.profile_title}
                            </Badge>
                            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{settings.profile_name}</h1>
                            <p className="text-muted-foreground mt-3 max-w-2xl text-lg leading-relaxed">{settings.profile_bio}</p>
                            <div className="text-muted-foreground mt-4 flex flex-wrap items-center justify-center gap-4 text-sm md:justify-start">
                                <span className="flex items-center gap-1.5">
                                    <Users className="size-4" />
                                    {settings.unique_visitors?.toLocaleString('vi-VN')} lượt truy cập
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Eye className="size-4" />
                                    {posts.length} bài ghim
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-6xl space-y-16 px-4 pb-16">
                {/* Skills */}
                {settings.profile_skills && settings.profile_skills.length > 0 && (
                    <section>
                        <h2 className="mb-6 text-2xl font-bold">{settings.skills_section_text}</h2>
                        <Card>
                            <CardContent className="pt-6">
                                <SkillList
                                    skills={settings.profile_skills}
                                    mode={settings.show_skill_mode}
                                    showPercent={settings.show_skill_percent}
                                />
                            </CardContent>
                        </Card>
                    </section>
                )}

                {/* Pinned Posts */}
                {posts.length > 0 && (
                    <section>
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold">{settings.posts_section_text}</h2>
                            <Button variant="outline" size="sm" asChild>
                                <Link href={route('posts.index')}>
                                    Xem tất cả
                                    <ArrowRight className="ml-1.5 size-4" />
                                </Link>
                            </Button>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <PostCard key={post.id} post={post} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Contact */}
                <section>
                    <h2 className="mb-6 text-2xl font-bold">{settings.contact_section_text}</h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {settings.contact_email && (
                            <Card className="transition-shadow hover:shadow-md">
                                <CardHeader className="pb-2">
                                    <CardTitle className="flex items-center gap-2 text-base">
                                        <Mail className="text-primary size-4" />
                                        Email
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <a href={`mailto:${settings.contact_email}`} className="text-primary text-sm hover:underline">
                                        {settings.contact_email}
                                    </a>
                                </CardContent>
                            </Card>
                        )}
                        {settings.contact_facebook && (
                            <Card className="transition-shadow hover:shadow-md">
                                <CardHeader className="pb-2">
                                    <CardTitle className="flex items-center gap-2 text-base">
                                        <Facebook className="text-primary size-4" />
                                        Facebook
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <a
                                        href={settings.contact_facebook}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary text-sm hover:underline"
                                    >
                                        Kết nối ngay
                                    </a>
                                </CardContent>
                            </Card>
                        )}
                        {settings.contact_messenger && (
                            <Card className="transition-shadow hover:shadow-md">
                                <CardHeader className="pb-2">
                                    <CardTitle className="flex items-center gap-2 text-base">
                                        <MessageCircle className="text-primary size-4" />
                                        Messenger
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <a
                                        href={settings.contact_messenger}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary text-sm hover:underline"
                                    >
                                        Nhắn tin
                                    </a>
                                </CardContent>
                            </Card>
                        )}
                        {settings.contact_zalo && (
                            <Card className="transition-shadow hover:shadow-md">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base">Zalo</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <a
                                        href={settings.contact_zalo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary text-sm hover:underline"
                                    >
                                        Chat Zalo
                                    </a>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
