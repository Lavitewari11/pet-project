import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LazyImage from './LazyImage';

/**
 * Reusable pet listing card with favorite toggle
 */
export default function PetCard({ pet, isFavorite, onToggleFavorite, index = 0 }) {
  return (
    <motion.article
      className="glass-card overflow-hidden h-full flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative h-52">
        <LazyImage src={pet.image} alt={pet.name} className="h-full rounded-t-[1.25rem]" />
        <button
          type="button"
          onClick={() => onToggleFavorite(pet.id)}
          className="absolute top-3 right-3 w-10 h-10 rounded-full glass flex items-center justify-center transition-transform hover:scale-110"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <i
            className={`bi ${isFavorite ? 'bi-heart-fill text-red-500' : 'bi-heart text-stone-500'}`}
          />
        </button>
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500 text-white capitalize">
          {pet.type}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-display text-xl font-bold text-paw-brown dark:text-orange-200 mb-1">
          {pet.name}
        </h3>
        <p className="text-sm text-stone-500 dark:text-stone-400 mb-3">{pet.breed}</p>

        <div className="grid grid-cols-2 gap-2 text-sm mb-4">
          <span className="flex items-center gap-1 text-stone-600 dark:text-stone-300">
            <i className="bi bi-calendar3 text-orange-500" /> {pet.age}
          </span>
          <span className="flex items-center gap-1 text-stone-600 dark:text-stone-300">
            <i className="bi bi-gender-ambiguous text-orange-500" /> {pet.gender}
          </span>
          <span className="col-span-2 flex items-center gap-1 text-stone-600 dark:text-stone-300">
            <i className="bi bi-geo-alt text-orange-500" /> {pet.location}
          </span>
        </div>

        <div className="mt-auto flex gap-2">
          <Link to={`/pets/${pet.id}`} className="btn-paw-outline flex-1 text-center text-sm py-2">
            View
          </Link>
          <Link
            to={`/adopt/${pet.id}`}
            className="btn-paw flex-1 text-center text-sm py-2"
          >
            Adopt
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
