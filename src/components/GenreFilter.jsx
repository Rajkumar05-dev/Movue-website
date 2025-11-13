import React from "react";

export default function GenreFilter({ genres, selected, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap mb-4">
      <button
        onClick={() => onChange("")}
        className={`px-3 py-1 rounded ${selected === "" ? "bg-indigo-600 text-white" : "border"}`}
      >
        All
      </button>
      {genres.map(g => (
        <button
          key={g}
          onClick={() => onChange(g)}
          className={`px-3 py-1 rounded ${selected === g ? "bg-indigo-600 text-white" : "border"}`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
