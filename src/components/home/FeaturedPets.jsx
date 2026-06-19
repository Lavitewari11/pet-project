import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getFeaturedPets } from '../../data/pets';
import PetCard from '../ui/PetCard';
import { useFavorites } from '../../hooks/useFavorites';

export default function FeaturedPets() {
  const featured = getFeaturedPets().slice(0, 4);
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">
            Meet Our Stars
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-paw-brown dark:text-orange-100 mt-2">
            Featured Pets
          </h2>
          <p className="text-stone-500 dark:text-stone-400 mt-2 max-w-xl mx-auto">
            These adorable companions are waiting for their forever homes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((pet, i) => (
            <PetCard
              key={pet.id}
              pet={pet}
              index={i}
              isFavorite={isFavorite(pet.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/pets" className="btn-paw-outline">
            View All Pets <i className="bi bi-arrow-right ms-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
