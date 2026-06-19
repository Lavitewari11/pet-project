import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPetById } from '../data/pets';
import LazyImage from '../components/ui/LazyImage';
import { useFavorites } from '../hooks/useFavorites';

export default function PetDetails() {
  const { id } = useParams();
  const pet = getPetById(id);
  const [activeImage, setActiveImage] = useState(0);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!pet) return <Navigate to="/pets" replace />;

  const images = pet.images?.length ? pet.images : [pet.image];

  return (
    <div className="page-wrapper">
      <section className="container mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="row g-5"
        >
          {/* Gallery */}
          <div className="col-lg-6">
            <div className="glass-card overflow-hidden mb-4">
              <LazyImage
                src={images[activeImage]}
                alt={pet.name}
                className="aspect-square rounded-t-[1.25rem]"
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-orange-500 scale-105' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="col-lg-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-600 capitalize">
                  {pet.type}
                </span>
                <h1 className="font-display text-4xl font-bold text-paw-brown dark:text-orange-100 mt-2">
                  {pet.name}
                </h1>
                <p className="text-xl text-stone-500">{pet.breed}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(pet.id)}
                className="w-12 h-12 rounded-full glass flex items-center justify-center"
              >
                <i
                  className={`bi text-2xl ${
                    isFavorite(pet.id) ? 'bi-heart-fill text-red-500' : 'bi-heart text-stone-400'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 my-6">
              {[
                { icon: 'bi-calendar3', label: 'Age', value: pet.age },
                { icon: 'bi-gender-ambiguous', label: 'Gender', value: pet.gender },
                { icon: 'bi-geo-alt', label: 'Location', value: pet.location },
                {
                  icon: 'bi-shield-check',
                  label: 'Vaccinated',
                  value: pet.vaccinated ? 'Yes ✓' : 'Pending',
                },
              ].map((item) => (
                <div key={item.label} className="glass-card p-4">
                  <i className={`bi ${item.icon} text-orange-500`} />
                  <p className="text-xs text-stone-500 mt-1">{item.label}</p>
                  <p className="font-semibold text-paw-brown dark:text-stone-200">{item.value}</p>
                </div>
              ))}
            </div>

            <p className="text-stone-600 dark:text-stone-300 leading-relaxed">{pet.description}</p>

            <div className="mt-6">
              <h3 className="font-display font-bold text-lg mb-3">Personality</h3>
              <div className="flex flex-wrap gap-2">
                {pet.personality.map((trait) => (
                  <span
                    key={trait}
                    className="px-3 py-1 rounded-full text-sm bg-orange-50 dark:bg-stone-700 text-orange-700 dark:text-orange-300"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card p-5 mt-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-stone-500">Adoption Fee</p>
                <p className="font-display text-3xl font-bold text-orange-500">
                  ${pet.adoptionFee}
                </p>
              </div>
              <div className="flex gap-3">
                <Link to="/contact" className="btn-paw-outline">
                  <i className="bi bi-telephone me-1" /> Contact Shelter
                </Link>
                <Link to={`/adopt/${pet.id}`} className="btn-paw">
                  Adopt {pet.name}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
