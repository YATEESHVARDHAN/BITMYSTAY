import { mockHotels } from '@/data/mockHotels';
import { Hotel } from '@/types';

export async function getHotels(): Promise<Hotel[]> {
  return Promise.resolve(mockHotels);
}
export async function getHotelById(id: string): Promise<Hotel | undefined> {
  return Promise.resolve(mockHotels.find((h) => h.id === id));
}
export async function searchHotels(query: string, amenities: string[] = []): Promise<Hotel[]> {
  const q = query.trim().toLowerCase();
  return mockHotels.filter((h) => {
    const matchesQuery = !q || h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q);
    const matchesAmenities = amenities.every((a) => h.amenities.includes(a));
    return matchesQuery && matchesAmenities;
  });
}