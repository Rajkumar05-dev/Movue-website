import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { searchMovies, getMovieById } from "../services/omdb";
import MovieCard from "../components/MovieCard";
import GenreFilter from "../components/GenreFilter";

export default function Home() {
  const [query, setQuery] = useState("batman");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [detailsMap, setDetailsMap] = useState({}); // imdbID => details
  const [selectedGenre, setSelectedGenre] = useState("");
  const [availableGenres, setAvailableGenres] = useState([]);

  useEffect(() => {
    fetchResults(query, page);
    // eslint-disable-next-line
  }, [query, page]);

  async function fetchResults(q, pg = 1) {
    setLoading(true);
    try {
      const data = await searchMovies(q, pg);
      if (data.Response === "True") {
        setResults(data.Search);
        setTotal(parseInt(data.totalResults || "0", 10));
        // fetch details for each result to get Genre
        const details = await Promise.all(
          data.Search.map((item) => getMovieById(item.imdbID).catch(() => null))
        );
        const map = {};
        const genresSet = new Set();
        details.forEach((d, i) => {
          if (d && d.Response !== "False") {
            map[data.Search[i].imdbID] = d;
            if (d.Genre) {
              d.Genre.split(",")
                .map((g) => g.trim())
                .forEach((g) => genresSet.add(g));
            }
          }
        });
        setDetailsMap(map);
        setAvailableGenres(Array.from(genresSet).slice(0, 20));
      } else {
        setResults([]);
        setTotal(0);
        setDetailsMap({});
        setAvailableGenres([]);
      }
    } finally {
      setLoading(false);
    }
  }

  const filtered = selectedGenre
    ? results.filter((r) =>
        (detailsMap[r.imdbID]?.Genre || "").includes(selectedGenre)
      )
    : results;

  return (
    <div>
      <SearchBar
        onSearch={(q) => {
          setQuery(q);
          setPage(1);
        }}
        initial={query}
      />
      <GenreFilter
        genres={availableGenres}
        selected={selectedGenre}
        onChange={setSelectedGenre}
      />
      {loading ? <p>Loading...</p> : null}
      {filtered.length === 0 && !loading && (
        <p className="text-slate-600">No results.</p>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            details={detailsMap[movie.imdbID]}
          />
        ))}
      </div>

      {/* Simple pagination */}
      <div className="flex items-center justify-between mt-6">
        <div>
          <p className="text-sm text-slate-600">Total results: {total}</p>
        </div>
        <div className="flex gap-2">
          <button
            className="px-3 py-1 border rounded"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            Prev
          </button>
          <span className="px-3 py-1">{page}</span>
          <button
            className="px-3 py-1 border rounded"
            onClick={() => setPage((p) => p + 1)}
            disabled={results.length === 0}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
