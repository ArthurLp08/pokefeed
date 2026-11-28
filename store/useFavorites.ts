import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesStore = {
    favorites: string[];
    toggle: (name: string) => void;
}

export const useFavorites = create<FavoritesStore>()(
    persist(
        (set) => ({
            favorites: [],
            toggle: (name) => set((state) => ({
                favorites: state.favorites.includes(name) ? state.favorites.filter((fav) => fav !== name) : [...state.favorites, name]
            })),
        }),
        { name: "favorites" }   
    )
);