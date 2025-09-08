'use client';

import { useState, useEffect } from 'react';
import { Band, BandCreate, GenreURLChoices } from '@/types';
import { getBands, createBand } from '@/lib/api';
import BandCard from '@/components/BandCard';
import BandForm from '@/components/BandForm';
import BandFilters from '@/components/BandFilters';

export default function Home() {
  const [bands, setBands] = useState<Band[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchBands = async (genre?: GenreURLChoices, search?: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getBands(genre, search);
      setBands(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch bands');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBands();
  }, []);

  const handleCreateBand = async (bandData: BandCreate) => {
    try {
      setCreating(true);
      setError(null);
      await createBand(bandData);
      setShowForm(false);
      fetchBands(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create band');
    } finally {
      setCreating(false);
    }
  };

  const handleFilterChange = (genre?: GenreURLChoices, search?: string) => {
    fetchBands(genre, search);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Bands API Frontend</h1>
          <p className="text-gray-600">Manage your favorite bands and their albums</p>
        </header>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="mb-6 flex justify-between items-center">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            {showForm ? 'Cancel' : 'Add New Band'}
          </button>
        </div>

        {showForm && (
          <div className="mb-8">
            <BandForm onSubmit={handleCreateBand} loading={creating} />
          </div>
        )}

        <BandFilters onFilterChange={handleFilterChange} />

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading bands...</p>
          </div>
        ) : bands.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No bands found. Try adjusting your filters or add a new band.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bands.map((band) => (
              <BandCard
                key={band.id}
                band={band}
                onClick={(band) => console.log('Clicked band:', band)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
