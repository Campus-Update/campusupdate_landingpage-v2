import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

/**
 * shadcn/ui Button (new-york), extended with the Campus Update brand variants.
 * `buttonVariants` is exported so Astro pages can style plain <a> links the same way
 * (React `asChild` does not compose with Astro's slotted children).
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap font-medium no-underline transition-[filter,scale,background-color,color,opacity] duration-150 ease-[var(--ease-out)] active:scale-[0.97] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 cursor-pointer",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline: 'border bg-background hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        // Raised buttons. Shadow layers, in order: light line inside the top edge, dark blur inside the bottom,
        // faint outer ring, tight drop shadow.
        // Brand: indigo (hero / header CTAs)
        brand:
          'border border-[#3A32B8] bg-gradient-to-b from-[#625AEE] to-[#443BD0] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.24),inset_0_-1px_2px_rgba(0,0,0,0.25),0_0_0_1px_rgba(79,70,229,0.12),0_3px_4px_rgba(32,28,92,0.24)] hover:brightness-110',
        // Soft: near-white with indigo text (secondary CTA)
        soft:
          'border border-ink/12 bg-[#F4F4F7] text-indigo shadow-[inset_0_2px_0_#fff,inset_0_-1px_2px_rgba(16,24,40,0.06),0_1px_1px_rgba(16,24,40,0.18),0_2px_4px_rgba(16,24,40,0.08)] hover:bg-[#EAEAF0]',
        // Dark: near-black (form submit)
        dark:
          'border border-black bg-gradient-to-b from-[#3A3A3F] to-[#161618] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2),inset_0_-1px_2px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,0,0,0.08),0_3px_4px_rgba(0,0,0,0.2)] hover:brightness-125',
      },
      size: {
        default: 'h-10 rounded-lg px-4 text-sm',
        sm: 'h-9 rounded-md px-3 text-sm',
        lg: 'h-11 rounded-[10px] px-5 text-[16px]',
        md: 'h-10 rounded-[10px] px-4 text-[15px]',
        // Compact, squarer CTA for the top nav
        nav: 'h-11 rounded-[10px] px-5 text-[15px]',
        icon: 'size-10 rounded-lg',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button';
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
