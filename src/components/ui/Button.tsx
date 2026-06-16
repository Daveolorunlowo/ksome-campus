import React, { ButtonHTMLAttributes } from 'react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-bold transition-all duration-200 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-95",
          {
            'bg-[var(--color-brand-orange)] text-white hover:bg-[var(--color-brand-orange-hover)] shadow-md': variant === 'primary',
            'bg-white text-[var(--color-foreground)] border-2 border-[var(--color-brand-orange)] hover:bg-orange-50': variant === 'secondary',
            'border-2 border-gray-200 text-gray-700 hover:border-[var(--color-brand-orange)] hover:text-[var(--color-brand-orange)]': variant === 'outline',
            'hover:bg-gray-100 text-gray-700': variant === 'ghost',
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
