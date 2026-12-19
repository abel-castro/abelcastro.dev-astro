// @ts-check
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeMermaid from 'rehype-mermaid';
import rehypeSlug from 'rehype-slug';

import rehypeScrollTables from './src/lib/rehype-scroll-tables.mjs';

// Mermaid diagrams are rendered in the browser of the visitor, with a skeleton
// while they load (see src/components/blog/MermaidClient.astro). The build
// does not need a browser.
// Set MERMAID_STRATEGY=inline-svg to render them to SVG at build time instead.
// This needs a headless Chromium (installed with "pnpm exec playwright install chromium").
const mermaidStrategy =
    process.env.MERMAID_STRATEGY === 'inline-svg' ? 'inline-svg' : 'pre-mermaid';

// Optional path to a Chromium binary for rehype-mermaid.
const chromiumPath = process.env.MERMAID_CHROMIUM_PATH;

export default defineConfig({
    site: 'https://abelcastro.dev',
    trailingSlash: 'never',
    build: {
        // "/blog/my-post" is written as "blog/my-post.html".
        // vercel.json sets "cleanUrls" so the URL has no ".html".
        format: 'file',
    },
    integrations: [mdx(), sitemap()],
    markdown: {
        syntaxHighlight: {
            type: 'shiki',
            excludeLangs: ['mermaid', 'math'],
        },
        shikiConfig: {
            theme: 'github-dark',
        },
        // Astro 7 uses Satteri by default. It cannot run rehype plugins, so the
        // remark/rehype ("unified") processor is used. MDX files use it too.
        processor: unified({
            // Keep quotes as written (the old blog had no smart quotes).
            smartypants: false,
            rehypePlugins: [
                [
                    rehypeMermaid,
                    {
                        strategy: mermaidStrategy,
                        mermaidConfig: { theme: 'dark' },
                        ...(chromiumPath
                            ? { launchOptions: { executablePath: chromiumPath } }
                            : {}),
                    },
                ],
                rehypeSlug,
                rehypeAutolinkHeadings,
                rehypeScrollTables,
            ],
        }),
    },
    vite: {
        plugins: [tailwindcss()],
        build: {
            // The mermaid chunks for the browser rendering are large, but they are
            // only downloaded when a page has a <pre class="mermaid">.
            chunkSizeWarningLimit: 1000,
        },
    },
});
