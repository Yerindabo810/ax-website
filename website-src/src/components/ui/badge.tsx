import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-blue-200 bg-blue-50 text-[#0B4FB8]',
        orange: 'border-orange-200 bg-orange-50 text-orange-700',
        emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        navy: 'border-slate-700 bg-slate-900 text-white',
        glass: 'border-white/15 bg-white/10 text-white backdrop-blur-md',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
