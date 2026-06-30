import { CommentSection } from '@/components/public/comment-section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import PublicLayout from '@/layouts/public-layout';
import { type Comment, type PostDetail } from '@/types/blog';
import { type SharedData } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Calendar, Eye, Heart, Tag } from 'lucide-react';

interface PostShowProps {
    settings: { site_name: string; logo_text: string };
    post: PostDetail;
    comments: Comment[];
}

export default function PostShow({ settings, post, comments }: PostShowProps) {
    const { auth } = usePage<SharedData>().props;
    const commentList = comments ?? [];

    const toggleLike = () => {
        if (!auth.user) return;
        router.post(route('posts.like', post.id), {}, { preserveScroll: true });
    };

    return (
        <PublicLayout title={post.title} settings={settings}>
            <article className="mx-auto max-w-4xl px-4 py-10">
                <Link
                    href={route('posts.index')}
                    className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm transition-colors"
                >
                    <ArrowLeft className="size-4" />
                    Quay lại danh sách
                </Link>

                {post.category && (
                    <Badge variant="outline" className="mb-3">
                        {post.category.name}
                    </Badge>
                )}

                <h1 className="text-3xl leading-tight font-bold md:text-4xl">{post.title}</h1>

                <div className="text-muted-foreground mt-4 flex flex-wrap items-center gap-4 text-sm">
                    {post.created_at && (
                        <span className="flex items-center gap-1.5">
                            <Calendar className="size-4" />
                            {new Date(post.created_at).toLocaleDateString('vi-VN', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </span>
                    )}
                    <span className="flex items-center gap-1.5">
                        <Eye className="size-4" />
                        {post.views} lượt xem
                    </span>
                    <Button
                        variant="ghost"
                        size="sm"
                        className={`h-auto gap-1.5 px-2 py-1 ${post.user_liked ? 'text-red-500' : ''}`}
                        onClick={toggleLike}
                        disabled={!auth.user}
                        title={auth.user ? 'Thích bài viết' : 'Đăng nhập để thích'}
                    >
                        <Heart className={`size-4 ${post.user_liked ? 'fill-current' : ''}`} />
                        {post.likes} thích
                    </Button>
                </div>

                {post.thumbnail_url && (
                    <div className="mt-8 overflow-hidden rounded-xl">
                        <img src={post.thumbnail_url} alt={post.title} className="w-full object-cover" />
                    </div>
                )}

                <div className="article-content mt-8 max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />

                {post.images.length > 0 && (
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {post.images.map((img) =>
                            img.type === 'youtube_id' ? (
                                <div key={img.id} className="aspect-video overflow-hidden rounded-lg">
                                    <iframe
                                        src={`https://www.youtube.com/embed/${img.image}`}
                                        title={img.caption ?? 'Video'}
                                        className="size-full"
                                        allowFullScreen
                                    />
                                </div>
                            ) : img.url ? (
                                <figure key={img.id}>
                                    <img src={img.url} alt={img.caption ?? ''} className="w-full rounded-lg" />
                                    {img.caption && (
                                        <figcaption className="text-muted-foreground mt-2 text-center text-sm">{img.caption}</figcaption>
                                    )}
                                </figure>
                            ) : null,
                        )}
                    </div>
                )}

                {post.tags.length > 0 && (
                    <div className="mt-8 flex flex-wrap items-center gap-2">
                        <Tag className="text-muted-foreground size-4" />
                        {post.tags.map((t) => (
                            <Link key={t.id} href={route('posts.index', { tag: t.id })}>
                                <Badge variant="secondary" className="hover:bg-secondary/80 cursor-pointer">
                                    {t.name}
                                </Badge>
                            </Link>
                        ))}
                    </div>
                )}

                <CommentSection postId={post.id} comments={commentList} />
            </article>
        </PublicLayout>
    );
}
