#!/usr/bin/env node
// Checks that every published post of the old Django API exists on the new site.
//
// Usage:
//   node scripts/check-slugs.mjs <new-site-url> [old-api-url]
//
// Example:
//   node scripts/check-slugs.mjs https://abelcastro-dev-astro.vercel.app
//
// The old API URL defaults to https://api.abelcastro.dev/api/posts/ and can also
// be set with OLD_API_URL. If the Vercel preview is protected, set
// VERCEL_AUTOMATION_BYPASS_SECRET and the script sends the bypass header.
//
// Exit code 0: every /blog/<slug> returned 200. Exit code 1: at least one did not.

const [newSiteArg, apiArg] = process.argv.slice(2);
if (!newSiteArg) {
    console.error('Usage: node scripts/check-slugs.mjs <new-site-url> [old-api-url]');
    process.exit(2);
}

const newSite = newSiteArg.replace(/\/+$/, '');
const apiUrl = apiArg ?? process.env.OLD_API_URL ?? 'https://api.abelcastro.dev/api/posts/';

const headers = {};
if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET) {
    headers['x-vercel-protection-bypass'] = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
}

/** Reads all pages of the paginated Django REST API and returns the slugs. */
async function fetchOldSlugs() {
    const slugs = [];
    const first = new URL(apiUrl);
    first.searchParams.set('page_size', '100');
    let next = first.toString();
    while (next) {
        const response = await fetch(next);
        if (!response.ok) {
            throw new Error(`Old API returned ${response.status} for ${next}`);
        }
        const body = await response.json();
        slugs.push(...body.results.map((post) => post.slug));
        next = body.next;
    }
    return slugs;
}

const slugs = await fetchOldSlugs();
console.log(`Found ${slugs.length} published posts in ${apiUrl}`);

const failed = [];
for (const slug of slugs) {
    const url = `${newSite}/blog/${slug}`;
    const response = await fetch(url, { headers, redirect: 'manual' });
    const ok = response.status === 200;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${response.status} ${url}`);
    if (!ok) failed.push(url);
}

if (failed.length > 0) {
    console.error(`\n${failed.length} of ${slugs.length} posts did not return 200.`);
    process.exit(1);
}
console.log(`\nAll ${slugs.length} posts returned 200.`);
