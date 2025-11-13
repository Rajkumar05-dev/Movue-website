import React, { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  function addFavorite(movie) {
    if (!favorites.find(m => m.imdbID === movie.imdbID)) {
      setFavorites([movie, ...favorites]);
    }
  }
  function removeFavorite(imdbID) {
    setFavorites(favorites.filter(m => m.imdbID !== imdbID));
  }
  function isFavorite(imdbID) {
    return favorites.some(m => m.imdbID === imdbID);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
