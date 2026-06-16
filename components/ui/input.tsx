import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn('w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:ring-2 focus:ring-primary', className)}
      {...props}
    />
  )
);
Input.displayName = 'Input';
