import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../services/omdb";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    setLoading(true);
    getMovieById(id).then(data => {
      setMovie(data.Response === "True" ? data : null);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!movie) return <p>Movie not found.</p>;

  const fav = isFavorite(movie.imdbID);

  return (
    <div className="bg-white shadow rounded p-6 flex gap-6">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
        alt={movie.Title}
        className="w-52 h-auto object-cover rounded"
      />
      <div>
        <h1 className="text-2xl font-bold">{movie.Title} <span className="text-sm text-slate-500">({movie.Year})</span></h1>
        <p className="mt-2 text-slate-700">{movie.Plot}</p>

        <div className="mt-4 space-y-1 text-sm text-slate-600">
          <div><strong>Genre:</strong> {movie.Genre}</div>
          <div><strong>Runtime:</strong> {movie.Runtime}</div>
          <div><strong>Director:</strong> {movie.Director}</div>
          <div><strong>Actors:</strong> {movie.Actors}</div>
          <div><strong>IMDB Rating:</strong> {movie.imdbRating}</div>
        </div>

        <div className="mt-4">
          <button
            onClick={() => (fav ? removeFavorite(movie.imdbID) : addFavorite(movie))}
            className={`px-4 py-2 rounded ${fav ? "bg-red-500 text-white" : "border"}`}
          >
            {fav ? "Remove Favorite" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}
