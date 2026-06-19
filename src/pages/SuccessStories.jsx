import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonials';
import TestimonialCarousel from '../components/success/TestimonialCarousel';

export default function SuccessStories() {
  return (
    <div className="page-wrapper">
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="font-display text-4xl md:text-5xl font-bold text-paw-brown dark:text-stone-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Success Stories
          </motion.h1>
          <motion.p
            className="text-stone-600 dark:text-stone-300 mt-3 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Real families, real transformations. See how adoption changed lives.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <TestimonialCarousel testimonials={testimonials} />
      </section>

      {/* Grid of all stories */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="font-display text-2xl font-bold text-center mb-8 text-paw-brown dark:text-orange-100">
          More Happy Tails
        </h2>
        <div className="row g-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              className="col-md-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="glass-card p-5 h-100">
                <div className="flex gap-1 mb-2">
                  {[...Array(t.rating)].map((_, j) => (
                    <i key={j} className="bi bi-star-fill text-amber-400 text-sm" />
                  ))}
                </div>
                <p className="text-stone-600 dark:text-stone-300 text-sm italic">
                  &ldquo;{t.quote.slice(0, 120)}...&rdquo;
                </p>
                <p className="font-semibold mt-3 text-paw-brown dark:text-orange-200">
                  {t.name} · {t.petName}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
