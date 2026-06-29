import { motion } from 'framer-motion';
import { BadgeCheck, Clock, ShieldCheck, HeartHandshake, Sparkles, Diamond } from 'lucide-react';

const features = [
  {
    title: 'Premium Products',
    description: 'We use only the finest luxury brands like Charlotte Tilbury, Tom Ford, and Chanel to ensure your skin is pampered and flawless.',
    icon: Diamond,
  },
  {
    title: 'Experienced Artists',
    description: 'Masterfully trained professionals who understand lighting, photography, and bone structure for impeccable results.',
    icon: BadgeCheck,
  },
  {
    title: 'Personalized Looks',
    description: 'No cookie-cutter templates. We analyze your features and wardrobe to create a signature look that feels uniquely you.',
    icon: HeartHandshake,
  },
  {
    title: 'Hygienic Process',
    description: 'Immaculate sanitation protocols. Disposable wands, deep-cleaned brushes, and strict hygiene for your peace of mind.',
    icon: ShieldCheck,
  },
  {
    title: 'On-Time Service',
    description: 'Your timeline is sacred. We orchestrate our process meticulously so you are ready exactly when you need to be.',
    icon: Clock,
  },
  {
    title: 'Affordable Luxury',
    description: 'An elite editorial experience delivered with warmth and accessible pricing for your special moments.',
    icon: Sparkles,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-background relative border-y border-border/30">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/3">
            <div className="sticky top-32">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block"
              >
                The Lumina Standard
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl md:text-5xl text-foreground mb-6"
              >
                Why Brides <br/> Trust Us.
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-foreground/70 text-lg font-light mb-8"
              >
                It's more than makeup. It's the tranquility before the aisle, the assurance in front of the lens, and the confidence that lasts till dawn.
              </motion.p>
            </div>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary mb-2">
                    <feature.icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
