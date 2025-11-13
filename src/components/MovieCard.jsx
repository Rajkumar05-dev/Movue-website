import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie, details }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(movie.imdbID);

  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : `https://via.placeholder.com/320x450?text=No+Image`}
        alt={movie.Title}
        className="w-full h-64 object-cover"
      />
      <div className="p-3">
        <h3 className="font-semibold text-lg">{movie.Title}</h3>
        <p className="text-sm text-slate-600">{movie.Year} • {movie.Type}</p>
        {details?.Genre && <p className="text-sm mt-2">Genre: {details.Genre}</p>}
        <div className="mt-3 flex gap-2">
          <Link to={`/movie/${movie.imdbID}`} className="text-sm px-3 py-1 border rounded">Details</Link>
          <button
            onClick={() => (fav ? removeFavorite(movie.imdbID) : addFavorite({ ...movie, ...details }))}
            className={`text-sm px-3 py-1 rounded ${fav ? "bg-red-500 text-white" : "border"}`}
          >
            {fav ? "Remove" : "Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}
