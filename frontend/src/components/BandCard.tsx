'use client';

import { Band } from '@/types';

interface BandCardProps {
  band: Band;
  onClick?: (band: Band) => void;
}

export default function BandCard({ band, onClick }: BandCardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
      onClick={() => onClick?.(band)}
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{band.name}</h3>
      <p className="text-gray-600 mb-4">{band.genre}</p>
      
      {band.albums && band.albums.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Albums:</h4>
          <ul className="space-y-1">
            {band.albums.map((album) => (
              <li key={album.id} className="text-sm text-gray-600">
                {album.title} ({new Date(album.release_year).getFullYear()})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}