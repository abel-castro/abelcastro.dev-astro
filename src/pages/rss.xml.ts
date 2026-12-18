import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

import { getPosts, SITE_TITLE } from '../lib/posts';

export async function GET(context: APIContext) {
    const posts = await getPosts();
    return rss({
        title: `${SITE_TITLE} blog`,
        description: 'My personal blog where I (and LLMs) write about coding-related topics.',
        site: context.site ?? 'https://abelcastro.dev',
        items: posts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.date,
            description: post.data.description,
            categories: post.data.tags,
            link: `/blog/${post.id}`,
        })),
    });
}
