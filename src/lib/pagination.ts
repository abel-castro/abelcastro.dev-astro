// Ported from the Next.js site (originally from the Next.js dashboard tutorial).
export function generatePagination(
    currentPage: number,
    totalPages: number,
): Array<number | '...'> {
    // 7 pages or less: show all pages without an ellipsis.
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Current page is one of the first 3 pages.
    if (currentPage <= 3) {
        return [1, 2, 3, '...', totalPages - 1, totalPages];
    }

    // Current page is one of the last 3 pages.
    if (currentPage >= totalPages - 2) {
        return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
    }

    // Current page is in the middle.
    return [
        1,
        '...',
        currentPage - 1,
        currentPage,
        currentPage + 1,
        '...',
        totalPages,
    ];
}

/** URL of a blog list page. Page 1 is /blog, page 2 is /blog/2. */
export function blogPageUrl(page: number): string {
    return page <= 1 ? '/blog' : `/blog/${page}`;
}
