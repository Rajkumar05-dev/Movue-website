import React from "react";
import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0)
    return <p className="text-slate-600">You have no favorites yet.</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Favorites</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {favorites.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} details={movie} />
        ))}
      </div>
    </div>
  );
}
