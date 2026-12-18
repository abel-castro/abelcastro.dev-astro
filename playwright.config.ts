import { defineConfig, devices } from '@playwright/test';

/**
 * The e2e tests run against a build with the fixture posts from
 * tests/fixtures/blog, so the numbers in the tests do not change when
 * real posts are added. Build first with: pnpm build:fixtures
 */
const port = 4321;

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: process.env.CI ? 'github' : 'list',
    use: {
        baseURL: `http://localhost:${port}`,
        trace: 'off',
    },
    webServer: {
        command: `pnpm preview --port ${port}`,
        url: `http://localhost:${port}`,
        reuseExistingServer: !process.env.CI,
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'mobile-chrome',
            use: { ...devices['Pixel 5'] },
        },
    ],
});
