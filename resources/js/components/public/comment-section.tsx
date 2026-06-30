import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { UserAvatar } from '@/components/public/user-avatar';
import { type Comment } from '@/types/blog';
import { type SharedData } from '@/types';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { ChevronDown, ChevronUp, LoaderCircle, MessageSquare, Pin, Reply } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface CommentSectionProps {
    postId: number;
    comments: Comment[];
}

function CommentItem({ comment, postId, depth = 0 }: { comment: Comment; postId: number; depth?: number }) {
    const { auth } = usePage<SharedData>().props;
    const [showReply, setShowReply] = useState(false);

    const replyForm = useForm({
        content: '',
        parent_comment_id: comment.id,
    });

    const vote = (type: 'vote_up' | 'vote_down') => {
        if (!auth.user) return;
        router.post(route('comments.vote', comment.id), { type }, { preserveScroll: true });
    };

    const submitReply = (e: FormEvent) => {
        e.preventDefault();
        replyForm.post(route('comments.store', postId), {
            preserveScroll: true,
            onSuccess: () => {
                replyForm.reset();
                setShowReply(false);
            },
        });
    };

    return (
        <div className={depth > 0 ? 'border-muted ml-6 border-l-2 pl-4' : ''}>
            <div className="flex gap-3 py-4">
                <UserAvatar name={comment.user?.display_name ?? 'U'} avatarUrl={comment.user?.avatar_url} />
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold">{comment.user?.display_name}</span>
                        <span className="text-muted-foreground text-xs">@{comment.user?.username}</span>
                        {comment.is_pinned && (
                            <span className="text-primary flex items-center gap-0.5 text-xs">
                                <Pin className="size-3" />
                                Ghim
                            </span>
                        )}
                        {comment.created_at && (
                            <span className="text-muted-foreground text-xs">
                                {new Date(comment.created_at).toLocaleString('vi-VN')}
                            </span>
                        )}
                        {comment.is_edited && <span className="text-muted-foreground text-xs">(đã sửa)</span>}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{comment.content}</p>

                    <div className="mt-2 flex items-center gap-1">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 gap-1 px-2 text-xs ${comment.user_vote === 'vote_up' ? 'text-primary' : ''}`}
                            onClick={() => vote('vote_up')}
                            disabled={!auth.user}
                            title={auth.user ? 'Thích' : 'Đăng nhập để bình chọn'}
                        >
                            <ChevronUp className="size-3.5" />
                            {comment.votes_up}
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 gap-1 px-2 text-xs ${comment.user_vote === 'vote_down' ? 'text-destructive' : ''}`}
                            onClick={() => vote('vote_down')}
                            disabled={!auth.user}
                        >
                            <ChevronDown className="size-3.5" />
                            {comment.votes_down}
                        </Button>
                        {auth.user && depth < 1 && (
                            <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs" onClick={() => setShowReply(!showReply)}>
                                <Reply className="size-3.5" />
                                Trả lời
                            </Button>
                        )}
                    </div>

                    {showReply && auth.user && (
                        <form onSubmit={submitReply} className="mt-3 space-y-2">
                            <Textarea
                                value={replyForm.data.content}
                                onChange={(e) => replyForm.setData('content', e.target.value)}
                                placeholder="Viết phản hồi..."
                                rows={2}
                                required
                            />
                            <div className="flex gap-2">
                                <Button type="submit" size="sm" disabled={replyForm.processing}>
                                    {replyForm.processing && <LoaderCircle className="size-3 animate-spin" />}
                                    Gửi
                                </Button>
                                <Button type="button" variant="ghost" size="sm" onClick={() => setShowReply(false)}>
                                    Hủy
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {comment.replies?.map((reply) => (
                <CommentItem key={reply.id} comment={reply} postId={postId} depth={depth + 1} />
            ))}
        </div>
    );
}

export function CommentSection({ postId, comments }: CommentSectionProps) {
    const { auth } = usePage<SharedData>().props;
    const form = useForm({ content: '', parent_comment_id: null as number | null });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(route('comments.store', postId), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <section className="mt-10">
            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                <MessageSquare className="size-5" />
                Bình luận ({comments.length})
            </h2>

            {auth.user ? (
                <form onSubmit={submit} className="mb-8 space-y-3">
                    <div className="flex gap-3">
                        <UserAvatar name={auth.user.display_name} avatarUrl={auth.user.avatar_url} />
                        <Textarea
                            value={form.data.content}
                            onChange={(e) => form.setData('content', e.target.value)}
                            placeholder="Viết bình luận của bạn..."
                            rows={3}
                            required
                            className="flex-1"
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" disabled={form.processing}>
                            {form.processing && <LoaderCircle className="size-4 animate-spin" />}
                            Gửi bình luận
                        </Button>
                    </div>
                </form>
            ) : (
                <div className="bg-muted/50 mb-8 rounded-lg border p-4 text-center text-sm">
                    <Link href={route('login')} className="text-primary font-medium hover:underline">
                        Đăng nhập
                    </Link>{' '}
                    để tham gia bình luận.
                </div>
            )}

            <div className="divide-y">
                {comments.length === 0 ? (
                    <p className="text-muted-foreground py-8 text-center text-sm">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
                ) : (
                    comments.map((comment) => <CommentItem key={comment.id} comment={comment} postId={postId} />)
                )}
            </div>
        </section>
    );
}
