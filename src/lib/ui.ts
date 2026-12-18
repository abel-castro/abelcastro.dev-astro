// Button styles of the homepage. Sizes: md is 44px high, lg is 48px high.
export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'md' | 'lg';

const base =
    'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium whitespace-nowrap transition duration-200';

const variants: Record<ButtonVariant, string> = {
    primary: 'bg-accent font-semibold text-on-accent hover:brightness-110',
    outline: 'border border-control text-slate-200 hover:border-accent hover:text-accent',
    ghost: 'text-slate-300 hover:bg-slate-400/12 hover:text-slate-50',
};

const sizes: Record<ButtonSize, string> = {
    md: 'h-11 px-4 text-[15px]',
    lg: 'h-12 px-5 text-base',
};

export function buttonClass(
    variant: ButtonVariant = 'primary',
    size: ButtonSize = 'md',
    extra = '',
): string {
    return [base, variants[variant], sizes[size], extra].filter(Boolean).join(' ');
}

/** A 44px square button with a 20px icon and no text. */
export const iconButtonClass =
    'inline-flex size-11 items-center justify-center rounded-[10px] text-slate-300 transition duration-200 hover:bg-slate-400/12 hover:text-slate-50';

/** Small mono label for tags and technologies. */
export const chipClass =
    'rounded-md border border-chip px-2 py-[3px] font-mono text-xs text-slate-300';

/** Text link in the site header. */
export const navLinkClass =
    'rounded-[10px] px-2.5 py-2.5 text-[15px] font-medium text-slate-300 transition duration-200 hover:bg-slate-400/12 hover:text-slate-50 sm:px-3.5 aria-[current=page]:text-slate-50';
