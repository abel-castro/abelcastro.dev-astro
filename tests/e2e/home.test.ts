import { expect, test } from '@playwright/test';

test('home page loads with all sections', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('abelcastro.dev');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'a Full Stack Developer',
    );

    for (const id of ['about-me', 'blog', 'projects']) {
        await expect(page.locator(`section#${id}`)).toBeVisible();
    }

    // The 3 newest posts are shown in the blog section.
    const latestPosts = page.getByTestId('latest-posts').locator('h3 a');
    await expect(latestPosts).toHaveCount(3);
    await expect(latestPosts.first()).toHaveText(
        'A post with code, a diagram and a video',
    );

    // One card per file in src/content/projects.
    await expect(page.getByTestId('projects').locator('h3')).toHaveCount(3);
});

test('"All posts" opens the blog', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'All posts' }).click();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page).toHaveTitle('blog | abelcastro.dev');
});

test('mobile menu opens and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'The menu button is only shown on small screens');

    await page.goto('/');
    const button = page.locator('#mobile-menu-button');
    const menu = page.locator('#mobile-menu');

    await expect(menu).toBeHidden();
    await button.click();
    await expect(menu).toBeVisible();
    await expect(button).toHaveAttribute('aria-expanded', 'true');

    await menu.getByRole('link', { name: 'Projects' }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#projects$/);
});

test('project buttons come from the project data', async ({ page }) => {
    await page.goto('/');
    const projects = page.getByTestId('projects');

    // An external liveUrl gives a "Visit" button, a liveUrl to a post on this site
    // gives "Read the post", and a githubUrl gives "Source code".
    await expect(projects.getByRole('link', { name: 'Visit thebest.ink' })).toBeVisible();
    await expect(projects.getByRole('link', { name: 'Read the post' })).toHaveAttribute(
        'href',
        '/blog/my-self-made-hosted-google-analytics-alternative',
    );
    await expect(projects.getByRole('link', { name: 'Source code' })).toHaveCount(2);
});
