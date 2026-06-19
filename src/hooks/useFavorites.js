import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Favorites / wishlist powered by localStorage
 */
export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);

  const isFavorite = useCallback(
    (petId) => favorites.includes(petId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (petId) => {
      setFavorites((prev) =>
        prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId]
      );
    },
    [setFavorites]
  );

  const removeFavorite = useCallback(
    (petId) => {
      setFavorites((prev) => prev.filter((id) => id !== petId));
    },
    [setFavorites]
  );

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    count: favorites.length,
  };
}
