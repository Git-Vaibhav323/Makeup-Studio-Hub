import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

import img1 from '@assets/generated_images/gallery-1.jpg';
import img2 from '@assets/generated_images/gallery-2.jpg';
import img3 from '@assets/generated_images/gallery-3.jpg';
import img4 from '@assets/generated_images/gallery-4.jpg';
import img5 from '@assets/generated_images/gallery-5.jpg';
import img6 from '@assets/generated_images/gallery-6.jpg';
import img7 from '@assets/generated_images/gallery-7.jpg';
import img8 from '@assets/generated_images/gallery-8.jpg';
import aboutImg from '@assets/generated_images/about-artist.jpg';

const images = [
  { id: 1, src: img2, alt: 'Pre-wedding glowing portrait', aspect: 'aspect-[3/4]' },
  { id: 2, src: img1, alt: 'Close-up eye makeup', aspect: 'aspect-[4/3]' },
  { id: 3, src: img5, alt: 'South Asian Bridal look', aspect: 'aspect-[3/4]' },
  { id: 4, src: img4, alt: 'Airbrush flawless skin', aspect: 'aspect-[1/1]' },
  { id: 5, src: img3, alt: 'Elegant hairstyling', aspect: 'aspect-[4/5]' },
  { id: 6, src: img6, alt: 'Glamorous evening makeup', aspect: 'aspect-[3/4]' },
  { id: 7, src: img8, alt: 'Saree draping details', aspect: 'aspect-[4/3]' },
  { id: 8, src: img7, alt: 'Soft engagement makeup', aspect: 'aspect-[1/1]' },
  { id: 9, src: aboutImg, alt: 'Artist at work', aspect: 'aspect-[3/4]' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            The Portfolio
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            Moments Captured
          </motion.h2>
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              role="button"
              tabIndex={0}
              aria-label={`View ${img.alt} in lightbox`}
              className={`relative group overflow-hidden cursor-pointer ${img.aspect} w-full bg-muted`}
              onClick={() => setSelectedImage(img.src)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedImage(img.src); } }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn size={20} strokeWidth={1.5} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <button 
              className="absolute top-6 right-6 text-foreground/70 hover:text-foreground transition-colors p-2"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X size={32} strokeWidth={1} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-[90vh] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
