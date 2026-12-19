import { expect, test } from '@playwright/test';

// The fixtures have 11 published posts and 1 draft. 10 posts fit on one page.
const posts = (page: import('@playwright/test').Page) =>
    page.locator('#post-container > .post-element');

test('blog list paginates', async ({ page }) => {
    await page.goto('/blog');

    await expect(page).toHaveTitle('blog | abelcastro.dev');
    await expect(
        page.getByRole('heading', { level: 1, name: 'My blog' }),
    ).toBeVisible();
    await expect(posts(page)).toHaveCount(10);

    // On page 1 the back button is not a link.
    await expect(page.getByTestId('pagination')).toBeVisible();
    await expect(page.getByTestId('pagination-back')).not.toHaveAttribute(
        'href',
    );

    await page.getByTestId('pagination-forward').click();
    await expect(page).toHaveURL(/\/blog\/2$/);
    await expect(posts(page)).toHaveCount(2);
    await expect(page.getByTestId('pagination-forward')).not.toHaveAttribute(
        'href',
    );

    await page.getByTestId('pagination-back').click();
    await expect(page).toHaveURL(/\/blog$/);
});

test('drafts are not published', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.getByText('A draft post')).toHaveCount(0);

    const response = await page.goto('/blog/draft-post');
    expect(response?.status()).toBe(404);
});

test('a post renders code, diagram and video', async ({ page }) => {
    await page.goto('/blog');
    await page
        .getByRole('link', { name: 'A post with code, a diagram and a video' })
        .first()
        .click();

    await expect(page).toHaveURL(/\/blog\/rich-post$/);
    await expect(page).toHaveTitle(
        'A post with code, a diagram and a video | abelcastro.dev',
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        /^Fixture post for the e2e tests/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        'https://abelcastro.dev/blog/rich-post',
    );

    await expect(
        page.getByRole('heading', { level: 1, name: /A post with code/ }),
    ).toBeVisible();

    // Shiki code block
    await expect(page.locator('pre.astro-code')).toContainText(
        'export function add',
    );
    // Heading anchor from rehype-slug and rehype-autolink-headings
    await expect(page.locator('h2#a-code-block a[href="#a-code-block"]')).toHaveCount(1);
    // Mermaid diagram rendered to SVG in the browser
    await expect(page.locator('svg[id^="mermaid-"]')).toBeVisible();
    // <Video> component
    await expect(page.locator('video')).toHaveAttribute(
        'src',
        '/videos/discoverydemo.mp4',
    );
});

test('a wide table scrolls inside the post, not the page', async ({ page }) => {
    await page.goto('/blog/rich-post');

    const table = page.locator('.table-scroll > table');
    await expect(table).toContainText('Upload, p95');

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(pageWidth).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('tag page lists the posts with that tag', async ({ page }) => {
    await page.goto('/blog/rich-post');
    await page.getByRole('list', { name: 'Tags' }).getByRole('link', { name: 'astro' }).click();

    await expect(page).toHaveURL(/\/blog\/tags\/astro$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        'Posts tagged "astro"',
    );
    await expect(posts(page)).toHaveCount(1);

    await page.goto('/blog/tags/fixtures');
    await expect(posts(page)).toHaveCount(10);

    await page.goto('/blog/tags');
    await expect(page.getByTestId('tag-list').getByRole('link')).toHaveCount(3);
});

test('feeds and SEO files exist', async ({ request }) => {
    const rss = await request.get('/rss.xml');
    expect(rss.ok()).toBeTruthy();
    expect(await rss.text()).toContain('https://abelcastro.dev/blog/rich-post');

    const sitemap = await request.get('/sitemap-0.xml');
    expect(sitemap.ok()).toBeTruthy();
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain('<loc>https://abelcastro.dev/blog/rich-post</loc>');
    expect(sitemapText).not.toContain('draft-post');

    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain(
        'Sitemap: https://abelcastro.dev/sitemap-index.xml',
    );
});
