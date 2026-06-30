import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Home, LayoutDashboard, LogIn, Menu, Newspaper, UserPlus } from 'lucide-react';
import { useState } from 'react';

interface SiteHeaderProps {
    siteName: string;
    logoText: string;
}

const navLinks = [
    { href: '/', label: 'Trang chủ', icon: Home, routeName: 'home' },
    { href: '/posts', label: 'Bài viết', icon: Newspaper, routeName: 'posts.index' },
];

export function SiteHeader({ siteName, logoText }: SiteHeaderProps) {
    const { auth } = usePage<SharedData>().props;
    const [open, setOpen] = useState(false);

    const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
        <>
            {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={route(link.routeName)}
                    className={
                        mobile
                            ? 'hover:bg-muted flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium'
                            : 'text-muted-foreground hover:text-foreground text-sm font-medium transition-colors'
                    }
                    onClick={() => mobile && setOpen(false)}
                >
                    {mobile && <link.icon className="size-4" />}
                    {link.label}
                </Link>
            ))}
        </>
    );

    return (
        <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                <Link href={route('home')} className="flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg text-sm font-bold">
                        {logoText.charAt(0)}
                    </span>
                    <span className="hidden font-semibold sm:inline">{logoText || siteName}</span>
                </Link>

                <nav className="hidden items-center gap-6 md:flex">
                    <NavLinks />
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    {auth.user ? (
                        <Button size="sm" asChild>
                            <Link href={route('dashboard')}>
                                <LayoutDashboard className="mr-1.5 size-4" />
                                Dashboard
                            </Link>
                        </Button>
                    ) : (
                        <>
                            <Button variant="ghost" size="sm" asChild>
                                <Link href={route('login')}>
                                    <LogIn className="mr-1.5 size-4" />
                                    Đăng nhập
                                </Link>
                            </Button>
                            <Button size="sm" asChild>
                                <Link href={route('register')}>
                                    <UserPlus className="mr-1.5 size-4" />
                                    Đăng ký
                                </Link>
                            </Button>
                        </>
                    )}
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu className="size-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-72">
                        <div className="mt-6 flex flex-col gap-2">
                            <NavLinks mobile />
                            <div className="border-t pt-4">
                                {auth.user ? (
                                    <Button className="w-full" asChild>
                                        <Link href={route('dashboard')} onClick={() => setOpen(false)}>
                                            Dashboard
                                        </Link>
                                    </Button>
                                ) : (
                                    <div className="flex flex-col gap-2">
                                        <Button variant="outline" asChild>
                                            <Link href={route('login')} onClick={() => setOpen(false)}>
                                                Đăng nhập
                                            </Link>
                                        </Button>
                                        <Button asChild>
                                            <Link href={route('register')} onClick={() => setOpen(false)}>
                                                Đăng ký
                                            </Link>
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
