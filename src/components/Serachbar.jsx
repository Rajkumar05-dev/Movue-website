import React, { useState } from "react";

export default function SearchBar({ onSearch, initial = "" }) {
  const [q, setQ] = useState(initial);
  function submit(e) {
    e.preventDefault();
    if (q.trim()) onSearch(q.trim());
  }
  return (
    <form onSubmit={submit} className="flex gap-2 mb-4">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search movies..."
        className="flex-1 px-3 py-2 border rounded focus:outline-none"
      />
      <button className="px-4 py-2 bg-indigo-600 text-white rounded">
        Search
      </button>
    </form>
  );
}
