import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-[#0B4FB8] to-[#1D4ED8] text-white shadow-md shadow-blue-900/15 hover:shadow-lg hover:shadow-blue-900/25 hover:-translate-y-0.5',
        orange:
          'bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white shadow-md shadow-orange-900/15 hover:shadow-lg hover:shadow-orange-900/25 hover:-translate-y-0.5',
        navy:
          'bg-[#0F172A] text-white shadow-md shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-0.5',
        outline:
          'border border-slate-200 bg-white text-slate-800 shadow-sm hover:bg-slate-50 hover:border-slate-300',
        ghost:
          'text-slate-700 hover:bg-slate-100 hover:text-slate-900',
        emerald:
          'border border-emerald-600/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-3.5 text-xs rounded-lg',
        lg: 'h-12 px-7 text-base rounded-xl',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export { buttonVariants };
