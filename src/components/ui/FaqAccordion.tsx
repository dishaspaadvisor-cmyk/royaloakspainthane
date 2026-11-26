import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

export interface FaqEntry {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-[#17120E]/12 border-y border-[#17120E]/12 dark:divide-[#F7F3EC]/12 dark:border-[#F7F3EC]/12">
      {items.map((item, idx) => (
        <Accordion.Item key={item.question} value={`faq-${idx}`}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#17120E] transition-colors hover:text-[#B58B46] focus-visible:outline-2 focus-visible:outline-[#B58B46] dark:text-[#F7F3EC]">
              <span>{item.question}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-[#B58B46] transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="pb-5 pr-8 text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
