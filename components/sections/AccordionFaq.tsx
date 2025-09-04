import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export interface AccordionItemType {
  value: string;
  question: string;
  answer: string;
}

interface accordionProps {
  items: AccordionItemType[];
}

export default function AccordionFaq({ items }: accordionProps) {
  return (
    <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-16">
      <Accordion type="single" collapsible>
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger className="text-lg">{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
