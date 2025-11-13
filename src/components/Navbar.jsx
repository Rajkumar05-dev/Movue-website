import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">MovieDB</Link>
        <div className="flex gap-4">
          <Link to="/favorites" className="px-3 py-1 rounded hover:bg-slate-100">Favorites</Link>
        </div>
      </div>
    </nav>
  );
}
