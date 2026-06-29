import { motion } from 'framer-motion';
import { Sparkles, Heart, Crown, Wind, Camera, Gem, Scissors, GlassWater } from 'lucide-react';

const services = [
  {
    title: 'Bridal Makeup',
    description: 'Timeless, flawless artistry designed to last through tears of joy and endless dancing.',
    icon: Crown,
  },
  {
    title: 'Party Makeup',
    description: 'Sophisticated glamour for galas, celebrations, and unforgettable nights out.',
    icon: Sparkles,
  },
  {
    title: 'HD Makeup',
    description: 'High-definition coverage that looks invisible to the eye but perfect on camera.',
    icon: Camera,
  },
  {
    title: 'Airbrush Makeup',
    description: 'A weightless, water-resistant veil of perfection for ultimate longevity.',
    icon: Wind,
  },
  {
    title: 'Hairstyling',
    description: 'From classic chignons to romantic cascading waves, crafted to frame your face.',
    icon: Scissors,
  },
  {
    title: 'Saree Draping',
    description: 'Elegant, secure draping in traditional and contemporary styles.',
    icon: Gem,
  },
  {
    title: 'Engagement Look',
    description: 'Soft, radiant, and intimate styling for your prelude to forever.',
    icon: Heart,
  },
  {
    title: 'Pre-Wedding',
    description: 'Versatile looks ranging from casual chic to editorial glamour for your shoots.',
    icon: GlassWater,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground mb-6"
          >
            Curated Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 text-lg font-light"
          >
            Every service is an unhurried ritual, tailored specifically to your features, skin type, and personal aesthetic.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card p-8 hover:bg-primary transition-colors duration-500 overflow-hidden cursor-pointer flex flex-col h-full border border-border/50"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0">
                <service.icon size={120} />
              </div>
              
              <div className="mb-6 bg-secondary/80 group-hover:bg-background/20 w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300">
                <service.icon className="text-primary group-hover:text-background" size={28} />
              </div>
              
              <h3 className="font-serif text-xl mb-4 text-foreground group-hover:text-background transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-foreground/70 font-light group-hover:text-background/80 transition-colors duration-300 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-auto pt-8 flex items-center text-sm font-medium uppercase tracking-wider text-primary group-hover:text-background transition-colors duration-300">
                <span className="mr-2">Inquire</span>
                <motion.span
                  className="inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >
                  →
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
