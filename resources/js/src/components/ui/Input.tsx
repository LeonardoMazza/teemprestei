import clsx from 'clsx';
import type {
    ChangeEventHandler,
    InputHTMLAttributes,
    TextareaHTMLAttributes,
} from 'react';

interface BaseProps {
    label?: string;
    error?: string;
    helper?: string;
    multiline?: boolean;
    onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
}

type InputProps = BaseProps &
    InputHTMLAttributes<HTMLInputElement> &
    TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Input({
    label,
    error,
    helper,
    multiline,
    className,
    ...props
}: InputProps) {
    const Component = multiline ? 'textarea' : 'input';

    return (
        <label className="flex w-full flex-col gap-1 text-sm">
            {label && <span className="font-medium text-foreground">{label}</span>}
            <Component
                className={clsx(
                    'w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60',
                    multiline && 'min-h-[96px]',
                    error && 'border-destructive focus:ring-destructive/20',
                    className,
                )}
                {...props}
            />
            {helper && !error && (
                <span className="text-xs text-muted-foreground">{helper}</span>
            )}
            {error && <span className="text-xs text-destructive">{error}</span>}
        </label>
    );
}

