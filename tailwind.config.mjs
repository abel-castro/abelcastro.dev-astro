// Loaded from src/styles/global.css with "@config".
// Copied from the Next.js site: the "from-markdown" class styles blog posts.
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    theme: {
        extend: {
            typography: (/** @type {any} */ theme) => ({
                DEFAULT: {
                    css: {
                        maxWidth: '100ch',
                        color: theme('colors.white'),
                        h1: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        h2: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        h3: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        h4: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        h5: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        h6: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        code: {
                            color: theme('colors.sky.200'),
                        },
                        blockquote: {
                            color: theme('colors.white'),
                        },
                        'code::before': {
                            content: 'none',
                        },
                        'code::after': {
                            content: 'none',
                        },
                        a: {
                            textDecoration: 'none',
                            color: theme('colors.teal.500'),
                            '&:hover': {
                                color: theme('colors.teal.700'),
                            },
                        },
                        strong: {
                            color: theme('colors.white'),
                            fontWeight: theme('fontWeight.bold'),
                        },
                        u: {
                            textDecoration: 'underline',
                            textDecorationColor: theme('colors.blue.600'),
                        },
                    },
                },
            }),
        },
    },
    plugins: [typography({ className: 'from-markdown' })],
};
