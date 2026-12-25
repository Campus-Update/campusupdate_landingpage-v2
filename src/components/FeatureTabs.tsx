import * as React from 'react';
import { buttonVariants } from '@/components/ui/button';
import { ArrowRight, CalendarDots, Megaphone, Newspaper, Ticket } from '@phosphor-icons/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PhoneMockup from '@/components/PhoneMockup';
import NewsScreen from '@/components/app-screens/NewsScreen';
import AnnouncementsScreen from '@/components/app-screens/AnnouncementsScreen';
import EventsScreen from '@/components/app-screens/EventsScreen';
import CalendarScreen from '@/components/app-screens/CalendarScreen';
import { AnnouncementsFloating, CalendarFloating, EventsFloating, NewsFloating } from '@/components/app-screens/FloatingCards';

export interface Feature { id: string; tab: string; title: string; text: string }
interface Props {
  features: readonly Feature[];
  /** Optimised photo (from the real app home screen) used inside the mock screens. */
  photo: string;
  /** Where the CTA under the copy points. */
  ctaHref?: string;
}

/** Icons shown in the small phone chips, by feature id. */
const icons = { news: Newspaper, announcements: Megaphone, events: Ticket, calendar: CalendarDots } as const;

// Phones only: separate raised chips that wrap. From 640px up the tabs stay one pill-shaped bar.
const chip = [
  'max-sm:h-9 max-sm:gap-1.5 max-sm:rounded-[10px] max-sm:border max-sm:border-ink/12 max-sm:bg-[#F8F8FB] max-sm:px-3 max-sm:text-[13px] max-sm:font-medium',
  'max-sm:shadow-[inset_0_2px_0_#fff,inset_0_-1px_2px_rgba(16,24,40,0.06),0_1px_1px_rgba(16,24,40,0.18),0_2px_4px_rgba(16,24,40,0.08)]',
  'max-sm:data-[state=active]:border-[#3A32B8] max-sm:data-[state=active]:bg-indigo max-sm:data-[state=active]:bg-gradient-to-b max-sm:data-[state=active]:from-[#625AEE] max-sm:data-[state=active]:to-[#443BD0] max-sm:data-[state=active]:text-white',
  'max-sm:data-[state=active]:shadow-[inset_0_2px_0_rgba(255,255,255,0.24),inset_0_-1px_2px_rgba(0,0,0,0.25),0_0_0_1px_rgba(79,70,229,0.12),0_3px_4px_rgba(32,28,92,0.24)]',
].join(' ');

/** Feature tabs: each tab swaps the phone to its own app screen. */
export default function FeatureTabs({ features, photo, ctaHref = '#early-access' }: Props) {
  const [value, setValue] = React.useState(features[0].id);
  const active = features.find((f) => f.id === value) ?? features[0];

  const screen = {
    news: <NewsScreen photo={photo} />,
    announcements: <AnnouncementsScreen />,
    events: <EventsScreen photo={photo} />,
    calendar: <CalendarScreen />,
  }[value as 'news' | 'announcements' | 'events' | 'calendar'];

  const floating = {
    news: <NewsFloating />,
    announcements: <AnnouncementsFloating />,
    events: <EventsFloating />,
    calendar: <CalendarFloating />,
  }[value as 'news' | 'announcements' | 'events' | 'calendar'];

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      className="mt-[clamp(40px,5vw,72px)] grid grid-cols-1 items-stretch gap-[clamp(24px,6vw,100px)] md:grid-cols-2"
    >
      <div className="flex min-w-0 flex-col justify-between gap-12">
        <div>
          <TabsList aria-label="Campus Update features" className="max-sm:flex max-sm:w-full max-sm:flex-wrap max-sm:justify-center max-sm:gap-2 max-sm:overflow-visible max-sm:rounded-none max-sm:bg-transparent max-sm:p-0 max-sm:shadow-none">
            {features.map((f) => {
              const Icon = icons[f.id as keyof typeof icons];
              return (
                <TabsTrigger key={f.id} value={f.id} className={chip}>
                  {Icon && <Icon weight="fill" aria-hidden="true" className="size-4 sm:hidden" />}
                  {f.tab}
                </TabsTrigger>
              );
            })}
          </TabsList>
          {features.map((f, i) => (
            <TabsContent key={f.id} value={f.id} className="mt-8 max-w-[30em] sm:mt-12">
              <span className="text-[15px] font-semibold tabular-nums text-gray">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-[clamp(30px,3.1vw,48px)] leading-[1.1]">{f.title}</h3>
              <p className="mt-5 max-w-[27em] text-[18px] leading-[1.6] text-gray">{f.text}</p>
            </TabsContent>
          ))}
        </div>
        <div>
          <a className={buttonVariants({ variant: 'brand', size: 'lg' })} href={ctaHref}>
            Get early access
            <ArrowRight weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>

      <PhoneMockup label={`Campus Update app, ${active.tab} screen`} floating={<div key={value}>{floating}</div>}>
        <div key={value} className="animate-in fade-in-0 slide-in-from-bottom-3 duration-300">{screen}</div>
      </PhoneMockup>
    </Tabs>
  );
}
