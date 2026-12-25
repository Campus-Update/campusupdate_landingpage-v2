import * as React from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import { CaretDown, Check } from '@phosphor-icons/react';
import { cn } from '@/lib/utils';

/** shadcn/ui Select, styled to match the raised buttons and rounded form fields. */
const Select = SelectPrimitive.Root;

function SelectTrigger({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        'group flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-ink/12 bg-[#F8F8FB] px-5 text-[16px] font-medium text-ink-strong shadow-[inset_0_2px_0_#fff,inset_0_-1px_2px_rgba(16,24,40,0.06),0_1px_1px_rgba(16,24,40,0.18),0_2px_4px_rgba(16,24,40,0.08)] transition-[border-color,box-shadow] duration-150 outline-none',
        'focus-visible:ring-[3px] focus-visible:ring-ring/30 data-[state=open]:border-indigo/60',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.Value />
      <SelectPrimitive.Icon asChild>
        <CaretDown weight="bold" aria-hidden="true" className="size-4 text-indigo transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position="popper"
        sideOffset={8}
        className={cn(
          'z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[24px] border border-ink/10 bg-white p-1.5 font-sans shadow-[inset_0_2px_0_#fff,0_2px_4px_rgba(16,24,40,0.08),0_24px_48px_-16px_rgba(32,28,92,0.45)]',
          'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="grid gap-1">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        'flex h-11 cursor-pointer items-center justify-between rounded-[18px] border border-transparent px-4 text-[16px] font-medium text-ink-strong outline-none select-none',
        'data-[highlighted]:bg-lavender data-[highlighted]:text-indigo',
        'data-[state=checked]:border-[#3A32B8] data-[state=checked]:bg-gradient-to-b data-[state=checked]:from-[#625AEE] data-[state=checked]:to-[#443BD0] data-[state=checked]:text-white data-[state=checked]:shadow-[inset_0_2px_0_rgba(255,255,255,0.24),inset_0_-1px_2px_rgba(0,0,0,0.25),0_3px_4px_rgba(32,28,92,0.24)]',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator>
        <Check weight="bold" aria-hidden="true" className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export { Select, SelectTrigger, SelectContent, SelectItem };
