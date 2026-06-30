import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Eye, Heart, MessageSquare, Star, TrendingUp } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    siteName: string;
    stats: {
        points: number;
        comments_count: number;
        likes_given: number;
        total_posts: number;
        total_comments: number;
    };
    recentComments: {
        id: number;
        content: string;
        created_at: string | null;
        post: { title: string; slug: string } | null;
    }[];
}

export default function Dashboard({ siteName, stats, recentComments }: DashboardProps) {
    const statCards = [
        { label: 'Điểm của bạn', value: stats.points, icon: Star, color: 'text-amber-500' },
        { label: 'Bình luận đã gửi', value: stats.comments_count, icon: MessageSquare, color: 'text-blue-500' },
        { label: 'Bài đã thích', value: stats.likes_given, icon: Heart, color: 'text-red-500' },
        { label: 'Tổng bài viết', value: stats.total_posts, icon: Eye, color: 'text-green-500' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-bold">Xin chào!</h1>
                    <p className="text-muted-foreground mt-1">Chào mừng bạn đến với bảng điều khiển {siteName}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((stat) => (
                        <Card key={stat.label}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-muted-foreground text-sm font-medium">{stat.label}</CardTitle>
                                <stat.icon className={`size-4 ${stat.color}`} />
                            </CardHeader>
                            <CardContent>
                                <p className="text-2xl font-bold">{stat.value.toLocaleString('vi-VN')}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <TrendingUp className="size-4" />
                                Bình luận gần đây
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {recentComments.length === 0 ? (
                                <p className="text-muted-foreground text-sm">Bạn chưa có bình luận nào.</p>
                            ) : (
                                <ul className="space-y-3">
                                    {recentComments.map((comment) => (
                                        <li key={comment.id} className="border-b pb-3 last:border-0 last:pb-0">
                                            <p className="text-sm">{comment.content}</p>
                                            {comment.post && (
                                                <Link
                                                    href={route('posts.show', comment.post.slug)}
                                                    className="text-primary mt-1 block text-xs hover:underline"
                                                >
                                                    {comment.post.title}
                                                </Link>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Thống kê cộng đồng</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground text-sm">Tổng bình luận trên site</span>
                                <span className="font-semibold">{stats.total_comments.toLocaleString('vi-VN')}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground text-sm">Tổng bài viết công khai</span>
                                <span className="font-semibold">{stats.total_posts.toLocaleString('vi-VN')}</span>
                            </div>
                            <Link href={route('posts.index')} className="text-primary inline-block text-sm hover:underline">
                                Khám phá bài viết →
                            </Link>
                            <Link href={route('profile.edit')} className="text-primary block text-sm hover:underline">
                                Quản lý tài khoản →
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[200px] flex-1 overflow-hidden rounded-xl border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
                </div>
            </div>
        </AppLayout>
    );
}
