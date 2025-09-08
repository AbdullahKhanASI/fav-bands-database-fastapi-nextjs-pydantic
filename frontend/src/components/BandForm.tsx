'use client';

import { useState } from 'react';
import { BandCreate, GenreChoices, AlbumBase } from '@/types';

interface BandFormProps {
  onSubmit: (band: BandCreate) => void;
  loading?: boolean;
}

export default function BandForm({ onSubmit, loading }: BandFormProps) {
  const [formData, setFormData] = useState<BandCreate>({
    name: '',
    genre: GenreChoices.ROCK,
    albums: []
  });
  
  const [newAlbum, setNewAlbum] = useState<AlbumBase>({
    title: '',
    release_year: new Date().getFullYear().toString()
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const addAlbum = () => {
    if (newAlbum.title.trim()) {
      setFormData({
        ...formData,
        albums: [...(formData.albums || []), newAlbum]
      });
      setNewAlbum({
        title: '',
        release_year: new Date().getFullYear().toString()
      });
    }
  };

  const removeAlbum = (index: number) => {
    setFormData({
      ...formData,
      albums: formData.albums?.filter((_, i) => i !== index)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900">Add New Band</h2>
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Band Name
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-2">
          Genre
        </label>
        <select
          id="genre"
          value={formData.genre}
          onChange={(e) => setFormData({ ...formData, genre: e.target.value as GenreChoices })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          {Object.values(GenreChoices).map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-3">Albums</h3>
        
        <div className="space-y-2 mb-4">
          {formData.albums?.map((album, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
              <span className="text-sm text-gray-700">
                {album.title} ({new Date(album.release_year).getFullYear()})
              </span>
              <button
                type="button"
                onClick={() => removeAlbum(index)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="Album title"
            value={newAlbum.title}
            onChange={(e) => setNewAlbum({ ...newAlbum, title: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <input
            type="date"
            value={newAlbum.release_year}
            onChange={(e) => setNewAlbum({ ...newAlbum, release_year: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            type="button"
            onClick={addAlbum}
            className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
          >
            Add Album
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Creating...' : 'Create Band'}
      </button>
    </form>
  );
}