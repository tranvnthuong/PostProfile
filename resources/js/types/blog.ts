export interface Skill {
    name: string;
    level: string | number;
}

export interface SiteSettings {
    site_name: string;
    logo_text: string;
    profile_name?: string;
    profile_title?: string;
    profile_bio?: string;
    profile_avatar_url?: string | null;
    cover_image_url?: string | null;
    profile_skills?: Skill[];
    show_skill_mode?: string;
    show_skill_percent?: boolean;
    skills_section_text?: string;
    posts_section_text?: string;
    contact_section_text?: string;
    contact_email?: string | null;
    contact_facebook?: string | null;
    contact_messenger?: string | null;
    contact_zalo?: string | null;
    unique_visitors?: number;
}

export interface Category {
    id: number;
    name: string;
}

export interface Tag {
    id: number;
    name: string;
}

export interface PostSummary {
    id: number;
    title: string;
    slug: string;
    thumbnail_url: string | null;
    excerpt: string;
    views: number;
    likes: number;
    is_pinned: boolean;
    pin_location: string | null;
    created_at: string | null;
    category?: Category | null;
    tags?: Tag[];
    user_liked?: boolean;
}

export interface PaginatedPosts {
    data: PostSummary[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface CommentUser {
    id: number;
    username: string;
    display_name: string;
    avatar_url: string | null;
}

export interface Comment {
    id: number;
    content: string;
    is_edited: boolean;
    is_pinned: boolean;
    created_at: string | null;
    votes_up: number;
    votes_down: number;
    user_vote: 'vote_up' | 'vote_down' | null;
    user?: CommentUser;
    replies?: Comment[];
}

export interface PostDetail {
    id: number;
    title: string;
    slug: string;
    content: string;
    thumbnail_url: string | null;
    views: number;
    likes: number;
    user_liked: boolean;
    created_at: string | null;
    category: Category | null;
    tags: Tag[];
    images: {
        id: number;
        url: string | null;
        caption: string | null;
        type: string;
    }[];
}
