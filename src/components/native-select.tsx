import type { ComponentProps } from 'react';

import { cn } from '../utils.js';

export function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
    return (
        <select
            data-slot="native-select"
            className={cn(
                'min-h-9 max-w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50',
                className,
            )}
            {...props}
        />
    );
}
