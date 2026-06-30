import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';

interface UserAvatarProps {
    name: string;
    avatarUrl?: string | null;
    className?: string;
}

export function UserAvatar({ name, avatarUrl, className }: UserAvatarProps) {
    const getInitials = useInitials();

    return (
        <Avatar className={cn('size-10', className)}>
            {avatarUrl && <AvatarImage src={avatarUrl} alt={name} />}
            <AvatarFallback>{getInitials(name)}</AvatarFallback>
        </Avatar>
    );
}
