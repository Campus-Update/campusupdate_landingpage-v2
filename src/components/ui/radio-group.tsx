import * as React from 'react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { cn } from '@/lib/utils';

/**
 * shadcn/ui RadioGroup (new-york), with the item rendered as a segmented-control button
 * (used for the "I am a Student / Staff / School admin" picker).
 */
function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn('grid gap-2', className)} {...props} />;
}

function RadioGroupItem({ className, children, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'group/role inline-flex h-12 cursor-pointer items-center justify-start gap-3 rounded-2xl whitespace-nowrap border border-ink/12 bg-[#F8F8FB] px-4 text-[16px] sm:h-11 sm:justify-center sm:rounded-full sm:px-3 sm:text-[15px] font-medium text-ink-strong shadow-[inset_0_2px_0_#fff,inset_0_-1px_2px_rgba(16,24,40,0.06),0_1px_1px_rgba(16,24,40,0.18),0_2px_4px_rgba(16,24,40,0.08)] transition-[color,background-color,border-color,box-shadow,scale] duration-150 active:scale-[0.97] outline-none',
        'hover:border-indigo/50 focus-visible:ring-[3px] focus-visible:ring-ring/30',
        'data-[state=checked]:border-[#3A32B8] data-[state=checked]:bg-indigo data-[state=checked]:bg-gradient-to-b data-[state=checked]:from-[#625AEE] data-[state=checked]:to-[#443BD0] data-[state=checked]:text-white data-[state=checked]:shadow-[inset_0_2px_0_rgba(255,255,255,0.24),inset_0_-1px_2px_rgba(0,0,0,0.25),0_0_0_1px_rgba(79,70,229,0.12),0_3px_4px_rgba(32,28,92,0.24)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-gray/40 group-data-[state=checked]/role:border-white sm:hidden">
        <span className="size-2 rounded-full bg-white opacity-0 group-data-[state=checked]/role:opacity-100" />
      </span>
      {children}
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
