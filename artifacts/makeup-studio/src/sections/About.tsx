import { motion } from 'framer-motion';
import aboutImg from '@assets/generated_images/about-artist.jpg';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '12+' },
    { label: 'Certified Artists', value: '4' },
    { label: 'Happy Brides', value: '850+' },
    { label: 'Premium Brands', value: '100%' },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] relative z-10 w-full max-w-[500px] mx-auto lg:ml-0 overflow-hidden group">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src={aboutImg} 
                alt="Makeup artist working on bride" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t border-r border-primary/40 z-0 hidden md:block" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b border-l border-primary/40 z-20 hidden md:block" />
            
            <div className="absolute -right-8 bottom-12 bg-card p-6 shadow-xl z-20 hidden md:block max-w-[200px]">
              <p className="font-serif italic text-lg text-foreground">
                "Beauty is an intimate expression of who you are."
              </p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <span className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block">
              The Studio Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 leading-[1.2]">
              A sanctuary for your most <br className="hidden md:block" />
              important moments.
            </h2>
            
            <div className="space-y-6 text-foreground/80 font-light text-lg mb-12">
              <p>
                Welcome to Lumina, where artistry meets intimacy. We believe that your time in the makeup chair should feel less like a bustling salon and more like a quiet retreat before the celebration begins.
              </p>
              <p>
                Every stroke of the brush is intentional. Every product is carefully selected from the world's most luxurious brands. We don't mask who you are; we elevate your natural essence so you walk down the aisle feeling uniquely, beautifully yourself.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:gap-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + (i * 0.1) }}
                  className="flex flex-col gap-2"
                >
                  <span className="font-serif text-4xl md:text-5xl text-primary">
                    {stat.value}
                  </span>
                  <span className="text-sm tracking-wider uppercase text-foreground/60">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
