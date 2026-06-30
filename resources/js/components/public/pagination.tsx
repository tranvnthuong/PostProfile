import { Button } from '@/components/ui/button';
import { type PaginatedPosts } from '@/types/blog';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    pagination: PaginatedPosts;
}

export function Pagination({ pagination }: PaginationProps) {
    if (pagination.last_page <= 1) {
        return null;
    }

    const pageLinks = pagination.links.filter(
        (link) => !link.label.includes('Previous') && !link.label.includes('Next') && !link.label.includes('&laquo;') && !link.label.includes('&raquo;'),
    );

    const prevLink = pagination.links.find((l) => l.label.includes('Previous') || l.label.includes('&laquo;'));
    const nextLink = pagination.links.find((l) => l.label.includes('Next') || l.label.includes('&raquo;'));

    return (
        <nav className="flex items-center justify-center gap-2" aria-label="Phân trang">
            {prevLink?.url ? (
                <Button variant="outline" size="sm" asChild>
                    <Link href={prevLink.url} preserveScroll preserveState>
                        <ChevronLeft className="size-4" />
                        Trước
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" size="sm" disabled>
                    <ChevronLeft className="size-4" />
                    Trước
                </Button>
            )}

            <div className="hidden items-center gap-1 sm:flex">
                {pageLinks.map((link, index) =>
                    link.url ? (
                        <Button key={index} variant={link.active ? 'default' : 'outline'} size="sm" asChild>
                            <Link href={link.url} preserveScroll preserveState dangerouslySetInnerHTML={{ __html: link.label }} />
                        </Button>
                    ) : (
                        <Button key={index} variant="outline" size="sm" disabled dangerouslySetInnerHTML={{ __html: link.label }} />
                    ),
                )}
            </div>

            <span className="text-muted-foreground px-2 text-sm sm:hidden">
                {pagination.current_page} / {pagination.last_page}
            </span>

            {nextLink?.url ? (
                <Button variant="outline" size="sm" asChild>
                    <Link href={nextLink.url} preserveScroll preserveState>
                        Sau
                        <ChevronRight className="size-4" />
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" size="sm" disabled>
                    Sau
                    <ChevronRight className="size-4" />
                </Button>
            )}
        </nav>
    );
}
