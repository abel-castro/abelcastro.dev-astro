// Loaded from src/styles/global.css with "@config".
// The "from-markdown" class styles blog posts and Markdown pages. The colors
// are the same as on the homepage (see the @theme block in global.css).
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    theme: {
        extend: {
            typography: {
                DEFAULT: {
                    css: {
                        '--tw-prose-body': '#cbd5e1',
                        '--tw-prose-headings': '#f8fafc',
                        '--tw-prose-lead': '#cbd5e1',
                        '--tw-prose-links': '#2dd4bf',
                        '--tw-prose-bold': '#f1f5f9',
                        '--tw-prose-counters': '#94a3b8',
                        '--tw-prose-bullets': '#475569',
                        '--tw-prose-hr': '#1e293b',
                        '--tw-prose-quotes': '#e2e8f0',
                        '--tw-prose-quote-borders': '#2a3650',
                        '--tw-prose-captions': '#94a3b8',
                        '--tw-prose-kbd': '#f1f5f9',
                        '--tw-prose-code': '#f1f5f9',
                        '--tw-prose-pre-code': '#e2e8f0',
                        '--tw-prose-pre-bg': '#0e1628',
                        '--tw-prose-th-borders': '#2a3650',
                        '--tw-prose-td-borders': '#1e293b',
                        maxWidth: 'none',
                        lineHeight: '1.75',
                        'h1, h2, h3, h4': {
                            letterSpacing: '-0.015em',
                            scrollMarginTop: '96px',
                        },
                        a: {
                            fontWeight: '500',
                            textDecoration: 'none',
                            '&:hover': {
                                textDecoration: 'underline',
                                textUnderlineOffset: '3px',
                            },
                        },
                        code: {
                            backgroundColor: '#16213a',
                            borderRadius: '6px',
                            padding: '0.15em 0.4em',
                            fontWeight: '500',
                        },
                        'code::before': {
                            content: 'none',
                        },
                        'code::after': {
                            content: 'none',
                        },
                        pre: {
                            border: '1px solid #1e293b',
                            borderRadius: '10px',
                        },
                        u: {
                            textDecoration: 'underline',
                            textDecorationColor: '#2dd4bf',
                        },
                    },
                },
            },
        },
    },
    plugins: [typography({ className: 'from-markdown' })],
};
