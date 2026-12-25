import * as React from 'react';
import { Popover } from 'radix-ui';
import { Check, MagnifyingGlass, Plus } from '@phosphor-icons/react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { universities } from '@/data/universities';

const clean = (s: string) => s.toLowerCase().replace(/[’'.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const all = universities.map(([name, place, short = '']) => ({
  name, place, value: `${name} (${place})`, cleanName: clean(name), short: clean(short).split(' '), text: clean(`${name} ${place} ${short}`),
}));
type Entry = (typeof all)[number];

/** Every typed word must match; short names (UNILAG) and names that start with the search come first. */
function search(query: string): Entry[] {
  const q = clean(query);
  if (!q) return all;
  const words = q.split(' ');
  const rank = (u: Entry) => (u.short.includes(q) ? 0 : u.cleanName.startsWith(q) ? 1 : u.short.some((s) => s.startsWith(q)) ? 2 : u.cleanName.includes(q) ? 3 : 4);
  return all.filter((u) => words.every((w) => u.text.includes(w))).sort((a, b) => rank(a) - rank(b));
}

/** Search-and-select box for Nigerian universities. The chosen value is submitted under `name`. */
export default function UniversityPicker({ id, name }: { id: string; name: string }) {
  const [query, setQuery] = React.useState('');
  const [chosen, setChosen] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const input = React.useRef<HTMLInputElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const listId = `${id}-list`;

  const results = React.useMemo(() => search(chosen ? '' : query), [query, chosen]);
  const typed = query.trim();
  const canUseTyped = !chosen && typed.length >= 3 && !results.some((u) => u.cleanName === clean(typed) || u.short.includes(clean(typed)));
  const count = results.length + (canUseTyped ? 1 : 0);

  // Typing alone isn't enough: ask people to pick from the list.
  React.useEffect(() => {
    input.current?.setCustomValidity(chosen ? '' : 'Search for your university, then choose it from the list.');
  }, [chosen]);

  React.useEffect(() => {
    if (open) list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const choose = (index: number) => {
    const u = results[index];
    setQuery(u ? u.name : typed);
    setChosen(u ? u.value : `${typed} (not in list)`);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      if (count) setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : -1) + count) % count);
    } else if (e.key === 'Enter' && open && count) {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') setOpen(false);
  };

  const option = (index: number, selected: boolean) => ({
    id: `${listId}-${index}`,
    role: 'option',
    'aria-selected': selected,
    'data-index': index,
    onClick: () => choose(index),
    onPointerMove: () => setActive(index),
    className: cn(
      'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-[16px] px-3.5 py-2 text-left select-none',
      index === active && 'bg-lavender',
    ),
  });

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Anchor asChild>
        <div className="relative">
          <MagnifyingGlass weight="bold" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 z-10 size-4.5 -translate-y-1/2 text-indigo" />
          <Input
            ref={input}
            id={id}
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && count ? `${listId}-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            required
            placeholder="Search your university"
            className="pr-4 pl-11 text-ellipsis"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setChosen(''); setActive(0); setOpen(true); }}
            onClick={() => setOpen(true)}
            onFocus={(e) => { if (chosen) e.target.select(); }}
            onBlur={() => setOpen(false)}
            onKeyDown={onKeyDown}
          />
          <input type="hidden" name={name} value={chosen} />
        </div>
      </Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          role="presentation"
          sideOffset={8}
          collisionPadding={12}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => { if (e.target === input.current) e.preventDefault(); }}
          onMouseDown={(e) => e.preventDefault()} // keep the cursor in the box while choosing or scrolling
          className="z-50 w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-[24px] border border-ink/10 bg-white p-1.5 font-sans shadow-[inset_0_2px_0_#fff,0_2px_4px_rgba(16,24,40,0.08),0_24px_48px_-16px_rgba(32,28,92,0.45)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <div ref={list} id={listId} role="listbox" aria-label="Universities" className="relative grid max-h-[min(280px,calc(var(--radix-popover-content-available-height)-14px))] overflow-y-auto overscroll-contain rounded-[18px]">
            {results.map((u, i) => (
              <div key={u.value} {...option(i, u.value === chosen)}>
                <span className="min-w-0">
                  <span className="block text-[15px] leading-snug font-medium text-ink-strong">{u.name}</span>
                  <span className="block text-[13px] leading-snug text-gray">{u.place}</span>
                </span>
                {u.value === chosen && <Check weight="bold" aria-hidden="true" className="size-4 shrink-0 text-indigo" />}
              </div>
            ))}
            {canUseTyped && (
              <div key="typed" {...option(results.length, false)}>
                <span className="min-w-0">
                  <span className="block text-[13px] leading-snug text-gray">Not in the list?</span>
                  <span className="block text-[15px] leading-snug font-medium break-words text-indigo">Use “{typed}”</span>
                </span>
                <Plus weight="bold" aria-hidden="true" className="size-4 shrink-0 text-indigo" />
              </div>
            )}
            {!count && <p className="px-3.5 py-3 text-[14px] text-gray">No match yet. Keep typing your school’s name.</p>}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
