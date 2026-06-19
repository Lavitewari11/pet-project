import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LazyImage from '../ui/LazyImage';

export default function TestimonialCarousel({ testimonials }) {
  const [current, setCurrent] = useState(0);
  const item = testimonials[current];

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          className="glass-card p-8 md:p-10"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="row align-items-center g-4">
            <div className="col-md-5">
              <div className="flex gap-3 justify-center">
                <div className="text-center">
                  <p className="text-xs font-semibold text-stone-500 mb-2">Before</p>
                  <LazyImage
                    src={item.beforeImage}
                    alt="Before adoption"
                    className="w-28 h-28 rounded-2xl"
                  />
                </div>
                <div className="flex items-center">
                  <i className="bi bi-arrow-right text-2xl text-orange-500" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-orange-500 mb-2">After</p>
                  <LazyImage
                    src={item.afterImage}
                    alt="After adoption"
                    className="w-28 h-28 rounded-2xl ring-4 ring-orange-200"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-7">
              <div className="flex gap-1 mb-3">
                {[...Array(item.rating)].map((_, i) => (
                  <i key={i} className="bi bi-star-fill text-amber-400" />
                ))}
              </div>
              <blockquote className="text-lg text-stone-700 dark:text-stone-200 italic mb-4">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <p className="font-bold text-paw-brown dark:text-orange-200">{item.name}</p>
              <p className="text-sm text-stone-500">
                Adopted {item.petName} · {item.location} · {item.date}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          type="button"
          onClick={prev}
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-orange-100"
          aria-label="Previous testimonial"
        >
          <i className="bi bi-chevron-left" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current ? 'bg-orange-500 w-8' : 'bg-orange-200'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-orange-100"
          aria-label="Next testimonial"
        >
          <i className="bi bi-chevron-right" />
        </button>
      </div>
    </div>
  );
}
