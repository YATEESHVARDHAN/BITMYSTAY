export type UserRole = 'traveler' | 'partner';
export interface User {
  id: string; firstName: string; lastName: string; email: string; role: UserRole;
  mobile?: string; dateOfBirth?: string; gender?: string; country?: string;
  address?: string; avatarUrl?: string; rewardsPoints?: number;
}
export interface Hotel {
  id: string; name: string; tagline: string; location: string; category: string;
  rating: number; listedPrice: number; bidFrom: number; imageUrl: string; amenities: string[];
}
export type BidStatus = 'open' | 'counter' | 'accepted' | 'rejected' | 'closed' | 'missed';
export interface Bid {
  id: string; hotelId: string; hotelName: string; guestName?: string;
  amount: number; status: BidStatus; note?: string; createdAt: string;
}
export interface NavItem { key: string; label: string; href: string; icon: string; section?: string; }