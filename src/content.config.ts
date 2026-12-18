import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The e2e tests build the site with fixture posts from tests/fixtures/blog.
// Normal builds read the real posts from src/content/blog.
const blogBase = process.env.BLOG_CONTENT_DIR ?? './src/content/blog';

const blog = defineCollection({
    // The file name (without extension) is the slug: /blog/<file-name>
    loader: glob({ pattern: '**/*.{md,mdx}', base: blogBase }),
    schema: z.object({
        title: z.string().min(1).max(200),
        date: z.coerce.date(),
        // Used as <meta name="description">
        description: z.string().min(1).max(320),
        tags: z.array(z.string().min(1)).default([]),
        draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        // Path inside public/, for example /images/my-project.png
        image: z.string().startsWith('/'),
        technologies: z.array(z.string()).default([]),
        liveUrl: z.url().optional(),
        githubUrl: z.url().optional(),
        // Path of a blog post about the project, for example /blog/my-post
        storyUrl: z.string().startsWith('/blog/').optional(),
        // Lower numbers are shown first
        order: z.number().int(),
    }),
});

export const collections = { blog, projects };
