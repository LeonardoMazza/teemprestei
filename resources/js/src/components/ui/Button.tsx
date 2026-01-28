import clsx from 'clsx';
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    fullWidth?: boolean;
    size?: Size;
}

export function Button({
    children,
    className,
    variant = 'primary',
    fullWidth,
    size = 'md',
    ...props
}: PropsWithChildren<ButtonProps>) {
    const base =
        'inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';
    const variants: Record<Variant, string> = {
        primary:
            'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary',
        secondary:
            'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-secondary-foreground',
        ghost:
            'bg-transparent text-foreground hover:bg-muted focus:ring-muted-foreground border border-border',
        danger:
            'bg-destructive text-white hover:bg-destructive/90 focus:ring-destructive',
    };
    const sizes: Record<Size, string> = {
        md: 'px-4 py-3',
        sm: 'px-3 py-2 text-xs',
    };

    return (
        <button
            className={clsx(
                base,
                variants[variant],
                sizes[size],
                fullWidth && 'w-full',
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}
