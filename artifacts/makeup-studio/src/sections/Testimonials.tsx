import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Eleanor Thompson',
    role: 'Bride',
    content: 'The team at Lumina completely understood my vision for a natural, glowing bridal look. They made me feel like the most beautiful version of myself without feeling masked. The makeup lasted through tears, dancing, and heat!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sophia Patel',
    role: 'Reception Bride',
    content: 'An absolute dream to work with. The studio atmosphere is so calming on what can be a very stressful day. My traditional look was elevated to editorial perfection. Im endlessly grateful.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Isabella Rossi',
    role: 'Engagement Shoot',
    content: 'I booked Lumina for my pre-wedding shoot and was blown away. The airbrush finish was flawless on camera. They listen, they advise, and they deliver pure artistry.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Priya Sharma',
    role: 'Bridesmaid',
    content: 'We booked the studio for the entire bridal party. The logistics were handled flawlessly and every single girl looked stunning and cohesive, yet unique to their own features.',
    rating: 5,
  }
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Love Letters
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            Words of Affirmation
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y cursor-grab active:cursor-grabbing">
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] lg:flex-[0_0_60%] px-4 py-8"
                >
                  <div className="bg-card p-8 md:p-12 shadow-sm border border-border/50 h-full flex flex-col items-center text-center relative rounded-sm">
                    <Quote className="absolute top-8 left-8 text-primary/10" size={64} />
                    
                    <div className="flex gap-1 mb-6 text-primary mt-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    
                    <p className="text-lg md:text-xl font-serif italic text-foreground/80 leading-relaxed mb-8 flex-grow relative z-10">
                      "{testimonial.content}"
                    </p>
                    
                    <div>
                      <h4 className="font-medium text-foreground tracking-wide uppercase text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-primary text-sm mt-1">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button 
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === selectedIndex ? 'bg-primary w-6' : 'bg-border'
                  }`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={scrollNext}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
