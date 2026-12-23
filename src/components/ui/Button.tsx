'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/format';

type ButtonVariant = 'primary' | 'outline' | 'soft' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-white shadow-[0_6px_18px_rgba(115,28,55,0.18)] hover:bg-[var(--accent-hover)] hover:shadow-[0_10px_24px_rgba(115,28,55,0.24)] active:scale-[0.98]',
  outline:
    'border border-[var(--border-strong)] bg-white/85 text-[var(--accent)] hover:border-[var(--accent)]/40 hover:bg-white active:scale-[0.98]',
  soft:
    'bg-[var(--surface-blush)] text-[var(--accent)] hover:bg-[var(--accent-soft)] active:scale-[0.98]',
  ghost:
    'bg-transparent text-[var(--ink-soft)] hover:bg-[var(--surface-blush)]/70 hover:text-[var(--accent)] active:scale-[0.98]',
  danger:
    'bg-[#fce8ec] text-[#9b1c36] hover:bg-[#f8d0d8] active:scale-[0.98]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3.5 text-xs',
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-[15px]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'font-tag inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-55',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
