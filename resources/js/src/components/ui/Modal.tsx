import type { PropsWithChildren, ReactNode } from 'react';
import { Button } from './Button';

interface ModalProps {
    open: boolean;
    title?: ReactNode;
    onClose: () => void;
    footer?: ReactNode;
}

export function Modal({
    open,
    onClose,
    title,
    footer,
    children,
}: PropsWithChildren<ModalProps>) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm md:items-center">
            <div className="m-4 w-full max-w-xl rounded-2xl bg-card p-6 shadow-xl">
                <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="text-lg font-semibold text-foreground">{title}</div>
                    <Button variant="ghost" className="px-3 py-2" onClick={onClose}>
                        Fechar
                    </Button>
                </div>
                <div className="space-y-4">{children}</div>
                {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
            </div>
        </div>
    );
}

