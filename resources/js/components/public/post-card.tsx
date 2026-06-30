import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { type PostSummary } from '@/types/blog';
import { Link } from '@inertiajs/react';
import { Eye, Heart, Pin } from 'lucide-react';

interface PostCardProps {
    post: PostSummary;
}

export function PostCard({ post }: PostCardProps) {
    return (
        <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
            <Link href={route('posts.show', post.slug)} className="block">
                <div className="bg-muted relative aspect-video overflow-hidden">
                    {post.thumbnail_url ? (
                        <img
                            src={post.thumbnail_url}
                            alt={post.title}
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                        />
                    ) : (
                        <div className="from-primary/20 to-primary/5 flex size-full items-center justify-center bg-gradient-to-br">
                            <span className="text-primary/40 text-4xl font-bold">{post.title.charAt(0)}</span>
                        </div>
                    )}
                    {post.is_pinned && (
                        <Badge className="absolute top-3 left-3 gap-1" variant="secondary">
                            <Pin className="size-3" />
                            Ghim
                        </Badge>
                    )}
                </div>
                <CardHeader className="pb-2">
                    {post.category && (
                        <Badge variant="outline" className="mb-2 w-fit">
                            {post.category.name}
                        </Badge>
                    )}
                    <h3 className="line-clamp-2 text-lg leading-snug font-semibold">{post.title}</h3>
                </CardHeader>
                <CardContent className="pb-2">
                    <p className="text-muted-foreground line-clamp-2 text-sm">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="text-muted-foreground flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1">
                        <Eye className="size-3.5" />
                        {post.views}
                    </span>
                    <span className="flex items-center gap-1">
                        <Heart className={`size-3.5 ${post.user_liked ? 'fill-red-500 text-red-500' : ''}`} />
                        {post.likes}
                    </span>
                    {post.created_at && (
                        <span className="ml-auto">{new Date(post.created_at).toLocaleDateString('vi-VN')}</span>
                    )}
                </CardFooter>
            </Link>
        </Card>
    );
}
