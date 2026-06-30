import { type SiteSettings } from '@/types/blog';
import { Link } from '@inertiajs/react';
import { Facebook, Mail, MessageCircle } from 'lucide-react';

interface SiteFooterProps {
    settings: Pick<SiteSettings, 'site_name' | 'contact_email' | 'contact_facebook' | 'contact_messenger' | 'contact_zalo'>;
}

export function SiteFooter({ settings }: SiteFooterProps) {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t">
            <div className="mx-auto max-w-6xl px-4 py-10">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="text-center md:text-left">
                        <p className="font-semibold">{settings.site_name}</p>
                        <p className="text-muted-foreground mt-1 text-sm">© {year} — Tất cả quyền được bảo lưu.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        {settings.contact_email && (
                            <a
                                href={`mailto:${settings.contact_email}`}
                                className="text-muted-foreground hover:text-foreground rounded-lg border p-2 transition-colors"
                                title="Email"
                            >
                                <Mail className="size-4" />
                            </a>
                        )}
                        {settings.contact_facebook && (
                            <a
                                href={settings.contact_facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground rounded-lg border p-2 transition-colors"
                                title="Facebook"
                            >
                                <Facebook className="size-4" />
                            </a>
                        )}
                        {settings.contact_messenger && (
                            <a
                                href={settings.contact_messenger}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground rounded-lg border p-2 transition-colors"
                                title="Messenger"
                            >
                                <MessageCircle className="size-4" />
                            </a>
                        )}
                        {settings.contact_zalo && (
                            <a
                                href={settings.contact_zalo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors"
                                title="Zalo"
                            >
                                Zalo
                            </a>
                        )}
                    </div>
                </div>

                <div className="text-muted-foreground mt-6 flex justify-center gap-4 text-sm">
                    <Link href={route('home')} className="hover:text-foreground">
                        Trang chủ
                    </Link>
                    <Link href={route('posts.index')} className="hover:text-foreground">
                        Bài viết
                    </Link>
                </div>
            </div>
        </footer>
    );
}
