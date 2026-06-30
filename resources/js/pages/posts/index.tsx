import { Pagination } from '@/components/public/pagination';
import { PostCard } from '@/components/public/post-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PublicLayout from '@/layouts/public-layout';
import { type Category, type PaginatedPosts, type SiteSettings, type Tag } from '@/types/blog';
import { router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface PostsIndexProps {
    settings: Pick<SiteSettings, 'site_name' | 'logo_text'>;
    posts: PaginatedPosts;
    filters: {
        search: string;
        category: number | null;
        tag: number | null;
    };
    categories: Category[];
    tags: Tag[];
}

export default function PostsIndex({ settings, posts, filters, categories, tags }: PostsIndexProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [category, setCategory] = useState(filters.category?.toString() ?? '');
    const [tag, setTag] = useState(filters.tag?.toString() ?? '');

    const applyFilters = (overrides: Partial<{ search: string; category: string; tag: string }> = {}) => {
        const params: Record<string, string> = {};
        const s = overrides.search ?? search;
        const c = overrides.category ?? category;
        const t = overrides.tag ?? tag;

        if (s.trim()) params.search = s.trim();
        if (c) params.category = c;
        if (t) params.tag = t;

        router.get(route('posts.index'), params, { preserveState: true, preserveScroll: true });
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        applyFilters();
    };

    const clearFilters = () => {
        setSearch('');
        setCategory('');
        setTag('');
        router.get(route('posts.index'));
    };

    const hasFilters = filters.search || filters.category || filters.tag;

    return (
        <PublicLayout title="Bài viết" settings={settings}>
            <div className="mx-auto max-w-6xl px-4 py-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Bài viết</h1>
                    <p className="text-muted-foreground mt-2">
                        Tìm kiếm và khám phá {posts.total} bài viết
                        {hasFilters && ' (đã lọc)'}
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-4">
                    {/* Sidebar filters */}
                    <aside className="lg:col-span-1">
                        <div className="bg-card sticky top-20 rounded-xl border p-5">
                            <h2 className="mb-4 font-semibold">Bộ lọc</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="search">Tìm kiếm</Label>
                                    <div className="relative">
                                        <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                                        <Input
                                            id="search"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Tiêu đề, nội dung..."
                                            className="pl-9"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Danh mục</Label>
                                    <Select value={category} onValueChange={(v) => setCategory(v === 'all' ? '' : v)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Tất cả danh mục" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Tất cả danh mục</SelectItem>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat.id} value={cat.id.toString()}>
                                                    {cat.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Thẻ</Label>
                                    <Select value={tag} onValueChange={(v) => setTag(v === 'all' ? '' : v)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Tất cả thẻ" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Tất cả thẻ</SelectItem>
                                            {tags.map((t) => (
                                                <SelectItem key={t.id} value={t.id.toString()}>
                                                    {t.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Button type="submit" className="w-full">
                                        <Search className="mr-1.5 size-4" />
                                        Tìm kiếm
                                    </Button>
                                    {hasFilters && (
                                        <Button type="button" variant="outline" className="w-full" onClick={clearFilters}>
                                            <X className="mr-1.5 size-4" />
                                            Xóa bộ lọc
                                        </Button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </aside>

                    {/* Posts grid */}
                    <div className="lg:col-span-3">
                        {posts.data.length === 0 ? (
                            <div className="rounded-xl border py-16 text-center">
                                <p className="text-muted-foreground">Không tìm thấy bài viết nào.</p>
                                {hasFilters && (
                                    <Button variant="link" onClick={clearFilters} className="mt-2">
                                        Xóa bộ lọc
                                    </Button>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className="grid gap-6 sm:grid-cols-2">
                                    {posts.data.map((post) => (
                                        <PostCard key={post.id} post={post} />
                                    ))}
                                </div>

                                <div className="mt-10">
                                    <Pagination pagination={posts} />
                                </div>

                                {posts.from && posts.to && (
                                    <p className="text-muted-foreground mt-4 text-center text-sm">
                                        Hiển thị {posts.from}–{posts.to} trong tổng {posts.total} bài viết
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
