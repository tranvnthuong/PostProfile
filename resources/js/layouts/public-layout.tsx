import { SiteFooter } from '@/components/public/site-footer';
import { SiteHeader } from '@/components/public/site-header';
import { type SiteSettings } from '@/types/blog';
import { Head } from '@inertiajs/react';

interface PublicLayoutProps {
    children: React.ReactNode;
    title?: string;
    settings: Pick<SiteSettings, 'site_name' | 'logo_text'> & Partial<SiteSettings>;
}

export default function PublicLayout({ children, title, settings }: PublicLayoutProps) {
    const pageTitle = title ? `${title} — ${settings.site_name}` : settings.site_name;

    return (
        <>
            <Head title={pageTitle}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            <div className="bg-background text-foreground flex min-h-screen flex-col">
                <SiteHeader siteName={settings.site_name} logoText={settings.logo_text} />
                <main className="flex-1">{children}</main>
                <SiteFooter settings={settings} />
            </div>
        </>
    );
}
