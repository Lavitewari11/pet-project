import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/** Initial page loading animation */
export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] gradient-hero flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="text-6xl mb-4"
          >
            🐾
          </motion.div>
          <motion.h1
            className="font-display text-3xl font-bold text-paw-brown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            PawFinder
          </motion.h1>
          <motion.div
            className="mt-6 w-48 h-1.5 bg-orange-200 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full gradient-orange rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
