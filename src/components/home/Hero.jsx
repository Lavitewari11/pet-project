import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const floatingVariants = {
  animate: {
    y: [0, -15, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

export default function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-orange-300/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-semibold text-orange-600 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <i className="bi bi-stars" /> #1 Trusted Pet Adoption Platform
            </motion.span>

            <motion.h1
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-paw-brown dark:text-stone-100 leading-tight mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Find Your Perfect{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">
                Furry Friend
              </span>
            </motion.h1>

            <motion.p
              className="text-lg text-stone-600 dark:text-stone-300 mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Give a loving home to dogs, cats, birds, and more. Browse verified shelters,
              read stories, and start your adoption journey today.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/adopt" className="btn-paw">
                <i className="bi bi-heart me-2" />
                Adopt Now
              </Link>
              <Link to="/pets" className="btn-paw-outline">
                <i className="bi bi-search me-2" />
                Explore Pets
              </Link>
            </motion.div>

            <motion.div
              className="flex items-center gap-6 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/48?img=${i + 10}`}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-white shadow"
                  />
                ))}
              </div>
              <div>
                <p className="font-bold text-paw-brown dark:text-orange-200">2,800+ Adoptions</p>
                <p className="text-sm text-stone-500">Happy families nationwide</p>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-6 position-relative">
            <motion.div
              className="relative mx-auto max-w-md"
              variants={floatingVariants}
              animate="animate"
            >
              <div className="glass rounded-3xl p-3 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80"
                  alt="Happy adopted dog"
                  className="rounded-2xl w-full aspect-square object-cover"
                />
              </div>

              {/* Floating pet cards */}
              <motion.div
                className="absolute -left-4 top-1/4 glass rounded-2xl p-3 shadow-lg hidden md:block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=120&q=80"
                  alt="Cat"
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <p className="text-xs font-bold mt-1 text-paw-brown">Luna 🐱</p>
              </motion.div>

              <motion.div
                className="absolute -right-4 bottom-1/4 glass rounded-2xl p-3 shadow-lg hidden md:block"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              >
                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=120&q=80"
                  alt="Puppy"
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <p className="text-xs font-bold mt-1 text-paw-brown">Max 🐶</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
