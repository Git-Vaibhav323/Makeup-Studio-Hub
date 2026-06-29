import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import heroBg from '@assets/generated_images/hero-bg.jpg';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Parallax Background */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-background/30 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background z-10" />
        <img
          src={heroBg}
          alt="Bridal Makeup Portrait"
          className="w-full h-[120%] object-cover object-center -mt-[10%]"
          loading="eager"
        />
      </motion.div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-primary/10 blur-[80px]"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-secondary/30 blur-[100px]"
        />
      </div>

      <div className="container relative z-20 px-6 md:px-12 mx-auto flex flex-col items-center text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.4, 0, 1] }}
        >
          <span className="block text-sm md:text-base tracking-[0.3em] uppercase text-foreground mb-6 font-medium">
            Atelier of Elegance
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground max-w-4xl mx-auto leading-[1.1] mb-8">
            Enhancing Beauty, <br/>
            <span className="italic text-primary/90">Creating Confidence.</span>
          </h1>
          <p className="text-foreground/80 max-w-xl mx-auto text-lg md:text-xl font-light mb-12">
            Your most important day deserves an unhurried, personal experience. We craft timeless looks that honor your natural grace.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.4, 0, 1] }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Button 
            size="lg" 
            className="rounded-none px-10 py-7 text-sm uppercase tracking-widest bg-foreground text-background hover:bg-primary transition-all duration-300 w-full sm:w-auto hover:scale-105 active:scale-95"
            onClick={() => scrollToSection('#contact')}
          >
            Book Appointment
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="rounded-none px-10 py-7 text-sm uppercase tracking-widest border-foreground/20 hover:border-foreground hover:bg-transparent bg-transparent transition-all duration-300 w-full sm:w-auto"
            onClick={() => scrollToSection('#services')}
          >
            View Services
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        role="button"
        tabIndex={0}
        aria-label="Scroll to about section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 cursor-pointer"
        onClick={() => scrollToSection('#about')}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scrollToSection('#about'); } }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/60">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-[40px] bg-foreground/40 relative overflow-hidden"
        >
          <motion.div 
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-primary absolute top-0"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
