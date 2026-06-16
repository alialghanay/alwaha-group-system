import { cn } from '@/lib/utils';
import { SelectHTMLAttributes, forwardRef } from 'react';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn('w-full rounded-md border border-border bg-card px-3 py-2 outline-none focus:ring-2 focus:ring-primary', className)}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = 'Select';
