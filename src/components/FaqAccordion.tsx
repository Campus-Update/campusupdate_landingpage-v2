import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export interface Faq { q: string; a: string }

export default function FaqAccordion({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <Accordion type="single" collapsible className="mx-auto mt-[clamp(36px,5vw,64px)] grid max-w-[1350px] gap-2.5 sm:gap-5">
      {faqs.map((f, i) => (
        <AccordionItem
          key={f.q}
          value={`faq-${i}`}
          className="rounded-[24px] bg-lavender transition-[border-radius] duration-200 sm:rounded-[40px] sm:data-[state=open]:rounded-[32px]"
        >
          <AccordionTrigger className="min-h-14 px-5 py-3 font-display text-[16px] sm:min-h-20 sm:px-[clamp(24px,5vw,68px)] sm:py-[18px] sm:text-[clamp(17px,1.5vw,21px)] leading-[1.3] font-medium rounded-[inherit]">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-5 sm:px-[clamp(24px,5vw,68px)] sm:pb-7">
            <p className="max-w-[60em] text-[15px] leading-[1.6] sm:text-[17px] sm:leading-[1.7] text-gray">{f.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
