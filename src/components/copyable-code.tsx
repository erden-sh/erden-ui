'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from './button.js';

// #region Props

interface CopyableCodeProps {
    readonly command: string;
    readonly iconOnly?: boolean;
    readonly copyLabel?: string;
    readonly copiedLabel?: string;
    readonly successMessage?: string;
    readonly failureMessage?: string;
}

// #endregion Props

function copyOnHttp(command: string): boolean {
    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.className = 'sr-only fixed top-0';
    field.readOnly = true;
    field.value = command;
    document.body.append(field);
    try {
        field.select();
        // The Clipboard API is unavailable on the HTTP preview and other insecure origins.
        return document.execCommand('copy');
    } finally {
        field.remove();
        if (previousFocus instanceof HTMLElement) {
            previousFocus.focus({ preventScroll: true });
        }
    }
}

export function CopyableCode({
    command,
    iconOnly = false,
    copyLabel = 'Copy',
    copiedLabel = 'Copied',
    successMessage = 'Copied to clipboard.',
    failureMessage = 'Copy unavailable. Select the code to copy it.',
}: CopyableCodeProps) {
    const [feedback, setFeedback] = useState('');
    const copied = feedback === successMessage;
    useEffect(() => {
        if (feedback === '') {
            return undefined;
        }
        const timer = window.setTimeout(() => {
            setFeedback('');
        }, 3_000);
        return () => {
            window.clearTimeout(timer);
        };
    }, [feedback]);

    async function copy(): Promise<void> {
        try {
            if (window.isSecureContext) {
                await navigator.clipboard.writeText(command);
            } else if (!copyOnHttp(command)) {
                setFeedback(failureMessage);
                return;
            }
            setFeedback(successMessage);
        } catch {
            setFeedback(failureMessage);
        }
    }

    return (
        <div data-slot="copyable-code">
            <div
                className="flex min-w-0 items-center gap-2 rounded-md border border-border bg-muted p-1"
                data-slot="copyable-code-row"
            >
                <code className="min-w-0 flex-1 wrap-anywhere px-2 py-1 font-mono text-sm select-all">{command}</code>
                <Button
                    className="copy-button min-h-11 min-w-11"
                    onClick={() => {
                        void copy();
                    }}
                    type="button"
                >
                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    <span className={iconOnly ? 'sr-only' : undefined}>{copied ? copiedLabel : copyLabel}</span>
                </Button>
            </div>
            <p aria-live="polite" className="copy-feedback text-sm text-muted-foreground">
                {feedback}
            </p>
        </div>
    );
}
