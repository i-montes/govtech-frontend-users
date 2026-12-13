import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { frequentlyAskedQuestions } from '../faq';
export function MobileFaq() { return <Accordion type="multiple">{frequentlyAskedQuestions.map(([question, answer], i) => <AccordionItem key={question} value={String(i)}><AccordionTrigger className="min-h-14 py-4 text-left text-body font-semibold">{question}</AccordionTrigger><AccordionContent className="text-body leading-relaxed text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion>; }

