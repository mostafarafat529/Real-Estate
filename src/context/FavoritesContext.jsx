import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useLanguage } from './LanguageContext';

const STORAGE_KEY = 'elite_estates_favorites';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { t } = useLanguage();
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  const isFavorite = (id) => favorites.includes(id);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        toast.success(t.property.removedFav);
        return prev.filter((item) => item !== id);
      }
      toast.success(t.property.addedFav);
      return [...prev, id];
    });
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
