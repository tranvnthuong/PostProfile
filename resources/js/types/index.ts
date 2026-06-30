import { LucideIcon } from 'lucide-react';
import type { Skill } from './blog';

export interface AuthUser {
    id: number;
    username: string;
    email: string | null;
    full_name: string | null;
    display_name: string;
    avatar: string | null;
    avatar_url: string | null;
    role: string;
    point: number;
    email_verified: boolean;
}

export interface Auth {
    user: AuthUser | null;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    url: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    auth: Auth;
    flash: {
        success?: string;
        error?: string;
    };
    [key: string]: unknown;
}

/** @deprecated Use AuthUser */
export interface User extends AuthUser {
    [key: string]: unknown;
}

export type { Skill };
