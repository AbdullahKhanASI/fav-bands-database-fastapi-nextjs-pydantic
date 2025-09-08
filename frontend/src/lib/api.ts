import { Band, BandCreate, GenreURLChoices } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function getBands(genre?: GenreURLChoices, q?: string): Promise<Band[]> {
  const params = new URLSearchParams();
  if (genre) params.append('genre', genre);
  if (q) params.append('q', q);
  
  const url = `${API_BASE_URL}/bands${params.toString() ? `?${params.toString()}` : ''}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch bands: ${response.statusText}`);
  }
  
  return response.json();
}

export async function getBandById(bandId: number): Promise<Band> {
  const url = `${API_BASE_URL}/bands/search?band_id=${bandId}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch band: ${response.statusText}`);
  }
  
  return response.json();
}

export async function createBand(bandData: BandCreate): Promise<Band> {
  const response = await fetch(`${API_BASE_URL}/bands`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bandData),
  });
  
  if (!response.ok) {
    throw new Error(`Failed to create band: ${response.statusText}`);
  }
  
  return response.json();
}