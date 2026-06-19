import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { pets } from '../data/pets';
import PetCard from '../components/ui/PetCard';
import SearchBar from '../components/ui/SearchBar';
import FilterBar from '../components/ui/FilterBar';
import SkeletonCard from '../components/ui/SkeletonCard';
import { useFavorites } from '../hooks/useFavorites';

export default function Pets() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite, favorites } = useFavorites();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filteredPets = useMemo(() => {
    return pets.filter((pet) => {
      const matchesSearch =
        !search ||
        pet.name.toLowerCase().includes(search.toLowerCase()) ||
        pet.breed.toLowerCase().includes(search.toLowerCase()) ||
        pet.location.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === 'all' ||
        pet.category.includes(filter) ||
        pet.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="page-wrapper">
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="font-display text-4xl md:text-5xl font-bold text-paw-brown dark:text-stone-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Find Your Companion
          </motion.h1>
          <motion.p
            className="text-stone-600 dark:text-stone-300 mt-3 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {pets.length} loving pets waiting for a forever home
            {favorites.length > 0 && (
              <span className="text-orange-500"> · {favorites.length} in your wishlist</span>
            )}
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="max-w-xl mx-auto mb-6">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className="mb-8">
          <FilterBar activeFilter={filter} onFilterChange={setFilter} />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredPets.length === 0 ? (
          <motion.div
            className="text-center py-20 glass-card max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <i className="bi bi-emoji-frown text-5xl text-orange-300 mb-4 block" />
            <h3 className="font-display text-xl font-bold">No pets found</h3>
            <p className="text-stone-500 mt-2">Try adjusting your search or filters.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPets.map((pet, i) => (
              <PetCard
                key={pet.id}
                pet={pet}
                index={i}
                isFavorite={isFavorite(pet.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
