import React, { ButtonHTMLAttributes } from 'react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-bold transition-all duration-300 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]",
          {
            // Primary — gradient + orange glow + shine sweep
            'relative overflow-hidden bg-gradient-to-b from-[#F06D1F] to-[#E8590C] text-white shadow-[0_4px_14px_-2px_rgba(232,89,12,0.4)] hover:shadow-[0_6px_20px_-2px_rgba(232,89,12,0.55)] before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-200%] hover:before:translate-x-[200%] before:transition-transform before:duration-700':
              variant === 'primary',

            // Secondary — border accent + hover shadow
            'bg-white text-[var(--color-foreground)] border-2 border-[var(--color-brand-orange)] hover:bg-orange-50 hover:shadow-md':
              variant === 'secondary',

            // Outline — hover glow ring
            'border-2 border-gray-200 text-gray-700 hover:border-[var(--color-brand-orange)] hover:text-[var(--color-brand-orange)] hover:ring-2 hover:ring-orange-500/20':
              variant === 'outline',

            // Ghost — subtle bg transition
            'text-gray-700 hover:bg-gray-100/80':
              variant === 'ghost',

            // Danger — red gradient + red glow
            'relative overflow-hidden bg-gradient-to-b from-[#EF4444] to-[#DC2626] text-white shadow-[0_4px_14px_-2px_rgba(220,38,38,0.4)] hover:shadow-[0_6px_20px_-2px_rgba(220,38,38,0.55)] before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-200%] hover:before:translate-x-[200%] before:transition-transform before:duration-700':
              variant === 'danger',

            // Sizes
            'h-9 px-4 text-sm': size === 'sm',
            'h-11 px-6': size === 'md',
            'h-14 px-8 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
