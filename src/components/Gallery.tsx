import { motion } from 'framer-motion';

const images = [
  '/IMG_0148.jpg',
  '/IMG_0149.jpg',
  '/IMG_0150.jpg',
  '/IMG_0151.jpg',
  '/IMG_0152.jpg',
  '/IMG_0153.jpg',
];

export default function Gallery() {
  return (
    <section className="py-24 px-4 md:px-8 bg-brand-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-brand-gold italic mb-6">Khoảnh Khắc</h2>
          <div className="w-12 h-px bg-brand-gold mx-auto" />
        </motion.div>

        {/* Masonry Layout using CSS Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid"
            >
              <img 
                src={src} 
                alt={`Graduation moment ${index + 1}`} 
                className="w-full h-auto rounded-sm object-cover shadow-md hover:shadow-xl transition-shadow duration-300 filter hover:brightness-105"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
