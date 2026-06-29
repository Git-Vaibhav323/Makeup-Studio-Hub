import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How far in advance should I book my bridal makeup?",
    answer: "For wedding dates during peak season (spring and fall), we recommend booking 6 to 9 months in advance. Our calendar fills up quickly, and securing your date early ensures we can accommodate you and your bridal party."
  },
  {
    question: "Do you offer makeup trials?",
    answer: "Absolutely. We consider the trial a crucial part of the bridal experience. It usually takes 1.5 to 2 hours and takes place in our studio 2-3 months before the wedding. This allows us to perfect your look and ensure you're completely confident."
  },
  {
    question: "What brands of products do you use?",
    answer: "We curate our kits with premium, luxury, and professional-grade products designed for longevity and flawless finish. Brands include Charlotte Tilbury, Tom Ford, NARS, Armani Beauty, Dior, and Temptu for airbrushing."
  },
  {
    question: "Can you accommodate large bridal parties?",
    answer: "Yes! We have a team of highly skilled, certified artists who work alongside our lead artist. Depending on the size of your party and timeline, we will allocate the appropriate number of artists to ensure everyone is ready on time."
  },
  {
    question: "Should I choose traditional or airbrush makeup?",
    answer: "It depends on your skin type and desired finish. Traditional makeup offers incredible versatility and a natural skin-like finish. Airbrush provides a lightweight, water-resistant veil that is highly durable and looks flawless on HD cameras. We will discuss the best option for you during your trial."
  },
  {
    question: "Do you travel to the venue on the wedding day?",
    answer: "Yes, we provide on-location services for your wedding day to ensure a stress-free morning. Travel fees apply based on the distance from our studio."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-background border-y border-border/30">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Details & Logistics
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/60 py-2">
                <AccordionTrigger className="text-left font-serif text-xl hover:text-primary transition-colors hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 font-light text-base leading-relaxed pb-6 pr-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
