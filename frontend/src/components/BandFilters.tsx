"use client";

import { useState } from "react";
import { GenreURLChoices } from "@/types";

interface BandFiltersProps {
  onFilterChange: (genre?: GenreURLChoices, search?: string) => void;
}

export default function BandFilters({ onFilterChange }: BandFiltersProps) {
  const [genre, setGenre] = useState<GenreURLChoices | "">("");
  const [search, setSearch] = useState("");

  const handleGenreChange = (newGenre: GenreURLChoices | "") => {
    setGenre(newGenre);
    onFilterChange(newGenre || undefined, search || undefined);
  };

  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
    onFilterChange(genre || undefined, newSearch || undefined);
  };

  const clearFilters = () => {
    setGenre("");
    setSearch("");
    onFilterChange(undefined, undefined);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Filters</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="genre-filter"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Genre
          </label>
          <select
            id="genre-filter"
            value={genre}
            onChange={(e) =>
              handleGenreChange(e.target.value as GenreURLChoices | "")
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Genres</option>
            {Object.values(GenreURLChoices).map((genreValue) => (
              <option key={genreValue} value={genreValue}>
                {genreValue
                  .replace("-", " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="search"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Search Bands
          </label>
          <input
            type="text"
            id="search"
            placeholder="Search by band name..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            minLength={3}
            maxLength={10}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Search requires 1-10 characters
          </p>
        </div>

        <div className="flex items-end">
          <button
            onClick={clearFilters}
            className="w-full bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}
