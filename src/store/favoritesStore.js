import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (recipe) => {
        const exists = get().favorites.some((item) => item.id === recipe.id);
        if (!exists) {
          set((state) => ({ favorites: [...state.favorites, recipe] }));
        }
      },

      removeFavorite: (id) => {
        set((state) => ({
          favorites: state.favorites.filter((item) => item.id !== id),
        }));
      },

      isFavorite: (id) => get().favorites.some((item) => item.id === id),

      toggleFavorite: (recipe) => {
        const exists = get().favorites.some((item) => item.id === recipe.id);
        if (exists) {
          get().removeFavorite(recipe.id);
        } else {
          get().addFavorite(recipe);
        }
      },
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useFavoritesStore;
