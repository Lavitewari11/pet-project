import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Lazy-loaded image with skeleton placeholder
 */
export default function LazyImage({ src, alt, className = '', imgClassName = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 skeleton rounded-inherit" aria-hidden="true" />
      )}
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-orange-100 dark:bg-stone-700">
          <i className="bi bi-image text-4xl text-orange-400" />
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
