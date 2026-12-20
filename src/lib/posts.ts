import { type CollectionEntry, getCollection } from 'astro:content';

export const SITE_TITLE = 'abelcastro.dev';
export const POSTS_PER_PAGE = 9;

export type Post = CollectionEntry<'blog'>;

/**
 * All posts, newest first.
 * Posts with `draft: true` are only included in `astro dev`.
 */
export async function getPosts(): Promise<Post[]> {
    const posts = await getCollection(
        'blog',
        ({ data }) => import.meta.env.DEV || !data.draft,
    );
    return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Turns a tag name into a URL segment, for example "Next.js" -> "next-js". */
export function tagSlug(tag: string): string {
    return tag
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Display names for tags whose label differs from the value in the front matter.
 * Keyed by tag slug. The value and the URL stay lowercase.
 */
const TAG_LABELS: Record<string, string> = {
    'thebest-ink': 'TheBest.Ink',
};

/** The name of a tag as it is shown on the page, for example "thebest.ink" -> "TheBest.Ink". */
export function tagLabel(tag: string): string {
    return TAG_LABELS[tagSlug(tag)] ?? tag;
}

/** Returns every tag with its posts, sorted by tag name. */
export function groupByTag(posts: Post[]): Map<string, { name: string; posts: Post[] }> {
    const tags = new Map<string, { name: string; posts: Post[] }>();
    for (const post of posts) {
        for (const name of post.data.tags) {
            const slug = tagSlug(name);
            const entry = tags.get(slug) ?? { name: tagLabel(name), posts: [] };
            entry.posts.push(post);
            tags.set(slug, entry);
        }
    }
    return new Map([...tags.entries()].sort(([a], [b]) => a.localeCompare(b)));
}

/** Formats a date as YYYY-MM-DD, the same format the old blog used. */
export function formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
}

/** Average reading speed used for the "N min read" label. */
export const WORDS_PER_MINUTE = 230;

/** Reading time of a post in whole minutes, at least 1. */
export function readingMinutes(post: Post): number {
    const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
